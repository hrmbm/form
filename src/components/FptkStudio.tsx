import React, { useEffect, useRef, useState } from 'react';
import { Download, Eraser, FileSpreadsheet, FileText, Printer } from 'lucide-react';
import { CompanyId, COMPANY_THEMES } from '../utils/posterData';
import {
  FPTK_DOCUMENT_NUMBER,
  FPTK_PRESETS,
  FptkFormState,
  createBlankFptkState,
  getFptkExportFilename,
  getFptkPdfFilename,
  getRequestDetailOptions,
  toggleRequestDetail,
} from '../utils/fptkData';
import {
  exportElementToA4Pdf,
  renderElementToPngDataUrl,
  triggerPngDownload,
} from '../utils/exportPoster';
import { exportFptkToXlsx } from '../utils/exportFptkXlsx';
import {
  A4_HEIGHT,
  A4_WIDTH,
  FptkDocument,
  ScaledA4Frame,
} from './FptkDocument';

interface FptkStudioProps {
  initialCompany?: CompanyId;
  activeCompanyExternal?: CompanyId;
  onCompanyChange?: (companyId: CompanyId) => void;
  downloadPdfTrigger?: number;
}

export const FptkStudio: React.FC<FptkStudioProps> = ({
  initialCompany = 'radin',
  activeCompanyExternal,
  onCompanyChange,
  downloadPdfTrigger = 0,
}) => {
  const [formData, setFormData] = useState<FptkFormState>(() =>
    createBlankFptkState(initialCompany)
  );
  const [selectedPresetId, setSelectedPresetId] = useState<string>('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSaved, setExportSaved] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);
  const [isExportingXlsx, setIsExportingXlsx] = useState(false);
  const [xlsxSaved, setXlsxSaved] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const a4ExportRef = useRef<HTMLDivElement | null>(null);

  const effectiveCompanyId = activeCompanyExternal ?? formData.companyId;
  const effectiveData: FptkFormState =
    effectiveCompanyId === formData.companyId
      ? formData
      : { ...formData, companyId: effectiveCompanyId };

  const activeTheme = COMPANY_THEMES[effectiveCompanyId];

  const updateField = <K extends keyof FptkFormState>(
    key: K,
    value: FptkFormState[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      companyId: effectiveCompanyId,
      [key]: value,
    }));
  };

  const handleSelectCompany = (companyId: CompanyId) => {
    setFormData((prev) => ({ ...prev, companyId }));
    onCompanyChange?.(companyId);
  };

  const handleResetBlank = () => {
    setSelectedPresetId('');
    setFormData(createBlankFptkState(effectiveCompanyId));
  };

  const handleApplyPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const found = FPTK_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setFormData(found.state);
    onCompanyChange?.(found.state.companyId);
  };

  const handleDownloadPng = async () => {
    const node = a4ExportRef.current;
    if (!node) return;
    setExportError(null);
    setIsExporting(true);
    try {
      const dataUrl = await renderElementToPngDataUrl(
        node,
        A4_WIDTH,
        A4_HEIGHT,
        2
      );
      triggerPngDownload(dataUrl, getFptkExportFilename(effectiveData));
      setExportSaved(true);
      window.setTimeout(() => setExportSaved(false), 2400);
    } catch {
      setExportError('Gagal mengekspor formulir ke PNG. Silakan coba lagi.');
    } finally {
      setIsExporting(false);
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
        getFptkPdfFilename(effectiveData)
      );
      setPdfSaved(true);
      window.setTimeout(() => setPdfSaved(false), 2400);
    } catch {
      setExportError('Gagal mengunduh formulir ke PDF. Silakan coba lagi.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadXlsx = async () => {
    setExportError(null);
    setIsExportingXlsx(true);
    try {
      await exportFptkToXlsx(effectiveData);
      setXlsxSaved(true);
      window.setTimeout(() => setXlsxSaved(false), 2400);
    } catch {
      setExportError('Gagal mengunduh formulir ke XLSX. Silakan coba lagi.');
    } finally {
      setIsExportingXlsx(false);
    }
  };

  useEffect(() => {
    if (downloadPdfTrigger > 0) {
      void handleDownloadPdf();
    }
  }, [downloadPdfTrigger]);

  const handlePrintPdf = () => {
    window.print();
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-white border border-[#D6D3CD] rounded-lg text-[#16181a] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0d5c6b]';
  const labelClass = 'block text-xs font-semibold text-[#35393e] mb-1';

  return (
    <>
      <section className="no-print max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 pb-12">
        {/* Studio Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E4E0D8]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0d5c6b]">
              Dokumen Standar HRD · <span className="font-mono-code">{FPTK_DOCUMENT_NUMBER}</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#16181a] mt-1.5 text-balance">
              Form Permintaan Tenaga Kerja
            </h1>
            <p className="text-sm sm:text-[15px] text-[#666b73] mt-2 leading-relaxed">
              Formulir resmi pengajuan kebutuhan karyawan untuk PT. Radin Mitra Lestari (ReHolz) dan PT. Mitra Binamandiri Makmur. Dapat dicetak sebagai blanko kosong maupun diisi langsung dan diunduh dalam format A4.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 text-[#666b73]" />
              <span>Cetak</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isExporting || isExportingPdf || isExportingXlsx}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#666b73]" />
              <span>
                {isExporting
                  ? 'Menyiapkan PNG...'
                  : exportSaved
                  ? 'PNG Tersimpan'
                  : 'Unduh PNG (A4)'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadXlsx}
              disabled={isExportingXlsx || isExportingPdf || isExporting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#E4E0D8] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#666b73]" />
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
              disabled={isExportingPdf || isExporting || isExportingXlsx}
              style={{ backgroundColor: activeTheme.accent }}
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

        {/* Company Switcher & Template Toolbar */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Pilih perusahaan untuk FPTK"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={effectiveCompanyId === 'radin'}
              onClick={() => handleSelectCompany('radin')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                effectiveCompanyId === 'radin'
                  ? 'bg-white text-[#007850] shadow-xs'
                  : 'text-[#666b73] hover:text-[#16181a]'
              }`}
            >
              PT. Radin Mitra Lestari (ReHolz)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={effectiveCompanyId === 'mitra'}
              onClick={() => handleSelectCompany('mitra')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                effectiveCompanyId === 'mitra'
                  ? 'bg-white text-[#0d5c6b] shadow-xs'
                  : 'text-[#666b73] hover:text-[#16181a]'
              }`}
            >
              PT. Mitra Binamandiri Makmur
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="fptk-preset-select" className="sr-only">
              Pilih contoh isian posisi
            </label>
            <select
              id="fptk-preset-select"
              value={selectedPresetId}
              onChange={(e) => handleApplyPreset(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D6D3CD] rounded-lg text-[#16181a] focus:outline-none focus:border-[#0d5c6b]"
            >
              <option value="">Isi Contoh Posisi...</option>
              {FPTK_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleResetBlank}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#16181a] bg-white hover:bg-[#FAF9F6] border border-[#D6D3CD] transition-colors whitespace-nowrap shrink-0"
            >
              <Eraser className="w-3.5 h-3.5 text-[#666b73]" />
              <span>Kosongkan (Blanko)</span>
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

        {/* Two-Column Split: Form Editor + Live A4 Sheet */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Structured Form Controls */}
          <div className="lg:col-span-5 bg-white border border-[#E4E0D8] rounded-xl p-5 sm:p-6 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E0D8]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0d5c6b]" />
                <h2 className="font-display text-base font-bold text-[#16181a]">
                  Pengisian Data Formulir
                </h2>
              </div>
              <span className="font-mono-code text-[11px] font-medium text-[#666b73]">
                {FPTK_DOCUMENT_NUMBER}
              </span>
            </div>

            {/* Section 1: Pemohon */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                I. Identitas Pemohon
              </h3>
              <div>
                <label htmlFor="fptk-requester-name" className={labelClass}>
                  Nama Pemohon
                </label>
                <input
                  id="fptk-requester-name"
                  type="text"
                  value={effectiveData.requesterName}
                  onChange={(e) => updateField('requesterName', e.target.value)}
                  placeholder="Kosongkan untuk cetak blanko"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fptk-requester-role" className={labelClass}>
                    Jabatan
                  </label>
                  <input
                    id="fptk-requester-role"
                    type="text"
                    value={effectiveData.requesterRole}
                    onChange={(e) => updateField('requesterRole', e.target.value)}
                    placeholder="Contoh: Kabag Produksi"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-department" className={labelClass}>
                    Departemen
                  </label>
                  <input
                    id="fptk-department"
                    type="text"
                    value={effectiveData.department}
                    onChange={(e) => updateField('department', e.target.value)}
                    placeholder="Contoh: Operasional"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Posisi & Tugas */}
            <div className="space-y-3 pt-4 border-t border-[#E4E0D8]">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                II. Posisi yang Dibutuhkan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fptk-position" className={labelClass}>
                    Posisi yang Dibutuhkan
                  </label>
                  <input
                    id="fptk-position"
                    type="text"
                    value={effectiveData.positionNeeded}
                    onChange={(e) => updateField('positionNeeded', e.target.value)}
                    placeholder="Contoh: Operator CNC"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-date-needed" className={labelClass}>
                    Tanggal Dibutuhkan
                  </label>
                  <input
                    id="fptk-date-needed"
                    type="text"
                    value={effectiveData.dateNeeded}
                    onChange={(e) => updateField('dateNeeded', e.target.value)}
                    placeholder="Contoh: 01 Desember 2026"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="fptk-job-desc" className={labelClass}>
                  Uraian Singkat Tugas dan Tanggung Jawab
                </label>
                <textarea
                  id="fptk-job-desc"
                  rows={4}
                  value={effectiveData.jobDescription}
                  onChange={(e) => updateField('jobDescription', e.target.value)}
                  placeholder="Tuliskan ringkasan tugas utama posisi ini..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Section 3: Kualifikasi */}
            <div className="space-y-3 pt-4 border-t border-[#E4E0D8]">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                III. Kualifikasi
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="fptk-education" className={labelClass}>
                    Pendidikan
                  </label>
                  <input
                    id="fptk-education"
                    type="text"
                    value={effectiveData.education}
                    onChange={(e) => updateField('education', e.target.value)}
                    placeholder="Min. SMK / S1"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-major" className={labelClass}>
                    Jurusan
                  </label>
                  <input
                    id="fptk-major"
                    type="text"
                    value={effectiveData.major}
                    onChange={(e) => updateField('major', e.target.value)}
                    placeholder="Teknik Mesin"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-experience" className={labelClass}>
                    Pengalaman (tahun)
                  </label>
                  <input
                    id="fptk-experience"
                    type="text"
                    value={effectiveData.experienceYears}
                    onChange={(e) => updateField('experienceYears', e.target.value)}
                    placeholder="Contoh: 2"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="fptk-other-qual" className={labelClass}>
                  Kualifikasi Khusus Lainnya
                </label>
                <textarea
                  id="fptk-other-qual"
                  rows={4}
                  value={effectiveData.otherQualifications}
                  onChange={(e) =>
                    updateField('otherQualifications', e.target.value)
                  }
                  placeholder="Keahlian teknis, batas usia, sertifikasi, dll..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Section 4: Keterangan Permintaan Tenaga Kerja */}
            <div className="space-y-3 pt-4 border-t border-[#E4E0D8]">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                IV. Keterangan Permintaan Tenaga Kerja
              </h3>
              <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <legend className="sr-only">
                  Keterangan Permintaan Tenaga Kerja
                </legend>
                {getRequestDetailOptions(effectiveCompanyId).map((option) => (
                  <label
                    key={option.id}
                    className="flex items-start gap-2.5 p-2 rounded-lg border border-[#E4E0D8] hover:bg-[#FAF9F6] text-xs font-medium text-[#16181a] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={effectiveData.requestDetails.includes(option.id)}
                      onChange={() =>
                        updateField(
                          'requestDetails',
                          toggleRequestDetail(
                            effectiveData.requestDetails,
                            option.id
                          )
                        )
                      }
                      className="mt-0.5 accent-[#0d5c6b]"
                    />
                    <span className="leading-snug">{option.label}</span>
                  </label>
                ))}
              </fieldset>
            </div>

            {/* Section 5: Pengesahan & Tanda Tangan */}
            <div className="space-y-3 pt-4 border-t border-[#E4E0D8]">
              <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-[#666b73]">
                V. Pengesahan (Tanda Tangan Menyamping)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fptk-city" className={labelClass}>
                    Kota
                  </label>
                  <input
                    id="fptk-city"
                    type="text"
                    value={effectiveData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder={
                      effectiveCompanyId === 'radin' ? 'Surabaya' : 'Pasuruan'
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-sign-date" className={labelClass}>
                    Tanggal Pengajuan
                  </label>
                  <input
                    id="fptk-sign-date"
                    type="text"
                    value={effectiveData.signDate}
                    onChange={(e) => updateField('signDate', e.target.value)}
                    placeholder="27 November 2026"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fptk-signer-1-name" className={labelClass}>
                    Nama Pemohon (TTD)
                  </label>
                  <input
                    id="fptk-signer-1-name"
                    type="text"
                    value={effectiveData.signerApplicantName}
                    onChange={(e) =>
                      updateField('signerApplicantName', e.target.value)
                    }
                    placeholder="Nama Pemohon"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-signer-1-title" className={labelClass}>
                    Jabatan Pemohon (Opsional)
                  </label>
                  <input
                    id="fptk-signer-1-title"
                    type="text"
                    value={effectiveData.signerApplicantTitle}
                    onChange={(e) =>
                      updateField('signerApplicantTitle', e.target.value)
                    }
                    placeholder="Dikosongkan"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="fptk-signer-2-name" className={labelClass}>
                    Nama Penerima (TTD)
                  </label>
                  <input
                    id="fptk-signer-2-name"
                    type="text"
                    value={effectiveData.signerReceiverName}
                    onChange={(e) =>
                      updateField('signerReceiverName', e.target.value)
                    }
                    placeholder="Nama Bagian Kepegawaian"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="fptk-signer-2-title" className={labelClass}>
                    Jabatan Penerima
                  </label>
                  <input
                    id="fptk-signer-2-title"
                    type="text"
                    value={effectiveData.signerReceiverTitle}
                    onChange={(e) =>
                      updateField('signerReceiverTitle', e.target.value)
                    }
                    placeholder="Bagian Kepegawaian"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live A4 Document Preview */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <div className="text-xs font-medium text-[#666b73]">
                Pratinjau Dokumen A4 · <span className="text-[#16181a] font-semibold">{activeTheme.legalName}</span>
              </div>
              <div className="font-mono-code text-xs text-[#666b73]">
                210 × 297 mm
              </div>
            </div>

            <div className="bg-[#EAE7DF] border border-[#DCD7CC] rounded-xl p-4 sm:p-6">
              <ScaledA4Frame data={effectiveData} exportRef={a4ExportRef} />
            </div>
          </div>
        </div>
      </section>

      {/* Native Full-Scale Print Sheet for window.print() */}
      <div className="hidden print-only-sheet">
        <FptkDocument data={effectiveData} />
      </div>
    </>
  );
};
