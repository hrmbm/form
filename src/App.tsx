import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  QrCode,
} from 'lucide-react';
import {
  APPLY_URL,
  COMPANY_THEMES,
  CompanyId,
  FilterScope,
  JOB_POSTERS,
  JobPosterSpec,
  filterPostersByCompany,
  getExportFilename,
} from './utils/posterData';
import { resolveAssetUrl } from './utils/assetUrl';
import { generateQrDataUrl } from './utils/qr';
import {
  renderPosterToPngDataUrl,
  triggerPngDownload,
} from './utils/exportPoster';
import { ScaledPosterFrame } from './components/RecruitmentPoster';
import { PosterModal } from './components/PosterModal';
import { FptkStudio } from './components/FptkStudio';
import { HrisGuideStudio } from './components/HrisGuideStudio';

type StudioView = 'hris' | 'fptk' | 'posters';

function parseViewFromHash(hash: string): StudioView {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'fptk') return 'fptk';
  if (clean === 'poster' || clean === 'posters') return 'posters';
  if (clean === 'panduan-hris' || clean === 'hris') return 'hris';
  return 'hris';
}

function getHashForView(view: StudioView): string {
  if (view === 'fptk') return '#fptk';
  if (view === 'posters') return '#poster';
  return '#panduan-hris';
}

export default function App() {
  const [activeView, setActiveView] = useState<StudioView>(() =>
    parseViewFromHash(window.location.hash)
  );
  const [fptkCompany, setFptkCompany] = useState<CompanyId>('radin');
  const [fptkPdfTrigger, setFptkPdfTrigger] = useState(0);
  const [hrisPdfTrigger, setHrisPdfTrigger] = useState(0);
  const [filter, setFilter] = useState<FilterScope>('all');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [selectedPoster, setSelectedPoster] = useState<JobPosterSpec | null>(null);
  const [exportingId, setExportingId] = useState<string | null>(null);
  const [isExportingAll, setIsExportingAll] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const posterRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const galleryRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let mounted = true;
    generateQrDataUrl(APPLY_URL)
      .then((url) => {
        if (mounted) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (mounted) {
          setExportError('Gagal membuat QR Code pendaftaran.');
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const visiblePosters = useMemo(
    () => filterPostersByCompany(JOB_POSTERS, filter),
    [filter]
  );

  const handleCopyApplyUrl = async () => {
    try {
      await navigator.clipboard.writeText(APPLY_URL);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleDownloadPoster = async (poster: JobPosterSpec) => {
    const node = posterRefs.current[poster.id];
    if (!node) return;
    setExportError(null);
    setExportingId(poster.id);
    try {
      const pngDataUrl = await renderPosterToPngDataUrl(node);
      triggerPngDownload(pngDataUrl, getExportFilename(poster));
      setDownloadedId(poster.id);
      window.setTimeout(() => {
        setDownloadedId((current) => (current === poster.id ? null : current));
      }, 2400);
    } catch {
      setExportError(`Gagal mengekspor ${poster.positionTitle}. Silakan coba lagi.`);
    } finally {
      setExportingId(null);
    }
  };

  const handleDownloadAll = async () => {
    setExportError(null);
    setIsExportingAll(true);
    try {
      for (const poster of JOB_POSTERS) {
        const node = posterRefs.current[poster.id];
        if (!node) continue;
        const pngDataUrl = await renderPosterToPngDataUrl(node);
        triggerPngDownload(pngDataUrl, getExportFilename(poster));
        await new Promise((resolve) => window.setTimeout(resolve, 180));
      }
    } catch {
      setExportError('Gagal mengunduh seluruh paket PNG.');
    } finally {
      setIsExportingAll(false);
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(parseViewFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const switchView = (nextView: StudioView) => {
    setActiveView(nextView);
    const nextHash = getHashForView(nextView);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  };

  const handleCompanyQuickNav = (companyId: CompanyId) => {
    if (activeView === 'fptk') {
      setFptkCompany(companyId);
    } else if (activeView === 'posters') {
      setFilter(companyId);
      galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (companyId === 'mitra') {
      setFptkCompany('mitra');
      switchView('fptk');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#16181a] flex flex-col">
      {/* Top Navigation Bar — 3-zone contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E4E0D8]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-[#16181a] whitespace-nowrap shrink-0"
          >
            Studio Rekrutmen
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#666b73]"
          >
            <button
              type="button"
              onClick={() => switchView('hris')}
              className={`hover:text-[#007850] transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'hris'
                  ? 'text-[#007850] font-semibold underline underline-offset-4'
                  : ''
              }`}
            >
              Panduan HRIS
            </button>
            <button
              type="button"
              onClick={() => switchView('fptk')}
              className={`hover:text-[#16181a] transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'fptk'
                  ? 'text-[#16181a] font-semibold underline underline-offset-4'
                  : ''
              }`}
            >
              Form FPTK
            </button>
            <button
              type="button"
              onClick={() => switchView('posters')}
              className={`hover:text-[#16181a] transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'posters'
                  ? 'text-[#16181a] font-semibold underline underline-offset-4'
                  : ''
              }`}
            >
              Poster Lowongan
            </button>
            <button
              type="button"
              onClick={() => handleCompanyQuickNav('radin')}
              className="hover:text-[#007850] transition-colors whitespace-nowrap shrink-0"
            >
              ReHolz (Radin)
            </button>
            <button
              type="button"
              onClick={() => handleCompanyQuickNav('mitra')}
              className="hover:text-[#0d5c6b] transition-colors whitespace-nowrap shrink-0"
            >
              Mitra Binamandiri
            </button>
          </nav>

          <div className="shrink-0">
            {activeView === 'hris' ? (
              <button
                type="button"
                onClick={() => setHrisPdfTrigger((n) => n + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#007850] hover:bg-[#004C33] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh PDF Panduan</span>
              </button>
            ) : activeView === 'fptk' ? (
              <button
                type="button"
                onClick={() => setFptkPdfTrigger((n) => n + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#16181a] hover:bg-[#2a2e33] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh PDF Form</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadAll}
                disabled={isExportingAll || !qrDataUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#16181a] hover:bg-[#2a2e33] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {isExportingAll ? 'Menyiapkan...' : 'Unduh Semua (4 PNG)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Mobile Workspace Switcher */}
        <div className="no-print md:hidden px-5 pt-4">
          <div
            role="tablist"
            aria-label="Pilih mode studio"
            className="grid grid-cols-3 gap-1 p-1 bg-[#EAE7DF] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'hris'}
              onClick={() => switchView('hris')}
              className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors truncate ${
                activeView === 'hris'
                  ? 'bg-white text-[#007850] shadow-xs'
                  : 'text-[#666b73]'
              }`}
            >
              Panduan HRIS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'fptk'}
              onClick={() => switchView('fptk')}
              className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors truncate ${
                activeView === 'fptk'
                  ? 'bg-white text-[#16181a] shadow-xs'
                  : 'text-[#666b73]'
              }`}
            >
              Form FPTK
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'posters'}
              onClick={() => switchView('posters')}
              className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors truncate ${
                activeView === 'posters'
                  ? 'bg-white text-[#16181a] shadow-xs'
                  : 'text-[#666b73]'
              }`}
            >
              Poster (4)
            </button>
          </div>
        </div>

        {activeView === 'hris' ? (
          <HrisGuideStudio downloadPdfTrigger={hrisPdfTrigger} />
        ) : activeView === 'fptk' ? (
          <FptkStudio
            activeCompanyExternal={fptkCompany}
            onCompanyChange={setFptkCompany}
            downloadPdfTrigger={fptkPdfTrigger}
          />
        ) : (
          <>
            {/* Studio Overview & Filter Controls */}
            <section className="no-print max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 pb-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E4E0D8]">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0d5c6b]">
                    Materi Rekrutmen Resmi
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#16181a] mt-1.5 text-balance">
                    Empat Poster Lowongan Siap Publikasi
                  </h1>
                  <p className="text-sm sm:text-[15px] text-[#666b73] mt-2 leading-relaxed">
                    Dirancang mengikuti identitas visual ReHolz (PT. Radin Mitra Lestari) dan PT. Mitra Binamandiri Makmur dengan logo asli serta QR Code aktif menuju tautan pendaftaran.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white border border-[#E4E0D8] rounded-lg">
                    <QrCode className="w-4 h-4 text-[#0d5c6b] shrink-0" />
                    <span className="font-mono-code text-xs font-medium text-[#16181a]">
                      {APPLY_URL}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyApplyUrl}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] text-[#16181a] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#007850]" />
                        <span>Link Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#666b73]" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Interactive Filter Tabs */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter perusahaan"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'all'}
                    onClick={() => setFilter('all')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === 'all'
                        ? 'bg-white text-[#16181a] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    Semua ({JOB_POSTERS.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'radin'}
                    onClick={() => setFilter('radin')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === 'radin'
                        ? 'bg-white text-[#007850] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    PT. Radin Mitra Lestari (1)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'mitra'}
                    onClick={() => setFilter('mitra')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === 'mitra'
                        ? 'bg-white text-[#0d5c6b] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    PT. Mitra Binamandiri Makmur (3)
                  </button>
                </div>

                <div className="text-xs text-[#666b73]">
                  Format ekspor:{' '}
                  <span className="font-mono-code text-[#16181a]">
                    1080 × 1350 px
                  </span>{' '}
                  · Rasio 4:5
                </div>
              </div>

              {exportError && (
                <div
                  role="alert"
                  className="mt-4 px-4 py-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                >
                  {exportError}
                </div>
              )}
            </section>

            {/* Poster Gallery Grid */}
            <section
              ref={galleryRef}
              aria-label="Daftar poster lowongan kerja"
              className="no-print max-w-[1200px] mx-auto px-5 sm:px-8 pb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {visiblePosters.map((poster) => {
                  const theme = COMPANY_THEMES[poster.companyId];
                  const isExportingThis = exportingId === poster.id;
                  const isDownloadedThis = downloadedId === poster.id;

                  return (
                    <article
                      key={poster.id}
                      data-testid={`poster-card-${poster.id}`}
                      className="flex flex-col bg-white border border-[#E4E0D8] rounded-xl p-5 sm:p-6"
                    >
                      {/* Clean Unboxed Card Metadata */}
                      <div className="flex items-baseline justify-between gap-4 mb-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#666b73]">
                            <span className="font-semibold text-[#16181a]">
                              {theme.legalName}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{poster.placement}</span>
                          </div>
                          <h2 className="font-display text-lg font-bold text-[#16181a] mt-0.5">
                            {poster.positionTitle}
                          </h2>
                        </div>
                      </div>

                      {/* Scaled Poster Frame */}
                      <div className="w-full py-2 flex justify-center bg-[#F7F6F2] rounded-lg border border-[#ECE9E1] px-3 sm:px-5">
                        <ScaledPosterFrame
                          poster={poster}
                          qrDataUrl={qrDataUrl}
                          exportRef={{
                            get current() {
                              return posterRefs.current[poster.id] ?? null;
                            },
                            set current(node: HTMLDivElement | null) {
                              posterRefs.current[poster.id] = node;
                            },
                          }}
                          maxWidth={460}
                        />
                      </div>

                      {/* Card Actions */}
                      <div className="mt-4 pt-4 border-t border-[#E4E0D8] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedPoster(poster)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-[#F4F3EF] hover:bg-[#EAE7DF] border border-[#E4E0D8] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-[#666b73]" />
                          <span>Pratinjau Penuh</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadPoster(poster)}
                          disabled={isExportingThis || !qrDataUrl}
                          style={{ backgroundColor: theme.accent }}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60 transition-opacity whitespace-nowrap shrink-0"
                        >
                          {isDownloadedThis ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>PNG Tersimpan</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>
                                {isExportingThis
                                  ? 'Menyiapkan PNG...'
                                  : `Unduh PNG — ${poster.positionTitle}`}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Reference & QR Verification Footer Section */}
            <section className="no-print bg-white border-t border-[#E4E0D8] py-10">
              <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-5 rounded-lg bg-[#F4FAF6] border border-[#DCE7DE]">
                      <div className="h-9 flex items-center">
                        <img
                          src={resolveAssetUrl(COMPANY_THEMES.radin.logoPath)}
                          alt={COMPANY_THEMES.radin.logoAlt}
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#1E2B23] mt-3">
                        {COMPANY_THEMES.radin.legalName}
                      </h3>
                      <p className="text-xs text-[#5E6E63] mt-1 leading-relaxed">
                        Menggunakan identitas visual ReHolz (hijau hutan #007850, aksen kayu #B77932) dan aset logo asli tanpa modifikasi.
                      </p>
                      <a
                        href={COMPANY_THEMES.radin.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#007850] hover:underline mt-3"
                      >
                        <span>Referensi hrmbm.github.io/Radin</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="p-5 rounded-lg bg-[#F4F3EF] border border-[#E4E0D8]">
                      <div className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#094552]">
                        <img
                          src={resolveAssetUrl(COMPANY_THEMES.mitra.logoPath)}
                          alt={COMPANY_THEMES.mitra.logoAlt}
                          className="h-5 w-auto object-contain"
                        />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#16181a] mt-3">
                        {COMPANY_THEMES.mitra.legalName}
                      </h3>
                      <p className="text-xs text-[#666b73] mt-1 leading-relaxed">
                        Menggunakan palet korporat Mitra (teal arsitektural #0d5c6b, aksen hangat #c2591b) serta logo asli putih di atas header gelap.
                      </p>
                      <a
                        href={COMPANY_THEMES.mitra.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0d5c6b] hover:underline mt-3"
                      >
                        <span>Referensi hrmbm.github.io/testing</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-5 rounded-lg bg-[#FAF9F6] border border-[#E4E0D8] flex items-center gap-4">
                    <div className="w-24 h-24 p-1.5 bg-white border border-[#E4E0D8] rounded-md shrink-0 flex items-center justify-center">
                      {qrDataUrl && (
                        <img
                          src={qrDataUrl}
                          alt={`QR Code langsung ${APPLY_URL}`}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#666b73]">
                        QR Code Pendaftaran Tunggal
                      </div>
                      <div className="font-mono-code text-sm font-semibold text-[#16181a] mt-1 break-all">
                        {APPLY_URL}
                      </div>
                      <p className="text-xs text-[#666b73] mt-1.5 leading-relaxed">
                        Keempat poster menggunakan QR Code standar yang sama agar langsung terbaca kamera ponsel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="no-print bg-white border-t border-[#E4E0D8] py-4">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#666b73]">
          <span>
            PT. Radin Mitra Lestari &amp; PT. Mitra Binamandiri Makmur
          </span>
          <span className="font-mono-code">
            Panduan HRIS ReHolz · FRM-HRD-FPTK-001 · {APPLY_URL}
          </span>
        </div>
      </footer>

      <PosterModal
        poster={selectedPoster}
        qrDataUrl={qrDataUrl}
        isExporting={
          selectedPoster !== null && exportingId === selectedPoster.id
        }
        copiedUrl={copiedUrl}
        onClose={() => setSelectedPoster(null)}
        onDownload={handleDownloadPoster}
        onCopyUrl={handleCopyApplyUrl}
      />
    </div>
  );
}
