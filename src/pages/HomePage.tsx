import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ShoppingCart, Box, Heart, MessageCircle, X, BellRing } from 'lucide-react';
import type { AppRoute } from '../components/Navbar';
import type { UpdateItem } from '../utils/catalog';
import { withBase } from '../utils/paths';

interface HomePageProps {
  latestUpdate: UpdateItem;
  onNavigate: (route: AppRoute) => void;
  onPrefetch: (route: AppRoute) => void;
  onOpenNotifications: () => void;
}

const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    src: '/assets/aistudio/788081536_17982349701118633_4699108361310801684_n_9541d371.jpg',
    alt: 'Tingkatkan Kualitas Suara, Organisasi Al-Qudwah Jalani Pembinaan Olah Suara',
    objectClass: 'object-center',
    likes: 142,
    comments: 18,
  },
  {
    id: 'ig-2',
    src: '/assets/aistudio/Screenshot_2026-12-15_100647_cf2c882d.png',
    alt: 'POV Alasan Santri Ngga Bisa Jauh dari Al-Quran — ALQUDWAH',
    objectClass: 'object-[50%_14%]',
    likes: 256,
    comments: 24,
  },
  {
    id: 'ig-3',
    src: '/assets/aistudio/Screenshot_2026-12-15_131228_34a302eb.png',
    alt: 'Hidup Kita Tidak Akan Lurus Kecuali Dengannya — Property of Alqudwah',
    objectClass: 'object-[50%_22%]',
    likes: 310,
    comments: 45,
  },
];

function useCountUp(target: number, inView: boolean): number {
  const [val, setVal] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!inView || animatedRef.current) return;
    animatedRef.current = true;
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        setVal(target);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return val;
}

export const HomePage: React.FC<HomePageProps> = ({
  latestUpdate,
  onNavigate,
  onPrefetch,
  onOpenNotifications,
}) => {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [countersVisible, setCountersVisible] = useState(false);
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = countersRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCountersVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCountersVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const countAnggota = useCountUp(123, countersVisible);
  const countPembina = useCountUp(12, countersVisible);
  const countJenjang = useCountUp(4, countersVisible);

  return (
    <div className="relative">
      {/* Exact Sticky Hero Section matching home.html */}
      <header className="sticky top-0 h-screen w-full bg-white flex items-center overflow-hidden -z-0 transition-colors">
        {/* Background Animated Blobs */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        {/* Exact Large Right Cream Circle */}
        <div className="absolute right-0 top-0 w-[55vw] h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[130vh] h-[130vh] bg-brand-light rounded-full translate-x-[35%] transition-colors" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-10 items-center relative z-10 pt-16">
          {/* Left Text Content */}
          <div className="flex flex-col gap-5 z-10 pl-2 lg:pl-8">
            <button
              type="button"
              onClick={onOpenNotifications}
              className="inline-flex items-center gap-2 bg-orange-100/80 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full w-max hover:bg-orange-100 transition-colors"
              title="Aktifkan notifikasi update real-time"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
              </span>
              Update
            </button>

            <h1 className="text-5xl md:text-[54px] font-black text-black leading-[1.1] tracking-tight">
              Website
              <br />
              <span className="text-brand-orange">Alqudwah 0.1</span>
              <br />
              Telah rilis!
            </h1>

            <p className="text-black font-normal text-[15px] md:text-base max-w-sm leading-[1.6]">
              Ialah sebuah inovasi terbaru kami
              <br />
              untuk mengembangkan organisasi
              <br />
              ALQUDWAH khususnya dan menjadi
              <br />
              sarana pendidikan yang lebih luas umumnya.
            </p>

            <div className="flex flex-wrap gap-4 mt-3">
              <button
                type="button"
                onClick={() => setShowDetailModal(true)}
                className="bg-brand-orange text-white px-7 py-3 rounded-full text-sm font-bold hover:bg-orange-500 hover:-translate-y-0.5 transition-all shadow-[0_5px_15px_rgba(243,169,83,0.3)]"
              >
                Detail Update
              </button>

              <a
                href="/update"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/update');
                }}
                onMouseEnter={() => onPrefetch('/update')}
                className="inline-block bg-white text-black border-2 border-black px-7 py-3 rounded-full text-sm font-bold hover:bg-gray-50 hover:-translate-y-0.5 transition-all text-center"
              >
                Jelajahi Update
              </a>
            </div>
          </div>

          {/* Right Logo Graphic */}
          <div className="justify-center items-center relative z-10 hidden md:flex">
            <img
              src={withBase('/optimized/logo.webp')}
              alt="Logo Resmi ALQUDWAH Ahlul Qurra Darullughah Wadda'wah"
              width={350}
              height={350}
              decoding="async"
              fetchPriority="high"
              className="w-[350px] h-auto object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </header>

      {/* Main Content Container scrolling over Sticky Header */}
      <main className="relative z-10 w-full flex flex-col bg-transparent">
        {/* Ringkasan Brown Layered Curve */}
        <section className="bg-brand-dark layered-curve text-white pt-24 pb-20 md:pt-32 md:pb-24 px-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl md:text-[28px] font-bold mb-5 tracking-wide z-10 relative">
            Ringkasan
          </h2>
          <p className="text-base md:text-lg font-medium max-w-2xl text-white z-10 relative">
            Dengan ini kami mempersembahkan Alqudwah kepada dunia luas
          </p>
        </section>

        {/* Akses Cepat Section */}
        <section className="bg-[#f6f7f9] py-20 px-6 transition-colors">
          <div className="max-w-5xl mx-auto flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-2">
              Akses Cepat
            </h2>
            <p className="text-black text-xs md:text-sm text-center font-medium mb-12">
              Portal Utama yang akan membawa mu ke jalan yang lebih baik.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
              <button
                type="button"
                onClick={() => onNavigate('/tentang')}
                onMouseEnter={() => onPrefetch('/tentang')}
                className="bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div className="w-[60px] h-[60px] rounded-full bg-red-50 flex items-center justify-center mb-5 text-red-500 text-2xl">
                  <BookOpen className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-black text-[17px] mb-3 text-black">Profil</h3>
                <p className="text-[11px] text-black font-medium leading-relaxed">
                  Kenali kami lebih dalam
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/store')}
                onMouseEnter={() => onPrefetch('/store')}
                className="bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div className="w-[60px] h-[60px] rounded-full bg-purple-50 flex items-center justify-center mb-5 text-purple-500 text-2xl">
                  <ShoppingCart className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-black text-[17px] mb-3 text-black">Store</h3>
                <p className="text-[11px] text-black font-medium leading-relaxed">
                  Merchandise dan karya resmi Alqudwah
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/program')}
                onMouseEnter={() => onPrefetch('/program')}
                className="bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div className="w-[60px] h-[60px] rounded-full bg-green-50 flex items-center justify-center mb-5 text-green-500 text-2xl">
                  <Box className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-black text-[17px] mb-3 text-black">Program</h3>
                <p className="text-[11px] text-black font-medium leading-relaxed">
                  Semua Program kami berupaya untuk mengembangkan dan meningkatkan kualitas para
                  santri
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* Counters Section */}
        <section ref={countersRef} className="bg-[#fcfaf7] py-16 px-6 transition-colors">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-around items-center gap-10">
            <div className="text-center">
              <div className="text-4xl md:text-[44px] font-black text-brand-orange mb-1">
                {countAnggota}
              </div>
              <div className="text-[17px] font-black text-black">Anggota</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-[44px] font-black text-brand-orange mb-1">
                {countPembina}
              </div>
              <div className="text-[17px] font-black text-black">Pembina</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-[44px] font-black text-brand-orange mb-1">
                {countJenjang}
              </div>
              <div className="text-[17px] font-black text-black">
                Jenjang Pembina
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Ringkasan Section */}
        <section className="bg-white py-24 px-6 transition-colors">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-8">
              Ringkasan
            </h2>
            <p className="text-[15px] md:text-[17px] text-black font-medium leading-[1.6]">
              ALQUDWAH (Ahlul Qurra&apos; Darullughah Wadda&apos;wah) adalah wadah pembinaan
              qari&apos;, tajwid bersanad, ilmu qira&apos;at serta nagham, dan pengabdian santri
              yang berpusat di Bangil, Pasuruan untuk menghidupkan akhlak Qur&apos;ani dalam
              khidmat kepada umat.
            </p>
          </div>
        </section>

        {/* Ikuti Kami! Gallery Section */}
        <section id="galeri" className="bg-[#f6f7f9] py-20 px-6 transition-colors">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-12 text-center">
              Ikuti Kami!
            </h2>

            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-[50px] h-[50px] rounded-full border border-gray-300 overflow-hidden flex items-center justify-center bg-white shadow-sm">
                    <img
                      src={withBase('/optimized/logo-sm.webp')}
                      alt="Profil Instagram ALQUDWAH"
                      width={50}
                      height={50}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-black font-medium text-[15px]">
                    alqudwah_dalwa
                  </span>
                </div>
                <a
                  href="https://www.instagram.com/alqudwah_dalwa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-black text-black px-6 py-1.5 rounded-full text-sm font-bold hover:bg-gray-100 transition-colors"
                >
                  Follow
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {INSTAGRAM_POSTS.map((post) => (
                  <a
                    key={post.id}
                    href="https://www.instagram.com/alqudwah_dalwa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group aspect-[4/5] rounded-3xl border-2 border-gray-200 bg-white shadow-sm overflow-hidden relative block"
                  >
                    <img
                      src={withBase(post.src)}
                      alt={post.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${post.objectClass} transition-transform duration-500 group-hover:scale-110`}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-5 text-white">
                      <span className="flex items-center gap-1.5 font-bold">
                        <Heart className="w-5 h-5 fill-current" aria-hidden="true" /> {post.likes}
                      </span>
                      <span className="flex items-center gap-1.5 font-bold">
                        <MessageCircle className="w-5 h-5 fill-current" aria-hidden="true" />{' '}
                        {post.comments}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Detail Update Modal */}
      {showDetailModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail Rilis Terbaru"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowDetailModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-[2rem] bg-white border border-gray-100 p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-orange-100/80 text-brand-orange text-[11px] font-extrabold px-3 py-1 rounded-full mb-2">
                  {latestUpdate.category} · {latestUpdate.dateLabel}
                </span>
                <h3 className="text-xl font-black text-black leading-snug">
                  {latestUpdate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDetailModal(false)}
                aria-label="Tutup detail update"
                className="p-2 rounded-full hover:bg-gray-100 text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {latestUpdate.detail}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowDetailModal(false);
                  onNavigate('/update');
                }}
                className="bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
              >
                Lihat Semua Update
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDetailModal(false);
                  onOpenNotifications();
                }}
                className="inline-flex items-center gap-2 border-2 border-black text-black px-5 py-2.5 rounded-full text-xs font-bold hover:bg-gray-50 transition-colors"
              >
                <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                Notifikasi Push
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
