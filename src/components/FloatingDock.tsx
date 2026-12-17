import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellRing,
  Bot,
  CheckCheck,
  Download,
  MessageSquare,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import type { AppRoute } from './Navbar';
import type { RealtimeNotificationItem } from '../hooks/useRealtimeNotifications';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  STORE_PRODUCTS,
  calculateCartSummary,
  formatRupiah,
  type CartItem,
} from '../utils/catalog';

interface FloatingDockProps {
  notifications: RealtimeNotificationItem[];
  unreadCount: number;
  sseConnected: boolean;
  pushSubscribed: boolean;
  pushStatusText: string;
  subscribing: boolean;
  onSubscribePush: () => Promise<boolean>;
  onUnsubscribePush: () => Promise<void>;
  onMarkAllRead: () => void;
  notifOpen: boolean;
  setNotifOpen: (open: boolean) => void;
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  onUpdateCartQty: (productId: string, size: string, delta: number) => void;
  onClearCart: () => void;
  onNavigate: (route: AppRoute) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'model' | 'error';
  text: string;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  notifications,
  unreadCount,
  sseConnected,
  pushSubscribed,
  pushStatusText,
  subscribing,
  onSubscribePush,
  onUnsubscribePush,
  onMarkAllRead,
  notifOpen,
  setNotifOpen,
  cart,
  cartOpen,
  setCartOpen,
  onUpdateCartQty,
  onClearCart,
  onNavigate,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'model',
      text: 'Halo! Saya Asisten AI Al-Qudwah. Ada yang bisa saya bantu terkait informasi lembaga, program pendidikan, atau pendaftaran?',
    },
  ]);

  const chatListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    if (chatListRef.current) {
      chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
    }
  }, [messages, chatLoading]);

  const cartSummary = calculateCartSummary(cart, STORE_PRODUCTS);
  const productMap = new Map(STORE_PRODUCTS.map((p) => [p.id, p]));

  const sendChatMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || chatLoading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: trimmed }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'error',
            text: data.error || 'Maaf, asisten sedang tidak dapat dihubungi saat ini.',
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { id: `m-${Date.now()}`, sender: 'model', text: data.reply! }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'error',
          text: 'Gagal terhubung ke AI server. Silakan coba beberapa saat lagi.',
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <>
      {!isOnline && (
        <div
          role="status"
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-amber-600 px-4 py-1.5 text-xs font-bold text-white shadow-lg"
        >
          <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Offline Mode — Menggunakan data cache</span>
        </div>
      )}

      {/* Bottom-left Push Notification, Cart & PWA Install Controls */}
      <div className="fixed bottom-6 left-4 sm:left-6 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setNotifOpen(!notifOpen);
            if (!notifOpen && unreadCount > 0) onMarkAllRead();
          }}
          aria-label={`Buka pusat notifikasi real-time (${unreadCount} belum dibaca)`}
          className="relative h-11 px-3 rounded-full bg-white/95 border border-[#f3a953]/60 text-black shadow-md backdrop-blur flex items-center gap-2 text-xs font-bold hover:border-[#f3a953] transition-colors"
        >
          {pushSubscribed ? (
            <BellRing className="w-4 h-4 text-[#f3a953]" aria-hidden="true" />
          ) : (
            <Bell className="w-4 h-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">Notifikasi</span>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#f3a953] text-white text-[11px] font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        {cartSummary.totalItems > 0 && (
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Buka keranjang belanja (${cartSummary.totalItems} item)`}
            className="h-11 px-3 rounded-full bg-[#3c2a2a] text-white shadow-md flex items-center gap-1.5 text-xs font-bold"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{cartSummary.totalItems}</span>
          </button>
        )}

        {!isInstalled && isInstallable && (
          <button
            type="button"
            onClick={install}
            className="h-11 px-3 rounded-full bg-white/95 border border-[#f3a953]/60 text-black shadow-md backdrop-blur flex items-center gap-1.5 text-xs font-bold"
          >
            <Download className="w-4 h-4 text-[#f3a953]" aria-hidden="true" />
            <span className="hidden sm:inline">Install</span>
          </button>
        )}

        {!isInstalled && !isInstallable && isIOS && (
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="h-11 px-3 rounded-full bg-white/95 border border-[#f3a953]/60 text-black shadow-md backdrop-blur flex items-center gap-1.5 text-xs font-bold"
          >
            <Download className="w-4 h-4 text-[#f3a953]" aria-hidden="true" />
            <span className="hidden sm:inline">Install iOS</span>
          </button>
        )}
      </div>

      {/* Exact Bottom-Right Circular Orange Chatbot Toggle from AlqudwahOfficial */}
      <button
        type="button"
        onClick={() => setChatOpen((v) => !v)}
        aria-expanded={chatOpen}
        aria-label="Buka Asisten AL-QUDWAH"
        className="fixed bottom-6 right-6 z-50 bg-[#f3a953] text-white w-14 h-14 rounded-full shadow-[0_5px_15px_rgba(243,169,83,0.4)] flex items-center justify-center hover:scale-110 transition-transform duration-300"
      >
        <MessageSquare className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Real-Time Push Notification Drawer */}
      {notifOpen && (
        <div
          role="dialog"
          aria-label="Pusat Notifikasi Real-Time"
          className="fixed bottom-20 left-4 sm:left-6 z-50 w-[min(92vw,370px)] rounded-2xl bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.15)] overflow-hidden"
        >
          <div className="bg-[#3c2a2a] text-white p-4 flex justify-between items-center">
            <div>
              <h4 className="font-bold text-sm">Notifikasi Real-Time</h4>
              <p className="text-[11px] text-gray-300">
                {sseConnected ? 'Terhubung langsung ke server' : 'Menghubungkan ulang...'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNotifOpen(false)}
              aria-label="Tutup panel notifikasi"
              className="text-gray-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 border-b border-gray-100 bg-[#fcfaf7] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-black">
                Push Notifikasi Perangkat
              </span>
              {pushSubscribed ? (
                <button
                  type="button"
                  disabled={subscribing}
                  onClick={onUnsubscribePush}
                  className="px-3 py-1.5 rounded-full border border-gray-300 text-[11px] font-bold text-black"
                >
                  Nonaktifkan
                </button>
              ) : (
                <button
                  type="button"
                  disabled={subscribing}
                  onClick={onSubscribePush}
                  className="px-3.5 py-1.5 rounded-full bg-[#f3a953] text-white text-[11px] font-bold hover:bg-orange-500"
                >
                  {subscribing ? 'Mengaktifkan...' : 'Aktifkan Push'}
                </button>
              )}
            </div>
            {pushStatusText && (
              <p className="text-[11px] text-gray-600">{pushStatusText}</p>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-gray-100">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-gray-500">
                Belum ada notifikasi baru di sesi ini. Pembaruan dari pengurus akan muncul seketika di sini.
              </div>
            ) : (
              notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    onNavigate('/update');
                  }}
                  className="w-full text-left p-4 hover:bg-gray-50 transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#f3a953]">{item.title}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2">{item.body}</p>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-label="Keranjang Belanja Al-Qudwah Store"
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-gray-200 shadow-2xl">
            <div className="p-5 bg-[#3c2a2a] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">Keranjang ({cartSummary.totalItems})</h3>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutDone(false);
                }}
                aria-label="Tutup keranjang"
                className="p-1.5 rounded-full hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutDone ? (
                <div className="p-5 rounded-2xl bg-orange-50 border border-[#f3a953]/40 space-y-2">
                  <p className="text-sm font-bold text-black">
                    Pesanan Berhasil Dicatat
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Silakan lanjutkan konfirmasi pengiriman melalui kontak resmi Al-Qudwah Store.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-12">Keranjang belanja kosong.</p>
              ) : (
                cart.map((item) => {
                  const prod = productMap.get(item.productId);
                  if (!prod) return null;
                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-3 p-3 rounded-2xl border border-gray-100 bg-[#f6f7f9]"
                    >
                      <img
                        src={prod.imageWebp}
                        alt={prod.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-black line-clamp-1">
                          {prod.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Ukuran {item.size} · {formatRupiah(prod.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.productId, item.size, -1)}
                            aria-label={`Kurangi ${prod.name}`}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.productId, item.size, 1)}
                            aria-label={`Tambah ${prod.name}`}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && !checkoutDone && (
              <div className="p-5 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-600">Total</span>
                  <span className="font-black text-[#f3a953]">{formatRupiah(cartSummary.totalPrice)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Kosongkan keranjang"
                    className="px-3.5 py-2.5 rounded-full border border-gray-300 text-gray-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutDone(true);
                      onClearCart();
                    }}
                    className="flex-1 py-2.5 px-4 rounded-full bg-[#f3a953] text-white text-xs font-bold hover:bg-orange-500 transition-colors"
                  >
                    Checkout Sekarang
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Exact Chatbot Window from AlqudwahOfficial */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Asisten Virtual AL-QUDWAH"
          className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-96 max-w-sm bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-gray-100 flex flex-col overflow-hidden"
        >
          <div className="bg-[#3c2a2a] text-white p-4 flex justify-between items-center shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f3a953]/20 flex items-center justify-center text-[#f3a953]">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Asisten Al-Qudwah</h4>
                <p className="text-[10px] text-gray-300">Asisten Resmi Lembaga</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Tutup asisten"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={chatListRef}
            className="flex-1 p-4 h-[350px] overflow-y-auto bg-gray-50 flex flex-col gap-3 scroll-smooth"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 rounded-2xl shadow-sm text-[13px] max-w-[85%] leading-relaxed break-words ${
                  msg.sender === 'user'
                    ? 'bg-[#f3a953] text-white rounded-tr-sm self-end'
                    : msg.sender === 'error'
                    ? 'bg-red-50 text-red-600 border border-red-100 self-center text-center w-full text-[11px]'
                    : 'bg-white text-black border border-gray-100 rounded-tl-sm self-start'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {chatLoading && (
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 w-max self-start text-xs text-gray-500">
                Mengetik...
              </div>
            )}
          </div>

          <form
            onSubmit={sendChatMessage}
            className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ketik pertanyaan Anda..."
              aria-label="Ketik pertanyaan untuk Asisten Al-Qudwah"
              maxLength={400}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#f3a953] transition-colors text-black"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              aria-label="Kirim pesan"
              className="bg-[#f3a953] text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors shadow-sm shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl border border-gray-100">
            <h3 className="text-base font-bold text-black">
              Install di iPhone / iPad
            </h3>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              1. Ketuk tombol <strong>Share</strong> di Safari.
              <br />
              2. Pilih <strong>Add to Home Screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full rounded-full bg-[#f3a953] py-2.5 text-xs font-bold text-white"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
};
