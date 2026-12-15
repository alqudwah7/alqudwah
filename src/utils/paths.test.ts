import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeBaseUrl, stripBase, toAppHref, withBase } from './paths';

test('normalizeBaseUrl normalizes empty, root, and subpath values cleanly', () => {
  assert.equal(normalizeBaseUrl(undefined), '/');
  assert.equal(normalizeBaseUrl('/'), '/');
  assert.equal(normalizeBaseUrl('alqudwah-baru'), '/alqudwah-baru/');
  assert.equal(normalizeBaseUrl('/alqudwah-baru'), '/alqudwah-baru/');
  assert.equal(normalizeBaseUrl('/alqudwah-baru/'), '/alqudwah-baru/');
});

test('withBase prefixes relative/root assets for subpaths without double prefixing', () => {
  assert.equal(withBase('/optimized/logo.webp', '/'), '/optimized/logo.webp');
  assert.equal(withBase('/optimized/logo.webp', '/alqudwah-baru/'), '/alqudwah-baru/optimized/logo.webp');
  assert.equal(withBase('/alqudwah-baru/optimized/logo.webp', '/alqudwah-baru/'), '/alqudwah-baru/optimized/logo.webp');
  assert.equal(withBase('https://example.com/a.png', '/alqudwah-baru/'), 'https://example.com/a.png');
});

test('stripBase extracts clean SPA route from root and GitHub Pages subpaths', () => {
  assert.equal(stripBase('/', '/'), '/');
  assert.equal(stripBase('/donasi/', '/'), '/donasi');
  assert.equal(stripBase('/alqudwah-baru/', '/alqudwah-baru/'), '/');
  assert.equal(stripBase('/alqudwah-baru', '/alqudwah-baru/'), '/');
  assert.equal(stripBase('/alqudwah-baru/donasi', '/alqudwah-baru/'), '/donasi');
  assert.equal(stripBase('/alqudwah-baru/tentang/', '/alqudwah-baru/'), '/tentang');
});

test('toAppHref builds subpath-safe href values', () => {
  assert.equal(toAppHref('/', '/'), '/');
  assert.equal(toAppHref('/donasi', '/'), '/donasi');
  assert.equal(toAppHref('/', '/alqudwah-baru/'), '/alqudwah-baru/');
  assert.equal(toAppHref('/donasi', '/alqudwah-baru/'), '/alqudwah-baru/donasi');
});
