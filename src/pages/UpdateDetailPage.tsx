import React, { useEffect, useState } from 'react';
import { ArrowLeft, HandHeart } from 'lucide-react';
import { getUpdateDetailContent, type UpdateItem } from '../utils/catalog';
import type { AppRoute } from '../components/Navbar';
import { OptimizedImage } from '../components/OptimizedImage';

interface UpdateDetailPageProps {
  update: UpdateItem;
  onBack: () => void;
  onNavigate: (route: AppRoute) => void;
}

interface TimelineNode {
  id: string;
  label: string;
}

const DETAIL_TIMELINE_NODES: TimelineNode[] = [
  { id: 'ringkasan-update', label: 'Ringkasan Update' },
  { id: 'penjelasan-lengkap', label: 'Penjelasan Lengkap' },
  { id: 'rangkaian-agenda', label: 'Rangkaian Agenda' },
  { id: 'tujuan-informasi', label: 'Tujuan & Informasi' },
];

export const UpdateDetailPage: React.FC<UpdateDetailPageProps> = ({
  update,
  onBack,
  onNavigate,
}) => {
  const [activeSection, setActiveSection] = useState<string>('ringkasan-update');
  const content = getUpdateDetailContent(update);

  useEffect(() => {
    setActiveSection('ringkasan-update');
    const sections = DETAIL_TIMELINE_NODES.map((node) => document.getElementById(node.id)).filter(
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
  }, [update.id]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const timelineTitleParts = content.timelineTitle.trim().split(' ');
  const timelineLastWord = timelineTitleParts.pop() ?? '';
  const timelinePrefix = timelineTitleParts.join(' ');

  return (
    <div className="min-h-screen bg-white text-black flex flex-col lg:flex-row relative">
      {/* LEFT MAIN CANVAS matching Tentang Kami design */}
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
            aria-label="Navigasi bagian detail update"
            className="bg-[#3c2a2a] text-white rounded-full p-1.5 flex items-center gap-1.5 overflow-x-auto shadow-md"
          >
            {DETAIL_TIMELINE_NODES.map((node) => (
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
          {/* 1. Detail Update Header + Thick Black Dashed Line */}
          <section id="ringkasan-update" className="text-center scroll-mt-32">
            <div className="flex justify-center mb-6">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/90 px-4 py-1.5 text-xs font-bold text-black hover:border-[#f3a953] hover:text-[#f3a953] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali ke Daftar Update</span>
              </button>
            </div>

            <div className="inline-block bg-[#fbeed9] text-[#f3a953] text-xs font-extrabold px-4 py-1.5 rounded-full mb-5">
              {content.badgeLabel}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-black text-black leading-[1.15] tracking-tight max-w-3xl mx-auto">
              {update.title}
            </h1>

            <hr className="border-0 border-t-[4px] border-dashed border-black w-full my-8" />

            <p className="text-base sm:text-lg font-extrabold text-black tracking-tight max-w-2xl mx-auto leading-relaxed">
              {content.subtitle}
            </p>
          </section>

          {/* 2. Penjelasan Lengkap + Large Rounded Dark-Brown Card */}
          <section id="penjelasan-lengkap" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Penjelasan <span className="text-brand-orange">Lengkap</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] space-y-5 leading-relaxed">
              {(update.imageWebp || update.imageFallback) && (
                <div className="rounded-2xl overflow-hidden border border-white/15 max-h-72 bg-black/20">
                  <OptimizedImage
                    webpSrc={update.imageWebp}
                    fallbackSrc={update.imageFallback}
                    alt={update.title}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}

              {content.overviewParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-sm sm:text-[15.5px] ${
                    index === 0 ? 'text-white/95' : 'text-white/90'
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {content.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-black/15 rounded-2xl p-4 border border-white/10"
                  >
                    <p className="text-xl font-black text-[#f3a953]">{stat.value}</p>
                    <p className="text-xs font-bold text-white/85">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Rangkaian Agenda / Poin Utama */}
          <section id="rangkaian-agenda" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              {timelinePrefix ? `${timelinePrefix} ` : ''}
              <span className="text-brand-orange">{timelineLastWord}</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] space-y-6">
              <div className="border-l-2 border-[#f3a953] pl-5 space-y-5">
                {content.timelinePoints.map((point) => (
                  <div key={point.heading}>
                    <span className="inline-block text-[11px] font-extrabold text-[#f3a953] uppercase tracking-wider mb-1">
                      {point.tag}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white mb-1">
                      {point.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Tujuan & Informasi */}
          <section id="tujuan-informasi" className="space-y-6 scroll-mt-32">
            <h2 className="text-2xl sm:text-[26px] font-black text-black text-center">
              Tujuan &amp; <span className="text-brand-orange">Informasi</span>
            </h2>

            <div className="bg-[#59433d] text-white rounded-[2.25rem] p-8 sm:p-11 shadow-[0_18px_40px_-15px_rgba(60,42,42,0.28)] space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-[#f3a953]">
                    {content.leftColumnTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    {content.leftColumnBody}
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-black text-[#f3a953]">
                    {content.rightColumnTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    {content.rightColumnBody}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[#fbeed9] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Semua Update Al-Qudwah</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/donasi')}
                  className="inline-flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
                >
                  <HandHeart className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Informasi Donasi Kegiatan</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* RIGHT STICKY DARK-BROWN TIMELINE SIDEBAR matching Tentang Kami */}
      <aside
        aria-label="Linimasa Detail Update"
        className="hidden lg:flex lg:w-[270px] xl:w-[310px] shrink-0 bg-[#3c2a2a] text-white relative"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center pt-20 pb-10 px-4">
          <div className="relative h-[68vh] max-h-[540px] w-full flex flex-col justify-between items-center">
            {/* Vertical White Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[2px] bg-white/90"
            />
            {DETAIL_TIMELINE_NODES.map((node, idx) => {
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
