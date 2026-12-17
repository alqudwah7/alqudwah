import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ShieldCheck, Users, X } from 'lucide-react';
import {
  MEMBER_YEARS,
  getMemberProfileDetails,
  getMembersForYearAndRole,
  type MemberProfile,
} from '../utils/catalog';
import { withBase } from '../utils/paths';

export const MembersPage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const [selectedRole, setSelectedRole] = useState<'anggota' | 'pengurus'>('anggota');
  const [showExplanationModal, setShowExplanationModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<MemberProfile | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMember(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember]);

  const yearContainerRef = useRef<HTMLDivElement>(null);
  const yearWheelItems = [...MEMBER_YEARS, ...MEMBER_YEARS, ...MEMBER_YEARS];
  const members = getMembersForYearAndRole(selectedYear, selectedRole);

  // Center initial 2026 in the middle repetition of the wheel picker
  useEffect(() => {
    const container = yearContainerRef.current;
    if (!container) return;
    const defaultIndex = MEMBER_YEARS.length + MEMBER_YEARS.indexOf('2026');
    const targetBtn = container.children[defaultIndex] as HTMLElement | undefined;
    if (targetBtn) {
      const left =
        targetBtn.offsetLeft - container.clientWidth / 2 + targetBtn.clientWidth / 2;
      container.scrollLeft = left;
    }
  }, []);

  const selectYearFromWheel = (year: string, btnEl: HTMLButtonElement | null) => {
    setSelectedYear(year);
    const container = yearContainerRef.current;
    if (container && btnEl) {
      const left = btnEl.offsetLeft - container.clientWidth / 2 + btnEl.clientWidth / 2;
      container.scrollTo({ left, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative">
      {/* Exact Sticky h-screen Hero matching members.html */}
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
              Al-Qudwah
              <br />
              <span className="text-brand-orange">Members</span>
              <br />
              Telah rilis!
            </h1>

            <p className="text-black font-normal text-[15px] md:text-base max-w-sm leading-[1.6]">
              Setiap orang ada zamannya
              <br />
              Setiap zaman ada orangnya
              <br />
              Mengabadikan momen-momen
              <br />
              Karna.
            </p>

            <div className="flex flex-wrap gap-4 mt-3">
              <button
                type="button"
                onClick={() => setShowExplanationModal(true)}
                className="bg-brand-orange text-white px-7 py-3 rounded-full text-sm font-bold hover:bg-orange-500 hover:-translate-y-0.5 transition-all shadow-[0_5px_15px_rgba(243,169,83,0.3)]"
              >
                Penjelasan Lebih Detail
              </button>
            </div>
          </div>

          <div className="justify-center items-center relative z-10 hidden md:flex">
            <img
              src={withBase('/optimized/logo.webp')}
              alt="Logo AL-QUDWAH"
              width={350}
              height={350}
              loading="lazy"
              className="w-[350px] h-auto object-contain"
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full flex flex-col bg-transparent">
        {/* Brown Layered Curve Section with Wheel Picker & Role Switch */}
        <section className="bg-brand-dark layered-curve text-white pt-24 pb-16 md:pt-32 md:pb-20 px-6 flex flex-col items-center justify-center text-center">
          {/* Infinite Wheel Year Picker */}
          <div className="w-full max-w-xl relative flex items-center justify-center mb-8">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />
            <div
              ref={yearContainerRef}
              aria-label="Pemilih tahun kepengurusan"
              className="year-scroll-container flex items-center gap-8 py-2 px-[50%] w-full"
            >
              {yearWheelItems.map((year, idx) => {
                const isActive = year === selectedYear;
                return (
                  <button
                    key={`${year}-${idx}`}
                    type="button"
                    onClick={(e) => selectYearFromWheel(year, e.currentTarget)}
                    className={`year-item text-lg md:text-xl font-bold transition-all duration-300 py-1 px-3 rounded-lg focus:outline-none ${
                      isActive
                        ? 'text-brand-orange scale-125 font-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Role Switch Pill (Anggota / Pengurus) */}
          <div className="role-switch-container w-72 h-12 rounded-full p-1 flex items-center justify-between relative shadow-inner">
            <div
              className="role-indicator left-1"
              style={{
                transform: selectedRole === 'pengurus' ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
            <button
              type="button"
              onClick={() => setSelectedRole('anggota')}
              className={`relative z-10 w-1/2 h-full text-xs md:text-sm font-extrabold tracking-wide transition-colors duration-300 focus:outline-none ${
                selectedRole === 'anggota' ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              Anggota
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('pengurus')}
              className={`relative z-10 w-1/2 h-full text-xs md:text-sm font-extrabold tracking-wide transition-colors duration-300 focus:outline-none ${
                selectedRole === 'pengurus' ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              Pengurus
            </button>
          </div>
        </section>

        {/* White 4-Card Member Directory Grid matching members.html */}
        <section className="bg-white py-20 px-6 min-h-[600px] flex items-center justify-center">
          <div className="max-w-6xl mx-auto w-full">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-black tracking-tight mb-2">
                Daftar {selectedRole === 'anggota' ? 'Anggota' : 'Pengurus'} ({selectedYear})
              </h2>
              <p className="text-gray-500 text-sm font-medium">
                Profil &amp; data kepengurusan resmi Al-Qudwah pada tahun {selectedYear}.
              </p>
            </div>

            {selectedYear === '2026' && selectedRole === 'pengurus' ? (
              <div className="space-y-14">
                {Array.from(
                  members.reduce((acc, person) => {
                    const list = acc.get(person.division) ?? [];
                    list.push(person);
                    acc.set(person.division, list);
                    return acc;
                  }, new Map<string, typeof members>())
                ).map(([divisionTitle, groupMembers]) => (
                  <div key={divisionTitle}>
                    <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10">
                      <span
                        aria-hidden="true"
                        className="h-0 flex-1 max-w-[220px] border-t-[4px] border-dashed border-[#f3a953]"
                      />
                      <h3 className="text-xl sm:text-2xl md:text-[28px] font-black text-[#f3a953] text-center tracking-tight shrink-0">
                        {divisionTitle}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="h-0 flex-1 max-w-[220px] border-t-[4px] border-dashed border-[#f3a953]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      {groupMembers.map((person) => (
                        <button
                          key={person.id}
                          type="button"
                          onClick={() => setSelectedMember(person)}
                          aria-label={`Lihat profil ${person.name}, ${person.role}`}
                          className="w-full bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-2 hover:border-[#f3a953]/60 focus:outline-none focus:ring-2 focus:ring-[#f3a953] focus:ring-offset-2 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
                        >
                          <div
                            className="w-32 h-32 rounded-full overflow-hidden mb-5 border-4 border-orange-100 group-hover:border-brand-orange transition-colors duration-300 shadow-sm flex items-center justify-center text-3xl font-black text-white"
                            style={{ backgroundColor: person.accentHex }}
                            aria-hidden="true"
                          >
                            {person.initials}
                          </div>
                          <h4 className="font-extrabold text-black text-lg mb-1">
                            {person.name}
                          </h4>
                          <span className="inline-block bg-orange-100/80 text-brand-orange text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                            {person.role}
                          </span>
                          <p className="text-gray-500 text-xs font-medium leading-relaxed">
                            {person.division}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {members.map((person) => (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setSelectedMember(person)}
                    aria-label={`Lihat profil ${person.name}, ${person.role}`}
                    className="w-full bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-2 hover:border-[#f3a953]/60 focus:outline-none focus:ring-2 focus:ring-[#f3a953] focus:ring-offset-2 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
                  >
                    <div
                      className="w-32 h-32 rounded-full overflow-hidden mb-5 border-4 border-orange-100 group-hover:border-brand-orange transition-colors duration-300 shadow-sm flex items-center justify-center text-3xl font-black text-white"
                      style={{ backgroundColor: person.accentHex }}
                      aria-hidden="true"
                    >
                      {person.initials}
                    </div>
                    <h3 className="font-extrabold text-black text-lg mb-1">
                      {person.name}
                    </h3>
                    <span className="inline-block bg-orange-100/80 text-brand-orange text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                      {person.role}
                    </span>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed">
                      {person.division}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {showExplanationModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Penjelasan Al-Qudwah Members"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowExplanationModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-[2rem] bg-white p-8 border border-gray-100 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-black text-black">
                Tentang Direktori Al-Qudwah Members
              </h3>
              <button
                type="button"
                onClick={() => setShowExplanationModal(false)}
                aria-label="Tutup penjelasan"
                className="p-2 rounded-full hover:bg-gray-100 text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Setiap generasi pengurus dan anggota AL-QUDWAH tercatat sebagai rekam jejak khidmat
              organisasi. Demi perlindungan privasi dan keamanan data publik, portal hanya
              menampilkan nama, jabatan resmi, dan bidang amanah tanpa nomor kontak atau alamat
              pribadi.
            </p>
            <button
              type="button"
              onClick={() => setShowExplanationModal(false)}
              className="bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
      {selectedMember && (() => {
        const profile = getMemberProfileDetails(selectedMember);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Profil ${selectedMember.name}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedMember(null)}
          >
            <div
              className="w-full max-w-md rounded-[2rem] bg-white p-7 sm:p-8 border border-gray-100 shadow-2xl space-y-5 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Tutup profil"
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-black"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center pt-2">
                <div
                  className="w-24 h-24 rounded-full border-4 border-orange-100 shadow-sm flex items-center justify-center text-2xl font-black text-white mb-4"
                  style={{ backgroundColor: selectedMember.accentHex }}
                  aria-hidden="true"
                >
                  {selectedMember.initials}
                </div>
                <span className="inline-block bg-[#fbeed9] text-[#b45309] text-[11px] font-extrabold px-3 py-1 rounded-full mb-2">
                  {profile.categoryLabel} · {profile.periodLabel}
                </span>
                <h3 className="text-xl font-black text-black leading-snug">
                  {selectedMember.name}
                </h3>
                <p className="text-sm font-bold text-brand-orange mt-1">
                  {selectedMember.role}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="rounded-2xl bg-[#fcfaf7] border border-stone-200/80 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 mb-1">
                    <Users className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                    <span>Divisi / Amanah</span>
                  </div>
                  <p className="text-xs font-extrabold text-black leading-snug">
                    {profile.focusArea}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#fcfaf7] border border-stone-200/80 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                    <span>Masa Bakti</span>
                  </div>
                  <p className="text-xs font-extrabold text-black leading-snug">
                    {profile.periodLabel}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#59433d] text-white p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#f3a953]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bidang Khidmat Al-Qudwah</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="w-full bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
