import React, { useEffect } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { COMPANY_THEMES, JobPosterSpec } from '../utils/posterData';
import { ScaledPosterFrame } from './RecruitmentPoster';

interface PosterModalProps {
  poster: JobPosterSpec | null;
  qrDataUrl: string;
  isExporting: boolean;
  copiedUrl: boolean;
  onClose: () => void;
  onDownload: (poster: JobPosterSpec) => void;
  onCopyUrl: () => void;
}

export const PosterModal: React.FC<PosterModalProps> = ({
  poster,
  qrDataUrl,
  isExporting,
  copiedUrl,
  onClose,
  onDownload,
  onCopyUrl,
}) => {
  useEffect(() => {
    if (!poster) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [poster, onClose]);

  if (!poster) return null;

  const theme = COMPANY_THEMES[poster.companyId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F7F4] border border-[#E4E0D8] rounded-xl shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-white border-b border-[#E4E0D8]">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#666b73]">
              {theme.legalName} · {poster.placement}
            </div>
            <h3
              id="poster-modal-title"
              className="font-display text-lg font-bold text-[#16181a] truncate"
            >
              {poster.positionTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau poster"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E0D8] text-[#35393e] hover:bg-[#F4F3EF] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Full Poster Preview + Verification Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 items-start">
          <div className="lg:col-span-7 flex justify-center">
            <ScaledPosterFrame
              poster={poster}
              qrDataUrl={qrDataUrl}
              maxWidth={460}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 bg-white border border-[#E4E0D8] rounded-lg p-5">
            <div>
              <h4 className="font-display text-base font-bold text-[#16181a]">
                Spesifikasi Poster
              </h4>
              <p className="text-sm text-[#666b73] mt-1 leading-relaxed">
                Siap diunduh dalam format PNG beresolusi tinggi (1080 × 1350 px, rasio 4:5) untuk media sosial maupun cetak.
              </p>
            </div>

            <dl className="divide-y divide-[#E4E0D8] border-y border-[#E4E0D8] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#666b73]">Perusahaan</dt>
                <dd className="font-medium text-[#16181a] text-right">
                  {theme.legalName}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#666b73]">Logo Asli</dt>
                <dd className="font-medium text-[#16181a] text-right">
                  {theme.brandLabel} (Original Asset)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#666b73]">Resolusi Ekspor</dt>
                <dd className="font-mono-code font-medium text-[#16181a]">
                  1080 × 1350 px
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4 items-center">
                <dt className="text-[#666b73]">Tautan QR</dt>
                <dd className="font-mono-code font-medium text-[#0d5c6b]">
                  {poster.applyUrl}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onDownload(poster)}
                disabled={isExporting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#0d5c6b] hover:bg-[#094552] disabled:opacity-60 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>
                  {isExporting ? 'Menyiapkan PNG...' : 'Unduh Poster PNG'}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onCopyUrl}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-[#F4F3EF] hover:bg-[#EAE7DF] border border-[#E4E0D8] transition-colors"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#007850]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Link</span>
                    </>
                  )}
                </button>

                <a
                  href={poster.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-[#F4F3EF] hover:bg-[#EAE7DF] border border-[#E4E0D8] transition-colors"
                >
                  <span>Buka Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
