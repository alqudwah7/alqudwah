import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SlidingWindowRateLimiter,
  sanitizePlainText,
  isValidPushEndpoint,
  validatePushSubscriptionPayload,
  hashPasscode,
  verifyPasscode,
  signSessionToken,
  verifySessionToken,
  isSameHostOrigin,
  isValidEmail,
} from './security';

test('SlidingWindowRateLimiter enforces limits and recovers after window', () => {
  const limiter = new SlidingWindowRateLimiter(2, 1000);
  assert.equal(limiter.consume('ip-1', 100).allowed, true);
  assert.equal(limiter.consume('ip-1', 200).allowed, true);
  const blocked = limiter.consume('ip-1', 300);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);
  // After window expires
  assert.equal(limiter.consume('ip-1', 1200).allowed, true);
});

test('sanitizePlainText strips HTML tags, control chars, and enforces maxLength', () => {
  const dirty = '<script>alert(1)</script> Halo   Alqudwah\u0007!';
  assert.equal(sanitizePlainText(dirty, 50), 'alert(1) Halo Alqudwah !');
  assert.equal(sanitizePlainText('1234567890', 5), '12345');
  assert.equal(sanitizePlainText(12345, 10), '');
});

test('isValidPushEndpoint rejects non-HTTPS and local/private SSRF targets', () => {
  assert.equal(isValidPushEndpoint('https://fcm.googleapis.com/fcm/send/abc123'), true);
  assert.equal(isValidPushEndpoint('http://fcm.googleapis.com/fcm/send/abc123'), false);
  assert.equal(isValidPushEndpoint('https://127.0.0.1/hook'), false);
  assert.equal(isValidPushEndpoint('https://localhost:3000/hook'), false);
  assert.equal(isValidPushEndpoint('https://169.254.169.254/latest'), false);
  assert.equal(isValidPushEndpoint('https://192.168.1.10/push'), false);
});

test('validatePushSubscriptionPayload validates structure and base64 keys', () => {
  const valid = validatePushSubscriptionPayload({
    endpoint: 'https://updates.push.services.mozilla.com/wpush/v2/abc123456',
    keys: {
      p256dh: 'BOr7nE9vB7u7vB7u7vB7u7vB7u7vB7u7vB7u7vB7u7vB',
      auth: 'k8x2mP9qR3sT5vW7',
    },
  });
  assert.ok(valid);
  assert.equal(
    validatePushSubscriptionPayload({
      endpoint: 'https://updates.push.services.mozilla.com/wpush/v2/abc',
      keys: { p256dh: 'short', auth: 'bad!' },
    }),
    null
  );
});

test('hashPasscode & verifyPasscode verify matching passcodes securely', () => {
  const stored = hashPasscode('Alqudwah2026!');
  assert.equal(verifyPasscode('Alqudwah2026!', stored), true);
  assert.equal(verifyPasscode('WrongPass', stored), false);
});

test('signSessionToken & verifySessionToken handle valid, tampered, and expired tokens', () => {
  const secret = 'test-secret-key-32-bytes-long-abc';
  const now = 100_000;
  const token = signSessionToken({ role: 'admin', iat: now, exp: now + 60_000 }, secret);
  assert.ok(verifySessionToken(token, secret, now + 1000));
  assert.equal(verifySessionToken(token + 'x', secret, now + 1000), null);
  assert.equal(verifySessionToken(token, secret, now + 70_000), null);
});

test('isSameHostOrigin and isValidEmail validate correctly', () => {
  assert.equal(isSameHostOrigin('https://alqudwah.org', 'alqudwah.org'), true);
  assert.equal(isSameHostOrigin('https://evil.com', 'alqudwah.org'), false);
  assert.equal(isValidEmail('santri@alqudwah.org'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});
