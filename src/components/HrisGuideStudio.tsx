import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { COMPANY_THEMES } from '../utils/posterData';
import {
  AttendanceCategory,
  HRIS_AREA_COLUMNS,
  HRIS_AREA_DEFINITIONS,
  HRIS_ATTENDANCE_CATEGORY_LABELS,
  HRIS_ATTENDANCE_CODES,
  HRIS_BOARD_CATEGORY,
  HRIS_DEPARTMENTS,
  HRIS_PLATFORM_LABEL,
  HRIS_TIME_OFF_NOTE,
  HrisDepartmentId,
  filterHrisAttendanceCodes,
  filterHrisDepartments,
  getHrisGuidePdfFilename,
  getHrisGuidePngFilename,
} from '../utils/hrisGuideData';
import {
  exportElementToA4Pdf,
  renderElementToPngDataUrl,
  triggerPngDownload,
} from '../utils/exportPoster';
import { exportHrisGuideToXlsx } from '../utils/exportHrisXlsx';
import { A4_HEIGHT, A4_WIDTH } from './FptkDocument';
import { HrisGuideDocument, ScaledHrisA4Frame } from './HrisGuideDocument';

interface HrisGuideStudioProps {
  downloadPdfTrigger?: number;
}

export const HrisGuideStudio: React.FC<HrisGuideStudioProps> = ({
  downloadPdfTrigger = 0,
}) => {
  const theme = COMPANY_THEMES.radin;
  const a4ExportRef = useRef<HTMLDivElement | null>(null);

  const [lookupQuery, setLookupQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<
    'all' | HrisDepartmentId
  >('all');
  const [attendanceCategory, setAttendanceCategory] =
    useState<AttendanceCategory>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [pngSaved, setPngSaved] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);
  const [isExportingXlsx, setIsExportingXlsx] = useState(false);
  const [xlsxSaved, setXlsxSaved] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const filteredDepartments = useMemo(
    () =>
      filterHrisDepartments(HRIS_DEPARTMENTS, departmentFilter, lookupQuery),
    [departmentFilter, lookupQuery]
  );

  const filteredCodes = useMemo(
    () =>
      filterHrisAttendanceCodes(
        HRIS_ATTENDANCE_CODES,
        attendanceCategory,
        lookupQuery
      ),
    [attendanceCategory, lookupQuery]
  );

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => {
        setCopiedCode((current) => (current === code ? null : current));
      }, 1600);
    } catch {
      setCopiedCode(null);
    }
  };

  const handleDownloadPng = async () => {
    const node = a4ExportRef.current;
    if (!node) return;
    setExportError(null);
    setIsExportingPng(true);
    try {
      const dataUrl = await renderElementToPngDataUrl(
        node,
        A4_WIDTH,
        A4_HEIGHT,
        2
      );
      triggerPngDownload(dataUrl, getHrisGuidePngFilename());
      setPngSaved(true);
      window.setTimeout(() => setPngSaved(false), 2400);
    } catch {
      setExportError('Gagal mengekspor Panduan HRIS ke PNG. Silakan coba lagi.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleDownloadPdf = async () => {
    const node = a4ExportRef.current;
    if (!node) return;
    setExportError(null);
    setIsExportingPdf(true);
    try {
      await exportElementToA4Pdf(
        node,
        A4_WIDTH,
        A4_HEIGHT,
        getHrisGuidePdfFilename()
      );
      setPdfSaved(true);
      window.setTimeout(() => setPdfSaved(false), 2400);
    } catch {
      setExportError('Gagal mengunduh Panduan HRIS ke PDF. Silakan coba lagi.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadXlsx = async () => {
    setExportError(null);
    setIsExportingXlsx(true);
    try {
      await exportHrisGuideToXlsx();
      setXlsxSaved(true);
      window.setTimeout(() => setXlsxSaved(false), 2400);
    } catch {
      setExportError('Gagal mengunduh Panduan HRIS ke XLSX. Silakan coba lagi.');
    } finally {
      setIsExportingXlsx(false);
    }
  };

  useEffect(() => {
    if (downloadPdfTrigger > 0) {
      void handleDownloadPdf();
    }
  }, [downloadPdfTrigger]);

  const handleResetFilters = () => {
    setLookupQuery('');
    setDepartmentFilter('all');
    setAttendanceCategory('all');
  };

  return (
    <>
      <section className="no-print max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 pb-12">
        {/* Studio Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E4E0D8]">
          <div className="max-w-2xl">
            <p
              style={{ color: theme.accent }}
              className="text-xs font-semibold uppercase tracking-[0.12em]"
            >
              {HRIS_BOARD_CATEGORY} · {theme.legalName} · {HRIS_PLATFORM_LABEL}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#16181a] mt-1.5 text-balance">
              Papan Pengumuman Panduan HRIS ReHolz
            </h1>
            <p className="text-sm sm:text-[15px] text-[#666b73] mt-2 leading-relaxed">
              Informasi resmi Checklist Kode Area Clock-In, Definisi Wilayah Kerja, dan Kode Attendance Admin untuk seluruh karyawan {theme.legalName}. Tersedia pencarian cepat interaktif serta ekspor siap tempel A4 dalam format PDF, XLSX, dan PNG.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 text-[#666b73]" />
              <span>Cetak</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isExportingPng || isExportingPdf || isExportingXlsx}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#666b73]" />
              <span>
                {isExportingPng
                  ? 'Menyiapkan PNG...'
                  : pngSaved
                  ? 'PNG Tersimpan'
                  : 'Unduh PNG (A4)'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadXlsx}
              disabled={isExportingXlsx || isExportingPdf || isExportingPng}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#007850]" />
              <span>
                {isExportingXlsx
                  ? 'Menyiapkan XLSX...'
                  : xlsxSaved
                  ? 'XLSX Tersimpan'
                  : 'Unduh XLSX (A4)'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf || isExportingPng || isExportingXlsx}
              style={{ backgroundColor: theme.accent }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60 transition-opacity whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {isExportingPdf
                  ? 'Menyiapkan PDF...'
                  : pdfSaved
                  ? 'PDF Tersimpan'
                  : 'Unduh PDF (A4)'}
              </span>
            </button>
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

        {/* Two-Column Split: Interactive HRIS Lookup + Live Printable A4 Sheet */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive HRIS Reference Lookup */}
          <div className="lg:col-span-5 bg-white border border-[#E4E0D8] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E0D8]">
              <div>
                <h2 className="font-display text-base font-bold text-[#16181a]">
                  Cek Cepat Area &amp; Kode HRIS
                </h2>
                <p className="text-xs text-[#666b73] mt-0.5">
                  Filter jabatan atau salin kode attendance admin
                </p>
              </div>
              {(lookupQuery ||
                departmentFilter !== 'all' ||
                attendanceCategory !== 'all') && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-semibold text-[#007850] hover:underline whitespace-nowrap shrink-0"
                >
                  Reset Filter
                </button>
              )}
            </div>

            {/* Search Input */}
            <div>
              <label htmlFor="hris-lookup-search" className="sr-only">
                Cari jabatan, area, atau kode attendance
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#666b73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="hris-lookup-search"
                  type="text"
                  value={lookupQuery}
                  onChange={(e) => setLookupQuery(e.target.value)}
                  placeholder="Cari jabatan, DL1, SDL1, SDR-DL, atau area..."
                  className="w-full pl-9 pr-9 py-2 text-sm bg-[#FAF9F6] border border-[#D6D3CD] rounded-lg text-[#16181a] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#007850] focus:bg-white"
                />
                {lookupQuery && (
                  <button
                    type="button"
                    aria-label="Hapus pencarian"
                    onClick={() => setLookupQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#666b73] hover:text-[#16181a]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Department Role Matrix Quick Check */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                  Hak Area Clock-In Jabatan
                </h3>
                <div
                  role="tablist"
                  aria-label="Filter bagian jabatan"
                  className="inline-flex items-center gap-1 p-0.5 bg-[#EAE7DF] rounded-md"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={departmentFilter === 'all'}
                    onClick={() => setDepartmentFilter('all')}
                    className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                      departmentFilter === 'all'
                        ? 'bg-white text-[#16181a] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    Semua
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={departmentFilter === 'mo'}
                    onClick={() => setDepartmentFilter('mo')}
                    className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                      departmentFilter === 'mo'
                        ? 'bg-white text-[#007850] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    M&amp;O
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={departmentFilter === 'ci'}
                    onClick={() => setDepartmentFilter('ci')}
                    className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                      departmentFilter === 'ci'
                        ? 'bg-white text-[#007850] shadow-xs'
                        : 'text-[#666b73] hover:text-[#16181a]'
                    }`}
                  >
                    C&amp;I
                  </button>
                </div>
              </div>

              {filteredDepartments.length > 0 ? (
                <div className="space-y-3">
                  {filteredDepartments.map((dept) => (
                    <div
                      key={dept.id}
                      className="border border-[#E4E0D8] rounded-lg overflow-hidden"
                    >
                      <div className="px-3 py-1.5 bg-[#F4FAF6] border-b border-[#E4E0D8] text-xs font-bold text-[#004C33]">
                        {dept.name}
                      </div>
                      <div className="divide-y divide-[#E4E0D8]">
                        {dept.roles.map((role) => (
                          <div key={role.id} className="px-3 py-2.5 bg-white">
                            <div className="text-xs font-semibold text-[#16181a]">
                              {role.title}
                            </div>
                            {role.subtitle && (
                              <div className="text-xs font-normal text-[#16181a] mt-0.5 leading-snug">
                                {role.subtitle}
                              </div>
                            )}
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mt-2">
                              {HRIS_AREA_COLUMNS.map((col) => {
                                const allowed = role.areas[col.key];
                                const shortLabel =
                                  col.key === 'areaSekitar'
                                    ? 'Sekitar'
                                    : col.key === 'areaLain'
                                    ? 'Lain'
                                    : col.label.replace('Area ', 'A.');
                                return (
                                  <div
                                    key={col.key}
                                    className={`px-1 py-1 rounded text-center border ${
                                      allowed
                                        ? 'bg-[#E6F2E9] border-[#B7DBC3] text-[#004C33]'
                                        : 'bg-[#FAF9F6] border-[#E4E0D8] text-[#7B8189]'
                                    }`}
                                  >
                                    <div className="text-[10px] font-semibold leading-tight whitespace-nowrap">
                                      {shortLabel}
                                    </div>
                                    <div className="font-mono-code text-[11px] font-bold mt-0.5">
                                      {allowed ? '✓' : 'X'}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center border border-[#E4E0D8] rounded-lg bg-[#FAF9F6]">
                  <p className="text-xs text-[#666b73]">
                    Tidak ada jabatan yang cocok dengan kata kunci tersebut.
                  </p>
                </div>
              )}
            </div>

            {/* Ringkasan Definisi Area */}
            <div className="pt-4 border-t border-[#E4E0D8] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                Ringkasan Definisi Area
              </h3>
              <dl className="border border-[#E4E0D8] rounded-lg divide-y divide-[#E4E0D8] text-xs">
                {HRIS_AREA_DEFINITIONS.map((def) => (
                  <div
                    key={def.code}
                    className="grid grid-cols-12 px-3 py-2 gap-2 bg-white"
                  >
                    <dt className="col-span-4 font-bold text-[#004C33]">
                      {def.code}
                    </dt>
                    <dd className="col-span-8 text-[#16181a] leading-snug space-y-0.5">
                      {def.lines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Kamus Kode Attendance Admin */}
            <div className="pt-4 border-t border-[#E4E0D8] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                  Kamus Kode Attendance
                </h3>
                <span className="font-mono-code text-[11px] text-[#666b73]">
                  {filteredCodes.length} / {HRIS_ATTENDANCE_CODES.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                {HRIS_ATTENDANCE_CATEGORY_LABELS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setAttendanceCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      attendanceCategory === cat.id
                        ? 'bg-[#007850] border-[#007850] text-white'
                        : 'bg-[#FAF9F6] border-[#E4E0D8] text-[#35393e] hover:bg-[#EAE7DF]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {filteredCodes.length > 0 ? (
                <div className="border border-[#E4E0D8] rounded-lg divide-y divide-[#E4E0D8] max-h-[320px] overflow-y-auto">
                  {filteredCodes.map((item) => {
                    const isCopied = copiedCode === item.code;
                    return (
                      <div
                        key={item.code}
                        className="flex items-center justify-between gap-3 px-3 py-2 bg-white hover:bg-[#FAF9F6]"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="font-mono-code text-xs font-bold text-[#004C33] bg-[#E6F2E9] px-2 py-0.5 rounded w-[74px] text-center shrink-0">
                            {item.code}
                          </span>
                          <span className="text-xs text-[#16181a] leading-snug pt-0.5">
                            {item.definition}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Salin kode ${item.code}`}
                          onClick={() => handleCopyCode(item.code)}
                          className="p-1.5 rounded-md text-[#666b73] hover:text-[#16181a] hover:bg-[#EAE7DF] transition-colors shrink-0"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-[#007850]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 text-center border border-[#E4E0D8] rounded-lg bg-[#FAF9F6] space-y-2">
                  <p className="text-xs text-[#666b73]">
                    Kode attendance tidak ditemukan untuk filter ini.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold text-white bg-[#007850] hover:opacity-90"
                  >
                    Tampilkan Semua Kode
                  </button>
                </div>
              )}

              <div className="px-3 py-2 rounded-lg bg-[#F4FAF6] border border-[#DCE7DE] flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#004C33]">
                  {HRIS_TIME_OFF_NOTE.code}
                </span>
                <span className="font-medium text-[#1E2B23]">
                  {HRIS_TIME_OFF_NOTE.definition}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Official ReHolz A4 Document Sheet */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <div className="text-xs font-medium text-[#666b73]">
                Pratinjau Papan Pengumuman A4 ·{' '}
                <span className="text-[#16181a] font-semibold">
                  {theme.legalName} ({theme.brandLabel})
                </span>
              </div>
              <div className="font-mono-code text-xs text-[#666b73]">
                210 × 297 mm · 1 Halaman
              </div>
            </div>

            <div className="bg-[#EAE7DF] border border-[#DCD7CC] rounded-xl p-4 sm:p-6">
              <ScaledHrisA4Frame exportRef={a4ExportRef} />
            </div>
          </div>
        </div>
      </section>

      {/* Native Full-Scale Print Sheet for window.print() */}
      <div className="hidden print-only-sheet">
        <HrisGuideDocument />
      </div>
    </>
  );
};
