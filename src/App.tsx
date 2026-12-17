import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BellRing, X } from 'lucide-react';
import { Navbar, type AppRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingDock } from './components/FloatingDock';
import { HomePage } from './pages/HomePage';
import { useRealtimeNotifications } from './hooks/useRealtimeNotifications';
import {
  INITIAL_UPDATES,
  addToCartItems,
  parseUpdateDetailId,
  updateCartQuantity,
  type CartItem,
  type UpdateItem,
} from './utils/catalog';
import { stripBase, toAppHref } from './utils/paths';

const loadUpdatePage = () => import('./pages/UpdatePage').then((m) => ({ default: m.UpdatePage }));
const loadUpdateDetailPage = () =>
  import('./pages/UpdateDetailPage').then((m) => ({ default: m.UpdateDetailPage }));
const loadProgramPage = () => import('./pages/ProgramPage').then((m) => ({ default: m.ProgramPage }));
const loadMembersPage = () => import('./pages/MembersPage').then((m) => ({ default: m.MembersPage }));
const loadStorePage = () => import('./pages/StorePage').then((m) => ({ default: m.StorePage }));
const loadDonatePage = () =>
  import('./pages/DonateAndAboutPage').then((m) => ({ default: m.DonatePage }));
const loadAboutPage = () =>
  import('./pages/DonateAndAboutPage').then((m) => ({ default: m.AboutPage }));
const loadVerifyPage = () =>
  import('./pages/VerifyPage').then((m) => ({ default: m.VerifyPage }));

const UpdatePage = lazy(loadUpdatePage);
const UpdateDetailPage = lazy(loadUpdateDetailPage);
const ProgramPage = lazy(loadProgramPage);
const MembersPage = lazy(loadMembersPage);
const StorePage = lazy(loadStorePage);
const DonatePage = lazy(loadDonatePage);
const AboutPage = lazy(loadAboutPage);
const VerifyPage = lazy(loadVerifyPage);

const PREFETCHERS: Record<AppRoute, () => Promise<unknown>> = {
  '/': () => Promise.resolve(),
  '/update': loadUpdatePage,
  '/program': loadProgramPage,
  '/anggota': loadMembersPage,
  '/store': loadStorePage,
  '/verifikasi': loadVerifyPage,
  '/donasi': loadDonatePage,
  '/tentang': loadAboutPage,
};

function parseRoute(pathname: string): AppRoute {
  const clean = stripBase(pathname);
  if (
    clean === '/' ||
    clean === '/update' ||
    clean === '/program' ||
    clean === '/anggota' ||
    clean === '/store' ||
    clean === '/verifikasi' ||
    clean === '/donasi' ||
    clean === '/tentang'
  ) {
    return clean;
  }
  return '/';
}

function parseRouteState(pathname: string): { route: AppRoute; updateId: string | null } {
  const clean = stripBase(pathname);
  const detailId = parseUpdateDetailId(clean);
  if (detailId) {
    return { route: '/update', updateId: detailId };
  }
  return { route: parseRoute(pathname), updateId: null };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteState(window.location.pathname).route : '/'
  );
  const [selectedUpdateId, setSelectedUpdateId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseRouteState(window.location.pathname).updateId : null
  );
  const [updates, setUpdates] = useState<UpdateItem[]>(INITIAL_UPDATES);
  const [notifOpen, setNotifOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [liveToast, setLiveToast] = useState<UpdateItem | null>(null);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    setSelectedUpdateId(null);
    if (typeof window !== 'undefined') {
      const targetUrl = toAppHref(nextRoute);
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openUpdateDetail = useCallback((updateId: string) => {
    setRoute('/update');
    setSelectedUpdateId(updateId);
    if (typeof window !== 'undefined') {
      const targetUrl = toAppHref(`/update/${encodeURIComponent(updateId)}`);
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const prefetchRoute = useCallback((target: AppRoute) => {
    PREFETCHERS[target]?.().catch(() => {});
  }, []);

  // Browser back/forward SPA navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteState(window.location.pathname);
      setRoute(next.route);
      setSelectedUpdateId(next.updateId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Warm-cache secondary route chunks during browser idle time for instant transitions
  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    const preloadAll = () => {
      loadProgramPage();
      loadUpdatePage();
      loadUpdateDetailPage();
      loadMembersPage();
      loadStorePage();
    };
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(preloadAll, { timeout: 1500 });
    } else {
      const timer = window.setTimeout(preloadAll, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // Hydrate latest updates from ETag-cached API
  useEffect(() => {
    fetch('/api/updates')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { updates?: UpdateItem[] } | null) => {
        if (data?.updates && Array.isArray(data.updates) && data.updates.length > 0) {
          setUpdates(data.updates);
        }
      })
      .catch(() => {});
  }, []);

  const handleIncomingLiveUpdate = useCallback((incoming: UpdateItem) => {
    setUpdates((prev) => {
      if (prev.some((u) => u.id === incoming.id)) return prev;
      return [incoming, ...prev];
    });
    setLiveToast(incoming);
    window.setTimeout(() => {
      setLiveToast((curr) => (curr?.id === incoming.id ? null : curr));
    }, 7000);
  }, []);

  const {
    notifications,
    unreadCount,
    sseConnected,
    pushSubscribed,
    pushStatusText,
    subscribing,
    subscribePush,
    unsubscribePush,
    markAllRead,
  } = useRealtimeNotifications(handleIncomingLiveUpdate, (path) =>
    navigate(parseRoute(path))
  );

  const handleAddToCart = useCallback((productId: string, size: string) => {
    setCart((prev) => addToCartItems(prev, productId, size));
  }, []);

  const handleUpdateCartQty = useCallback((productId: string, size: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, productId, size, delta));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#fcfaf7] text-[#1c1917]">
        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          onPrefetch={prefetchRoute}
          unreadNotifications={unreadCount}
          onOpenNotifications={() => {
            setNotifOpen(true);
            markAllRead();
          }}
        />

        {/* Real-Time Push Toast Alert */}
        <AnimatePresence>
          {liveToast && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              role="status"
              className="fixed bottom-20 left-4 right-4 sm:left-auto sm:bottom-auto sm:top-20 sm:right-4 z-50 sm:w-[360px] rounded-2xl bg-white border border-[#f3a953] shadow-xl p-4 flex items-start gap-3"
            >
              <BellRing className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-[#9a3412]">
                  Pembaruan Baru · {liveToast.category}
                </p>
                <p className="text-xs font-bold text-[#1c1917] truncate">
                  {liveToast.title}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const targetId = liveToast.id;
                    setLiveToast(null);
                    openUpdateDetail(targetId);
                  }}
                  className="mt-1.5 text-[11px] font-bold text-[#b45309] hover:underline"
                >
                  Lihat Detail Update
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLiveToast(null)}
                aria-label="Tutup notifikasi"
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route}:${selectedUpdateId ?? ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
            >
              {route === '/' ? (
                <HomePage
                  latestUpdate={updates[0]}
                  onNavigate={navigate}
                  onPrefetch={prefetchRoute}
                  onOpenNotifications={() => {
                    setNotifOpen(true);
                    markAllRead();
                  }}
                  onOpenUpdateDetail={openUpdateDetail}
                />
              ) : (
                <Suspense
                  fallback={
                    <div className="max-w-6xl mx-auto py-20 px-6 space-y-6" aria-busy="true">
                      <div className="h-10 w-64 rounded-xl bg-stone-200 animate-pulse" />
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="h-52 rounded-2xl bg-stone-200 animate-pulse" />
                        <div className="h-52 rounded-2xl bg-stone-200 animate-pulse" />
                        <div className="h-52 rounded-2xl bg-stone-200 animate-pulse" />
                      </div>
                    </div>
                  }
                >
                  {route === '/update' &&
                    (selectedUpdateId ? (
                      <UpdateDetailPage
                        update={updates.find((u) => u.id === selectedUpdateId) ?? updates[0]}
                        onBack={() => navigate('/update')}
                        onNavigate={navigate}
                      />
                    ) : (
                      <UpdatePage
                        updates={updates}
                        onPublishUpdateSuccess={handleIncomingLiveUpdate}
                        onOpenNotifications={() => {
                          setNotifOpen(true);
                          markAllRead();
                        }}
                        onOpenDetail={openUpdateDetail}
                      />
                    ))}
                  {route === '/program' && <ProgramPage />}
                  {route === '/anggota' && <MembersPage />}
                  {route === '/store' && (
                    <StorePage
                      onAddToCart={handleAddToCart}
                      onOpenCart={() => setCartOpen(true)}
                    />
                  )}
                  {route === '/verifikasi' && <VerifyPage />}
                  {route === '/donasi' && <DonatePage />}
                  {route === '/tentang' && <AboutPage />}
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <Footer onNavigate={navigate} />

        <FloatingDock
          notifications={notifications}
          unreadCount={unreadCount}
          sseConnected={sseConnected}
          pushSubscribed={pushSubscribed}
          pushStatusText={pushStatusText}
          subscribing={subscribing}
          onSubscribePush={subscribePush}
          onUnsubscribePush={unsubscribePush}
          onMarkAllRead={markAllRead}
          notifOpen={notifOpen}
          setNotifOpen={setNotifOpen}
          cart={cart}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          onUpdateCartQty={handleUpdateCartQty}
          onClearCart={handleClearCart}
          onNavigate={navigate}
        />
      </div>
    </MotionConfig>
  );
}
