/* Alqudwah Service Worker Push & Notification Handlers */
function resolveScopedUrl(relPath) {
  try {
    const scope = self.registration && self.registration.scope ? self.registration.scope : '/';
    return new URL(relPath.replace(/^\/+/, ''), scope).toString();
  } catch {
    return relPath;
  }
}

self.addEventListener('push', (event) => {
  let payload = {
    title: 'AL-QUDWAH Official',
    body: 'Pembaruan konten baru telah tersedia.',
    url: '/update',
    tag: 'alqudwah-update',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = {
        title: typeof parsed.title === 'string' ? parsed.title.slice(0, 120) : payload.title,
        body: typeof parsed.body === 'string' ? parsed.body.slice(0, 280) : payload.body,
        url:
          typeof parsed.url === 'string' && parsed.url.startsWith('/')
            ? parsed.url
            : '/update',
        tag: typeof parsed.tag === 'string' ? parsed.tag.slice(0, 64) : payload.tag,
      };
    } catch {
      const text = event.data.text();
      if (text) payload.body = text.slice(0, 280);
    }
  }

  const iconUrl = resolveScopedUrl('pwa-192x192.png');

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: iconUrl,
      badge: iconUrl,
      tag: payload.tag,
      renotify: true,
      data: { url: payload.url },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl =
    event.notification.data && typeof event.notification.data.url === 'string'
      ? event.notification.data.url
      : '/update';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsArr) => {
      for (const client of clientsArr) {
        if ('focus' in client) {
          client.focus();
          client.postMessage({ type: 'ALQUDWAH_NAVIGATE', url: targetUrl });
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(resolveScopedUrl(targetUrl));
      }
      return undefined;
    })
  );
});

