import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_DONATION_ACCOUNT } from '../utils/catalog';
import { withBase } from '../utils/paths';

export const DonatePage: React.FC = () => {
  const [copiedAccount, setCopiedAccount] = useState(false);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_DONATION_ACCOUNT.accountNumber);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = OFFICIAL_DONATION_ACCOUNT.accountNumber;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
    setCopiedAccount(true);
    window.setTimeout(() => setCopiedAccount(false), 2200);
  };

  return (
    <div className="relative min-h-screen bg-gray-100 flex items-center justify-center py-28 px-4 overflow-hidden">
      {/* Exact Animated Blobs from donate.html */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Glassmorphic Centered Card matching donate.html */}
      <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-7 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-lg w-full mx-auto text-center relative z-10 border border-white">
        <div className="w-[70px] h-[70px] mx-auto rounded-full bg-brand-light flex items-center justify-center mb-5 shadow-sm overflow-hidden">
          <img
            src={withBase('/optimized/logo-sm.webp')}
            alt="Logo AL-QUDWAH"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
        </div>

        <div className="inline-flex items-center gap-2 bg-orange-100/80 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full mb-4 w-max mx-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
          </span>
          Donasi Acara Hauliah &amp; Pelantikan
        </div>

        <h1 className="text-2xl md:text-[28px] font-black text-black mb-3 tracking-tight leading-tight">
          Donasi Kegiatan <span className="text-brand-orange">Al-Qudwah</span>
        </h1>
        <p className="text-black font-medium text-[13px] md:text-[14.5px] mb-6 leading-[1.6] opacity-90">
          Donasi saat ini diperuntukkan bagi acara{' '}
          <strong className="font-bold text-black">
            Hauliah KH. Zaini bin Abdul Ghani dan Pelantikan Kepengurusan Jam&apos;iyyah Al-Qudwah
          </strong>
          .
        </p>

        {/* Official BRI Transfer Account Card */}
        <div className="mb-4 rounded-2xl bg-[#fcfaf7] border border-[#f3a953]/50 p-4 text-left shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#3c2a2a]">
              <Landmark className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
              <span>Rekening Resmi Transfer</span>
            </div>
            <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#00529C] text-white tracking-wide whitespace-nowrap shrink-0">
              Bank {OFFICIAL_DONATION_ACCOUNT.bank}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xl sm:text-[22px] font-black tracking-wider text-black tabular-nums select-all">
                {OFFICIAL_DONATION_ACCOUNT.accountNumber}
              </p>
              <p className="text-xs font-semibold text-[#59433d] mt-0.5">
                a.n. <span className="font-bold text-black">{OFFICIAL_DONATION_ACCOUNT.accountName}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyAccount}
              aria-label={`Salin nomor rekening BRI ${OFFICIAL_DONATION_ACCOUNT.accountNumber}`}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 border ${
                copiedAccount
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-black border-[#f3a953] hover:bg-brand-orange hover:text-white hover:border-brand-orange'
              }`}
            >
              {copiedAccount ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin No. Rek</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Transparency & WhatsApp Verification Info */}
        <div className="mb-5 rounded-2xl bg-orange-50/75 border border-[#f3a953]/35 p-4 text-left">
          <p className="text-[12.5px] font-medium text-[#3c2a2a] leading-relaxed">
            Semua hasil kerja/bukti adanya kegiatan akan segera dicantumkan di website atau dari
            nomor WA di bawah ini:
          </p>
          <a
            href={`https://wa.me/${OFFICIAL_DONATION_ACCOUNT.whatsappConfirm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-500/40 text-xs font-bold text-emerald-800 hover:bg-emerald-50 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">WA: {OFFICIAL_DONATION_ACCOUNT.whatsappDisplay}</span>
          </a>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-orange shrink-0" aria-hidden="true" />
          Pastikan transfer hanya ke rekening resmi Bank BRI di atas.
        </p>
      </div>
    </div>
  );
};

interface TimelineNode {
  id: string;
  label: string;
}

const ABOUT_TIMELINE_NODES: TimelineNode[] = [
  { id: 'tentang-alqudwah', label: 'Tentang Al-Qudwah' },
  { id: 'apa-itu-alqudwah', label: 'Apa itu Al-Qudwah?' },
  { id: 'sejarah-alqudwah', label: 'Sejarah Berdiri' },
  { id: 'website-alqudwah', label: 'Visi & Website' },
  { id: 'hubungi-kami', label: 'Hubungi Kami' },
];

export const AboutPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('tentang-alqudwah');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const sections = ABOUT_TIMELINE_NODES.map((node) => document.getElementById(node.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { ticketId?: string; error?: string };
      if (!res.ok || !data.ticketId) {
        setErrorMsg(data.error || 'Gagal mengirim pesan.');
      } else {
        setSentRef(data.ticketId);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Gagal terhubung ke server.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col lg:flex-row relative">
      {/* LEFT MAIN CANVAS matching user's design mockup */}
      <div className="flex-1 relative bg-white overflow-x-clip">
        {/* Soft Orange Radial Blur Blobs */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[4%] left-[8%] w-[420px] h-[420px] bg-brand-orange/35 rounded-full filter blur-3xl opacity-85" />
          <div className="absolute top-[26%] left-[44%] w-[460px] h-[460px] bg-brand-orange/30 rounded-full filter blur-3xl opacity-75" />
          <div className="absolute top-[60%] left-[12%] w-[420px] h-[420px] bg-brand-tan/30 rounded-full filter blur-3xl opacity-70" />
        </div>

        {/* Compact Mobile Timeline Strip (< lg) */}
        <div className="lg:hidden sticky top-24 z-30 px-4 pt-2">
          <nav
            aria-label="Navigasi bagian tentang kami"
            className="bg-[#3c2a2a] text-white rounded-full p-1.5 flex items-center gap-1.5 overflow-x-auto shadow-md"
          >
            {ABOUT_TIMELINE_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => scrollToSection(node.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${
                  activeSection === node.id
                    ? 'bg-[#f3a953] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {node.label}
              </button>
            ))}
          </nav>
        </div>

        <main className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-28 lg:pt-36 pb-24 space-y-20">
          {/* 1. Tentang Alqudwah Header + Thick Black Dashed Line */}
          <section id="tentang-alqudwah" className="text-center scroll-mt-32">
            <div className="inline-block bg-[#fbeed9] text-[#f3a953] text-xs font-extrabold px-4 py-1.5 rounded-full mb-5">
              Profil Lembaga
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-black leading-[1.1] tracking-tight">
              Tentang <span className="text-brand-orange">Al-Qudwah</span>
            </h1>

            <hr className="border-0 border-t-[4px] border-dashed border-black w-full my-8" />

            <p className="text-base sm:text-lg font-extrabold text-black tracking-tight">
              Mengenal Lebih Dekat Al-Qudwah Terbuka
            </p>
          </section>

          {/* 2. Apa itu Alqudwah? + Large Rounded Dark-Brown Card */}
          <section id="apa-itu-alqudwah" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Apa itu <span className="text-brand-orange">Al-Qudwah</span>?
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] space-y-5 leading-relaxed">
              <p className="text-sm sm:text-[15.5px] text-white/95">
                <strong className="text-[#f3a953]">AL-QUDWAH</strong> (Ahlul Qurra&apos;
                Darullughah Wadda&apos;wah) adalah organisasi dan wadah pembinaan Al-Qur&apos;an
                resmi di bawah naungan Pondok Pesantren Darullughah Wadda&apos;wah, Bangil,
                Pasuruan.
              </p>
              <p className="text-sm sm:text-[15.5px] text-white/90">
                Fokus utama Al-Qudwah ialah mencetak generasi qari&apos; Al-Qur&apos;an yang fasih
                tajwid bersanad, mendalami ilmu qira&apos;at serta nagham, dan menghidupkan akhlak
                Qur&apos;ani dalam khidmat kepada umat.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-black/15 rounded-2xl p-4 border border-white/10">
                  <p className="text-xl font-black text-[#f3a953]">123</p>
                  <p className="text-xs font-bold text-white/85">Anggota Aktif</p>
                </div>
                <div className="bg-black/15 rounded-2xl p-4 border border-white/10">
                  <p className="text-xl font-black text-[#f3a953]">12</p>
                  <p className="text-xs font-bold text-white/85">Dewan Pembina</p>
                </div>
                <div className="bg-black/15 rounded-2xl p-4 border border-white/10">
                  <p className="text-xl font-black text-[#f3a953]">4 Jenjang</p>
                  <p className="text-xs font-bold text-white/85">Pembinaan Terstruktur</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Sejarah Berdiri */}
          <section id="sejarah-alqudwah" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Sejarah <span className="text-brand-orange">Berdiri</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] space-y-6">
              <div className="border-l-2 border-[#f3a953] pl-5 space-y-5">
                <div>
                  <span className="inline-block text-[11px] font-extrabold text-[#f3a953] uppercase tracking-wider mb-1">
                    Awal Perintisan · 2020
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mb-1">
                    Pembentukan Halaqah Ahlul Qurra&apos;
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    Dimulai dari majelis talaqqi tilawah, pembinaan tajwid, serta pendalaman nagham
                    bersama asatidz di Darullughah Wadda&apos;wah untuk menstandardisasi bacaan
                    bersanad para santri.
                  </p>
                </div>
                <div>
                  <span className="inline-block text-[11px] font-extrabold text-[#f3a953] uppercase tracking-wider mb-1">
                    Konsolidasi · 2022–2024
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mb-1">
                    Kurikulum Empat Jenjang &amp; Musabaqah
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    Menyusun kurikulum pembinaan harian, mingguan, bulanan, hingga karantina
                    tahunan serta mengutus delegasi pada ajang MTQ dan festival keilmuan.
                  </p>
                </div>
                <div>
                  <span className="inline-block text-[11px] font-extrabold text-[#f3a953] uppercase tracking-wider mb-1">
                    Transformasi · 2026
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mb-1">
                    Portal Terbuka Al-Qudwah Official
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    Membuka akses informasi kegiatan, arsip kepengurusan lintas angkatan, dan kanal
                    notifikasi real-time bagi santri, alumni, dan masyarakat luas.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Visi & Website Alqudwah */}
          <section id="website-alqudwah" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Visi &amp; <span className="text-brand-orange">Website</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-lg font-black text-[#f3a953]">Visi &amp; Misi Lembaga</h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Menjaga kemurnian bacaan Al-Qur&apos;an dengan sanad yang muttashil, mendalami
                  ilmu qira&apos;at serta nagham, membina adab thalabul ilmi, dan menghadirkan
                  manfaat nyata di tengah masyarakat sekitar Raci dan Nusantara.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-black text-[#f3a953]">Tentang Website Ini</h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Portal Al-Qudwah dirancang dengan navigasi cepat, arsip kepengurusan per tahun,
                  katalog karya santri, serta siaran pengumuman langsung berbasis notifikasi push
                  dengan perlindungan data publik yang ketat.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Hubungi Kami */}
          <section id="hubungi-kami" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Hubungi <span className="text-brand-orange">Kami</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 space-y-4">
                <h3 className="text-lg font-black text-[#f3a953]">Sekretariat Al-Qudwah</h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#f3a953] shrink-0 mt-0.5" aria-hidden="true" />
                  Jl. Raya Raci No. 51, RT. 04 / RW. 03 Panumbuan, Raci 67153 Bangil - Pasuruan -
                  Jawa Timur
                </p>
                <p className="text-xs sm:text-sm text-white/90 flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#f3a953] shrink-0" aria-hidden="true" />
                  alqudwah7@gmail.com
                </p>
              </div>

              <div className="md:col-span-7 bg-white rounded-3xl p-6 text-black">
                {sentRef ? (
                  <div className="space-y-3">
                    <p className="text-sm font-bold text-black">
                      Pesan Diterima ({sentRef})
                    </p>
                    <p className="text-xs text-gray-600">
                      Terima kasih telah menghubungi AL-QUDWAH. Pengurus kami akan segera merespons.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSentRef('')}
                      className="bg-brand-orange text-white px-5 py-2 rounded-full text-xs font-bold"
                    >
                      Kirim Pesan Baru
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Lengkap"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black focus:outline-none focus:border-brand-orange"
                    />
                    <input
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Aktif"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black focus:outline-none focus:border-brand-orange"
                    />
                    <textarea
                      required
                      minLength={10}
                      maxLength={800}
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Pesan atau pertanyaan untuk sekretariat..."
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-black focus:outline-none focus:border-brand-orange"
                    />
                    {errorMsg && (
                      <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
                    )}
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      {sending ? 'Mengirim...' : 'Kirim Pesan'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* RIGHT STICKY DARK-BROWN TIMELINE SIDEBAR matching user's design mockup */}
      <aside
        aria-label="Linimasa Tentang Al-Qudwah"
        className="hidden lg:flex lg:w-[270px] xl:w-[310px] shrink-0 bg-[#3c2a2a] text-white relative"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center pt-20 pb-10 px-4">
          <div className="relative h-[72vh] max-h-[580px] w-full flex flex-col justify-between items-center">
            {/* Vertical White Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[2px] bg-white/90"
            />
            {ABOUT_TIMELINE_NODES.map((node, idx) => {
              const labelOnLeft = idx % 2 === 0;
              const isActive = activeSection === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => scrollToSection(node.id)}
                  className="relative z-10 w-full flex items-center justify-center group focus:outline-none py-1"
                >
                  {/* Alternating Left Label */}
                  <span
                    className={`w-[calc(50%-18px)] pr-3 text-right text-[11px] xl:text-xs font-extrabold transition-colors leading-tight ${
                      labelOnLeft
                        ? isActive
                          ? 'text-[#f3a953]'
                          : 'text-white/85 group-hover:text-[#f3a953]'
                        : 'opacity-0 pointer-events-none select-none'
                    }`}
                  >
                    {node.label}
                  </span>

                  {/* Circular Orange Fill + White Ring Node */}
                  <span
                    className={`w-4 h-4 rounded-full border-[2.5px] border-white transition-transform duration-200 shrink-0 ${
                      isActive
                        ? 'bg-[#f3a953] scale-125 shadow-[0_0_12px_rgba(243,169,83,0.75)]'
                        : 'bg-[#f3a953] group-hover:scale-110'
                    }`}
                  />

                  {/* Alternating Right Label */}
                  <span
                    className={`w-[calc(50%-18px)] pl-3 text-left text-[11px] xl:text-xs font-extrabold transition-colors leading-tight ${
                      !labelOnLeft
                        ? isActive
                          ? 'text-[#f3a953]'
                          : 'text-white/85 group-hover:text-[#f3a953]'
                        : 'opacity-0 pointer-events-none select-none'
                    }`}
                  >
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};
