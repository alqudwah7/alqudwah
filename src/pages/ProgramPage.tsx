import React, { useState } from 'react';
import { Calendar, Users, X } from 'lucide-react';
import { PROGRAMS_DATA, type ProgramItem } from '../utils/catalog';
import { OptimizedImage } from '../components/OptimizedImage';

export const ProgramPage: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const getBentoClass = (category: ProgramItem['category']) => {
    if (category === 'Event') {
      return 'group relative h-64 lg:h-[332px] rounded-3xl overflow-hidden shadow-xl border border-white/10 block transform hover:-translate-y-2 transition-all duration-300 lg:row-span-2 text-left';
    }
    if (category === 'Tahunan') {
      return 'group relative h-64 rounded-3xl overflow-hidden shadow-xl border border-white/10 block transform hover:-translate-y-2 transition-all duration-300 lg:col-span-2 text-left';
    }
    return 'group relative h-64 rounded-3xl overflow-hidden shadow-xl border border-white/10 block transform hover:-translate-y-2 transition-all duration-300 text-left';
  };

  return (
    <div className="relative">
      {/* Exact Sticky h-[60vh] Hero matching program.html */}
      <header className="sticky top-0 h-[60vh] w-full bg-white flex items-center overflow-hidden -z-0">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="absolute right-0 top-0 w-[55vw] h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[130vh] h-[130vh] bg-brand-light rounded-full translate-x-[35%]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10 pt-16">
          <div className="inline-flex items-center gap-2 bg-orange-100/80 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full w-max mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
            </span>
            Program Resmi
          </div>

          <h1 className="text-4xl md:text-[54px] font-black text-black leading-[1.1] tracking-tight mb-4">
            Program Unggulan <span className="text-brand-orange">Al-Qudwah</span>
          </h1>
          <p className="text-black font-normal text-[15px] md:text-base max-w-lg leading-[1.6]">
            Pilihan kurikulum dan aktivitas pembinaan Qur&apos;ani yang terstruktur secara harian,
            mingguan, bulanan, hingga tahunan.
          </p>
        </div>
      </header>

      {/* Main Content wrapping Bento Grid inside Dark Brown Layered Curve */}
      <main className="relative z-10 w-full flex flex-col bg-transparent">
        <section className="bg-brand-dark layered-curve text-white pt-20 pb-28 md:pt-28 md:pb-36 px-6 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center tracking-tight text-white z-10">
            Program Kita
          </h2>

          <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 z-10">
            {PROGRAMS_DATA.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedProgram(program)}
                className={getBentoClass(program.category)}
              >
                <OptimizedImage
                  webpSrc={program.imageWebp}
                  fallbackSrc={program.imageFallback}
                  alt={program.category}
                  wrapperClassName="absolute inset-0 w-full h-full"
                  className="w-full h-full object-cover opacity-[0.66] group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex items-end p-6">
                  <span className="text-2xl font-black text-brand-orange tracking-wide">
                    {program.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail Program ${selectedProgram.category}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="w-full max-w-lg rounded-[2rem] bg-white overflow-hidden shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 overflow-hidden">
              <OptimizedImage
                webpSrc={selectedProgram.imageWebp}
                fallbackSrc={selectedProgram.imageFallback}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Tutup detail program"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <span className="inline-block bg-orange-100/80 text-brand-orange text-[11px] font-extrabold px-3 py-1 rounded-full">
                Program {selectedProgram.category}
              </span>
              <h3 className="text-xl font-black text-black leading-snug">
                {selectedProgram.title}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {selectedProgram.summary}
              </p>
              <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-5 text-xs font-semibold text-gray-600">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                  {selectedProgram.schedule}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                  {selectedProgram.mentorCount} Pembina
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
