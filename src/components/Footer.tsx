import React from 'react';
import { Mail } from 'lucide-react';
import type { AppRoute } from './Navbar';
import { withBase } from '../utils/paths';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#171717] text-[#9ca3af] py-16 px-6 relative z-10 overflow-hidden">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 relative z-10">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden p-0.5">
              <img
                src={withBase('/optimized/logo-sm.webp')}
                alt="Logo AL-QUDWAH"
                width={36}
                height={36}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-extrabold text-white text-[19px] tracking-wide">
              AL-QUDWAH
            </span>
          </div>
          <p className="text-[11px] leading-loose text-[#9ca3af] pr-10">
            Ahlul Qurra&apos; Darullughah wadda&apos;wah. Lembaga pencetak generasi Qur&apos;ani yang berwawasan luas dan berakhlak mulia.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-white font-bold text-[13px] mb-1">Navigasi</h4>
          <ul className="flex flex-col gap-3 text-[11px] font-medium">
            <li>
              <a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#f3a953] transition-colors">
                Beranda
              </a>
            </li>
            <li>
              <a
                href="/tentang"
                onClick={(e) => go(e, '/tentang')}
                className="hover:text-[#f3a953] transition-colors"
              >
                Profil Lembaga
              </a>
            </li>
            <li>
              <a
                href="/program"
                onClick={(e) => go(e, '/program')}
                className="hover:text-[#f3a953] transition-colors"
              >
                Program Pendidikan
              </a>
            </li>
            <li>
              <a
                href="/anggota"
                onClick={(e) => go(e, '/anggota')}
                className="hover:text-[#f3a953] transition-colors"
              >
                Galeri &amp; Anggota
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="text-white font-bold text-[13px] mb-1">Hubungi Kami</h4>
          <div className="flex flex-col gap-4 text-[11px] font-medium leading-relaxed">
            <p className="flex items-start gap-3">
              <span className="mt-1 w-2 h-2 rotate-45 bg-red-500 shrink-0" aria-hidden="true" />
              <span>
                Lokasi / Jl. Raya Raci No. 51, RT. 04 / RW. 03 Panumbuan, Raci 67153 Bangil - Pasuruan - Jawa Timur - Indonesia
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-3.5 h-3.5 text-[#9ca3af] shrink-0" aria-hidden="true" />
              <span>alqudwah7@gmail.com</span>
            </p>
          </div>
          <a
            href="/tentang"
            onClick={(e) => go(e, '/tentang')}
            className="mt-4 bg-[#f3a953] text-white py-2.5 px-6 rounded-full text-[11px] font-bold hover:bg-orange-500 transition-colors w-max shadow-md"
          >
            Hubungi via WhatsApp / Sekretariat
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 text-center text-[10px] text-[#6b7280] font-medium relative z-10">
        &copy; 2028 Al-Qudwah. All rights reserved.
      </div>
    </footer>
  );
};
