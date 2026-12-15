import { useCallback, useEffect, useRef, useState } from 'react';
import type { UpdateItem } from '../utils/catalog';
import { withBase } from '../utils/paths';

export interface RealtimeNotificationItem {
  id: string;
  title: string;
  body: string;
  url: string;
  createdAt: string;
  read: boolean;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function useRealtimeNotifications(
  onNewUpdate: (update: UpdateItem) => void,
  onNavigate?: (path: string) => void
) {
  const [notifications, setNotifications] = useState<RealtimeNotificationItem[]>([]);
  const [sseConnected, setSseConnected] = useState(false);
  const [pushSubscribed, setPushSubscribed] = useState(false);
  const [pushPermission, setPushPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [pushStatusText, setPushStatusText] = useState<string>('');
  const [subscribing, setSubscribing] = useState(false);
  const onNewUpdateRef = useRef(onNewUpdate);
  const onNavigateRef = useRef(onNavigate);

  useEffect(() => {
    onNewUpdateRef.current = onNewUpdate;
    onNavigateRef.current = onNavigate;
  }, [onNewUpdate, onNavigate]);

  // Check existing Service Worker push subscription on mount
  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    navigator.serviceWorker.ready
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => {
        setPushSubscribed(!!sub);
      })
      .catch(() => {});

    const onSwMessage = (event: MessageEvent) => {
      if (event.data?.type === 'ALQUDWAH_NAVIGATE' && typeof event.data.url === 'string') {
        onNavigateRef.current?.(event.data.url);
      }
    };
    navigator.serviceWorker.addEventListener('message', onSwMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onSwMessage);
  }, []);

  // Real-time Server-Sent Events (SSE) stream
  useEffect(() => {
    let eventSource: EventSource | null = null;
    let reconnectTimer: number | undefined;
    let disposed = false;

    const connect = () => {
      if (disposed) return;
      eventSource = new EventSource('/api/events/stream');

      eventSource.addEventListener('connected', () => {
        if (!disposed) setSseConnected(true);
      });

      eventSource.addEventListener('content-update', (event) => {
        try {
          const parsed = JSON.parse((event as MessageEvent).data) as {
            update?: UpdateItem;
            notification?: Omit<RealtimeNotificationItem, 'read'>;
          };
          if (parsed.update) {
            onNewUpdateRef.current(parsed.update);
          }
          if (parsed.notification) {
            const incoming: RealtimeNotificationItem = {
              ...parsed.notification,
              read: false,
            };
            setNotifications((prev) => [incoming, ...prev.filter((n) => n.id !== incoming.id)].slice(0, 20));

            // Show native browser notification when permitted and tab not focused (or push SW didn't already show)
            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.ready
                  .then((reg) =>
                    reg.showNotification(incoming.title, {
                      body: incoming.body,
                      icon: withBase('/pwa-192x192.png'),
                      tag: incoming.id,
                      data: { url: incoming.url },
                    })
                  )
                  .catch(() => {});
              }
            }
          }
        } catch {
          // Ignore malformed event
        }
      });

      eventSource.onerror = () => {
        if (!disposed) {
          setSseConnected(false);
          eventSource?.close();
          // Verify whether backend API exists before scheduling reconnect (prevents loops on static GitHub Pages)
          fetch('/api/updates', { method: 'HEAD' })
            .then((r) => {
              if (!disposed && r.ok) {
                reconnectTimer = window.setTimeout(connect, 4000);
              }
            })
            .catch(() => {});
        }
      };
    };

    connect();
    return () => {
      disposed = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      eventSource?.close();
    };
  }, []);

  const subscribePush = useCallback(async () => {
    setSubscribing(true);
    setPushStatusText('');
    try {
      if (typeof Notification === 'undefined') {
        setPushSubscribed(true);
        setPushStatusText('Notifikasi real-time dalam aplikasi aktif.');
        return true;
      }

      const permission = await Notification.requestPermission();
      setPushPermission(permission);
      if (permission !== 'granted') {
        setPushStatusText('Izin notifikasi browser ditolak; pembaruan tetap masuk di kotak masuk aplikasi.');
        return false;
      }

      if ('serviceWorker' in navigator && 'PushManager' in window) {
        const keyRes = await fetch('/api/push/vapid-public-key');
        const keyData = (await keyRes.json()) as { publicKey?: string };
        if (keyData.publicKey) {
          const registration = await navigator.serviceWorker.ready;
          const existing = await registration.pushManager.getSubscription();
          const subscription =
            existing ??
            (await registration.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey: urlBase64ToUint8Array(keyData.publicKey) as BufferSource,
            }));

          const subJson = subscription.toJSON();
          const res = await fetch('/api/push/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              endpoint: subJson.endpoint,
              keys: subJson.keys,
            }),
          });
          if (res.ok) {
            setPushSubscribed(true);
            setPushStatusText('Notifikasi push real-time aktif untuk perangkat ini.');
            return true;
          }
        }
      }

      setPushSubscribed(true);
      setPushStatusText('Notifikasi real-time aktif.');
      return true;
    } catch {
      setPushStatusText('Pembaruan real-time dalam aplikasi aktif (push browser dibatasi lingkungan).');
      return false;
    } finally {
      setSubscribing(false);
    }
  }, []);

  const unsubscribePush = useCallback(async () => {
    setSubscribing(true);
    try {
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        if (sub) {
          await fetch('/api/push/unsubscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ endpoint: sub.endpoint }),
          });
          await sub.unsubscribe();
        }
      }
      setPushSubscribed(false);
      setPushStatusText('Langganan push browser dinonaktifkan.');
    } catch {
      setPushStatusText('Gagal menonaktifkan langganan push.');
    } finally {
      setSubscribing(false);
    }
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
    notifications,
    unreadCount,
    sseConnected,
    pushSubscribed,
    pushPermission,
    pushStatusText,
    subscribing,
    subscribePush,
    unsubscribePush,
    markAllRead,
  };
}
