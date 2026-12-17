import React, { useState } from 'react';
import { CheckCircle2, Info, Search, ShieldCheck, XCircle } from 'lucide-react';
import { verifyCertificateCode, type CertificateVerificationResult } from '../utils/catalog';

export const VerifyPage: React.FC = () => {
  const [codeInput, setCodeInput] = useState('');
  const [result, setResult] = useState<CertificateVerificationResult | null>(null);
  const [emptyWarning, setEmptyWarning] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = codeInput.trim();
    if (!trimmed) {
      setEmptyWarning(true);
      setResult(null);
      return;
    }
    setEmptyWarning(false);
    setResult(verifyCertificateCode(trimmed));
  };

  return (
    <main className="relative min-h-[86vh] w-full bg-white flex items-center justify-center px-6 pt-32 pb-24 overflow-hidden">
      {/* Soft Orange Radial Glow Blobs matching mockup */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[8%] left-[10%] w-[420px] h-[420px] bg-brand-orange/35 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute bottom-[6%] left-[18%] w-[360px] h-[360px] bg-brand-tan/40 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-[28%] right-[14%] w-[480px] h-[480px] bg-brand-orange/30 rounded-full filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl md:text-[52px] font-black text-black tracking-tight leading-tight mb-9">
          Verifikasi Keaslian
        </h1>

        <form onSubmit={handleSubmit} className="w-full mb-7" role="search" aria-label="Verifikasi kode sertifikat atau penghargaan Al-Qudwah">
          <div className="relative flex items-center w-full rounded-full bg-white border-2 border-[#f3a953] ring-4 ring-[#f3a953]/15 shadow-[0_12px_35px_-12px_rgba(243,169,83,0.35)] p-1.5 pl-6 transition-shadow focus-within:ring-[#f3a953]/30">
            <label htmlFor="certificate-code-input" className="sr-only">
              Kode Sertifikat atau Penghargaan
            </label>
            <input
              id="certificate-code-input"
              type="text"
              value={codeInput}
              onChange={(e) => {
                setCodeInput(e.target.value);
                if (emptyWarning) setEmptyWarning(false);
              }}
              placeholder="Kode Sertifikat / Penghargaan"
              maxLength={64}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-w-0 bg-transparent text-sm sm:text-base font-medium text-black placeholder:text-gray-400 focus:outline-none pr-3"
            />
            <button
              type="submit"
              aria-label="Periksa kode sertifikat"
              className="w-10 h-10 rounded-full bg-[#f3a953] text-[#1c1917] hover:bg-orange-400 transition-colors flex items-center justify-center shrink-0 shadow-xs"
            >
              <Search className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </button>
          </div>
        </form>

        <p className="text-sm sm:text-base font-normal text-black/85 max-w-lg leading-relaxed">
          Halaman ini bertujuan untuk memverifikasi keaslian sertifikat maupun penghargaan resmi
          yang dikeluarkan atas nama Al-Qudwah melalui kode yang tertera pada dokumen.
        </p>

        {emptyWarning && (
          <div
            role="status"
            className="mt-7 w-full max-w-lg rounded-2xl bg-orange-50/90 border border-[#f3a953]/50 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#59433d] flex items-center justify-center gap-2.5 shadow-xs"
          >
            <Info className="w-4 h-4 text-[#f3a953] shrink-0" aria-hidden="true" />
            <span>Silakan masukkan kode sertifikat atau penghargaan terlebih dahulu.</span>
          </div>
        )}

        {result && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 w-full max-w-lg rounded-3xl bg-white/95 backdrop-blur-md border border-gray-100 p-6 text-left shadow-[0_16px_40px_-15px_rgba(0,0,0,0.08)]"
          >
            {result.status === 'verified' ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Dokumen Terverifikasi Resmi</span>
                </div>
                <div className="space-y-1 text-sm text-black">
                  <p className="font-black text-base">{result.record.recipientName}</p>
                  <p className="text-gray-700 font-medium">{result.record.title}</p>
                  <p className="text-xs text-gray-500">
                    Kode: <span className="font-bold text-black">{result.record.code}</span> ·
                    Terbit: {result.record.issuedAt}
                  </p>
                </div>
              </div>
            ) : result.status === 'pending_registry' ? (
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Arsip Kode Sedang Disiapkan</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Kode <strong className="text-black">{result.normalizedCode}</strong> belum dapat
                  dicocokkan secara otomatis karena daftar kode sertifikat &amp; penghargaan resmi
                  Al-Qudwah sedang dalam tahap pengisian oleh pengurus.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-extrabold">
                  <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kode Tidak Ditemukan</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Kode <strong className="text-black">{result.normalizedCode}</strong> tidak
                  tercatat dalam arsip resmi Al-Qudwah. Periksa kembali penulisan kode yang tertera
                  pada sertifikat atau penghargaan.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
};
