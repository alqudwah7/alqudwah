import React, { useEffect, useState } from 'react';
import { BellRing, Lock, Send, ShieldCheck, X } from 'lucide-react';
import type { UpdateItem } from '../utils/catalog';
import { withBase } from '../utils/paths';
import { OptimizedImage } from '../components/OptimizedImage';

interface UpdatePageProps {
  updates: UpdateItem[];
  onPublishUpdateSuccess: (update: UpdateItem) => void;
  onOpenNotifications: () => void;
}

export const UpdatePage: React.FC<UpdatePageProps> = ({
  updates,
  onPublishUpdateSuccess,
  onOpenNotifications,
}) => {
  const [selectedUpdate, setSelectedUpdate] = useState<UpdateItem | null>(null);
  const [showAdminDrawer, setShowAdminDrawer] = useState(false);

  // Admin state for publishing live Web Push + SSE updates securely
  const [hasPasswordConfigured, setHasPasswordConfigured] = useState(true);
  const [adminToken, setAdminToken] = useState<string>(() =>
    typeof sessionStorage !== 'undefined'
      ? sessionStorage.getItem('alqudwah-admin-token') || ''
      : ''
  );
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<UpdateItem['category']>('Pengumuman');
  const [summary, setSummary] = useState('');
  const [detail, setDetail] = useState('');
  const [publishBusy, setPublishBusy] = useState(false);
  const [publishMsg, setPublishMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (typeof data?.configured === 'boolean') {
          setHasPasswordConfigured(data.configured);
        }
      })
      .catch(() => {});
  }, []);

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const endpoint = hasPasswordConfigured ? '/api/admin/login' : '/api/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Autentikasi pengurus gagal.');
      } else {
        setAdminToken(data.token);
        sessionStorage.setItem('alqudwah-admin-token', data.token);
        setHasPasswordConfigured(true);
        setPassword('');
      }
    } catch {
      setAuthError('Gagal terhubung ke server autentikasi.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishMsg('');
    setPublishBusy(true);
    try {
      const res = await fetch('/api/updates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ title, category, summary, detail }),
      });
      const data = (await res.json()) as {
        update?: UpdateItem;
        pushDelivered?: number;
        error?: string;
      };
      if (res.status === 401) {
        setAdminToken('');
        sessionStorage.removeItem('alqudwah-admin-token');
        setPublishMsg('Sesi pengurus kedaluwarsa. Silakan masuk ulang.');
      } else if (!res.ok || !data.update) {
        setPublishMsg(data.error || 'Gagal menyiarkan pembaruan.');
      } else {
        onPublishUpdateSuccess(data.update);
        setTitle('');
        setSummary('');
        setDetail('');
        setPublishMsg(
          `Update disiarkan secara real-time (${data.pushDelivered ?? 0} pelanggan push).`
        );
      }
    } catch {
      setPublishMsg('Koneksi terputus saat mengirim pembaruan.');
    } finally {
      setPublishBusy(false);
    }
  };

  return (
    <div className="relative">
      {/* Exact Sticky h-screen Hero matching update.html */}
      <header className="sticky top-0 h-screen w-full bg-white flex items-center overflow-hidden -z-0">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="absolute right-0 top-0 w-[55vw] h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[130vh] h-[130vh] bg-brand-light rounded-full translate-x-[35%]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-10 items-center relative z-10 pt-16">
          <div className="flex flex-col gap-5 z-10 pl-2 lg:pl-8">
            <div className="inline-flex items-center gap-2 bg-orange-100/80 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full w-max">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
              </span>
              Update
            </div>

            <h1 className="text-5xl md:text-[54px] font-black text-black leading-[1.1] tracking-tight">
              Update History.
            </h1>

            <p className="text-black font-normal text-[15px] md:text-base max-w-sm leading-[1.6]">
              Pencapaian sudah menjelaskan betapa berat beban yang berhasil ditempuh.
            </p>
          </div>

          <div className="justify-center items-center relative z-10 hidden md:flex">
            <img
              src={withBase('/optimized/logo.webp')}
              alt="Logo ALQUDWAH"
              width={350}
              height={350}
              loading="lazy"
              className="w-[350px] h-auto object-contain"
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full flex flex-col bg-transparent">
        {/* Ringkasan Layered Curve Section */}
        <section className="bg-brand-dark layered-curve text-white pt-24 pb-20 md:pt-32 md:pb-24 px-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl md:text-[28px] font-bold mb-5 tracking-wide z-10 relative">
            Ringkasan
          </h2>
          <p className="text-base md:text-lg font-medium max-w-2xl text-white z-10 relative mb-7">
            Dengan ini kami mempersembahkan Alqudwah kepada dunia luas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 z-10 relative">
            <button
              type="button"
              onClick={onOpenNotifications}
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
            >
              <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
              Aktifkan Notifikasi Push
            </button>
            <button
              type="button"
              onClick={() => setShowAdminDrawer((v) => !v)}
              className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-white/10 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Siarkan Update (Pengurus)
            </button>
          </div>
        </section>

        {/* Discreet Admin Real-Time Push Broadcast Panel (when toggled) */}
        {showAdminDrawer && (
          <section className="bg-[#f6f7f9] border-b border-brand-orange/40 py-10 px-6">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl p-7 shadow-lg border border-gray-100 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                  <h3 className="text-base font-black text-black">
                    Panel Siaran Real-Time Pengurus
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdminDrawer(false)}
                  aria-label="Tutup panel pengurus"
                  className="text-gray-500 hover:text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!adminToken ? (
                <form onSubmit={handleAdminAuth} className="space-y-4">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {hasPasswordConfigured
                      ? 'Masukkan kata sandi pengurus untuk menyiarkan pembaruan ke seluruh pengguna.'
                      : 'Kata sandi pengurus belum diatur. Tetapkan kata sandi baru (minimal 8 karakter).'}
                  </p>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Kata sandi pengurus"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black"
                  />
                  {authError && (
                    <p className="text-xs font-semibold text-red-600">
                      {authError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 disabled:opacity-60"
                  >
                    {authBusy
                      ? 'Memverifikasi...'
                      : hasPasswordConfigured
                      ? 'Masuk Pengurus'
                      : 'Simpan & Masuk'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePublish} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-gray-600 mb-1">
                        Judul Pembaruan
                      </label>
                      <input
                        type="text"
                        required
                        minLength={4}
                        maxLength={120}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Jadwal Pembinaan Tilawah & Nagham 2026"
                        className="w-full px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-600 mb-1">
                        Kategori
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as UpdateItem['category'])}
                        className="w-full px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black"
                      >
                        <option value="Pengumuman">Pengumuman</option>
                        <option value="Kegiatan">Kegiatan</option>
                        <option value="Prestasi">Prestasi</option>
                        <option value="Rilis">Rilis</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">
                      Ringkasan Singkat
                    </label>
                    <input
                      type="text"
                      required
                      minLength={10}
                      maxLength={240}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Ringkasan yang tampil di halaman & notifikasi"
                      className="w-full px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">
                      Detail Lengkap (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      maxLength={800}
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black"
                    />
                  </div>
                  {publishMsg && (
                    <p className="text-xs font-semibold text-brand-orange">{publishMsg}</p>
                  )}
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={publishBusy}
                      className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      {publishBusy ? 'Menyiarkan...' : 'Siarkan Sekarang'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdminToken('');
                        sessionStorage.removeItem('alqudwah-admin-token');
                      }}
                      className="text-xs font-bold text-gray-500 hover:underline"
                    >
                      Keluar
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}

        {/* Exact Alternating Update History Rows matching update.html */}
        <section className="bg-[#fafafa] relative z-10 pointer-events-auto w-full">
          {updates.map((item, idx) => {
            const isEven = idx % 2 === 1;
            const isLast = idx === updates.length - 1;
            return (
              <div
                key={item.id}
                className={`w-full ${
                  isLast ? '' : 'border-b border-dashed border-brand-orange'
                } py-16 md:py-24 overflow-hidden`}
              >
                <div
                  className={`max-w-6xl mx-auto px-6 flex flex-col ${
                    isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                  } items-center gap-12 md:gap-20`}
                >
                  <div
                    className={`flex-1 flex flex-col ${
                      isEven
                        ? 'items-start md:items-end w-full'
                        : 'text-left items-start w-full'
                    }`}
                  >
                    <p
                      className={`text-sm text-gray-500 mb-4 font-medium w-full ${
                        isEven ? 'text-left md:text-right' : 'text-left'
                      }`}
                    >
                      {item.dateLabel} · {item.category}
                    </p>
                    <h3
                      className={`text-2xl md:text-3xl font-extrabold text-black mb-4 leading-snug w-full ${
                        isEven ? 'text-left md:text-right' : 'text-left'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-black text-[15px] font-medium mb-8 w-full leading-relaxed ${
                        isEven ? 'text-left md:text-right' : 'text-left'
                      }`}
                    >
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedUpdate(item)}
                      className="inline-block px-8 py-3 bg-[#fcd28f] text-black font-bold rounded-lg text-sm hover:opacity-90 transition-opacity"
                    >
                      Detail Update
                    </button>
                  </div>

                  {/* Exact 2-layer Offset Double-Frame Graphic from update.html */}
                  <div
                    className={`flex-1 flex justify-center ${
                      isEven ? 'md:justify-start' : 'md:justify-end'
                    } w-full`}
                  >
                    <div className="relative w-64 h-64 md:w-80 md:h-72 mt-8 md:mt-0">
                      <div
                        className={`absolute inset-0 bg-[#a3a3a3] rounded-[2rem] border-[3px] border-black ${
                          isEven ? '-translate-x-4 -translate-y-4' : 'translate-x-4 -translate-y-4'
                        }`}
                      />
                      <div className="absolute inset-0 bg-[#c4c4c4] rounded-[2rem] border-[3px] border-black overflow-hidden">
                        <OptimizedImage
                          webpSrc={item.imageWebp}
                          fallbackSrc={item.imageFallback}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* Update Detail Modal */}
      {selectedUpdate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail Update"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="w-full max-w-lg rounded-[2rem] bg-white p-8 border border-gray-100 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block bg-[#fcd28f] text-black text-[11px] font-bold px-3 py-1 rounded-md mb-2">
                  {selectedUpdate.dateLabel} · {selectedUpdate.category}
                </span>
                <h3 className="text-xl font-black text-black leading-snug">
                  {selectedUpdate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                aria-label="Tutup detail update"
                className="p-2 rounded-full hover:bg-gray-100 text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {selectedUpdate.detail}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
