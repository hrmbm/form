import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_THEMES } from '../utils/posterData';
import {
  FptkFormState,
  formatSignatureDateLine,
} from '../utils/fptkData';

export const A4_WIDTH = 794;
export const A4_HEIGHT = 1123;

interface FptkDocumentProps {
  data: FptkFormState;
  docRef?: React.RefObject<HTMLDivElement | null>;
}

const RuledLines: React.FC<{ count: number; text: string }> = ({
  count,
  text,
}) => {
  const trimmed = text.trim();
  if (trimmed) {
    return (
      <div className="min-h-[54px] text-[11.5px] leading-[1.48] text-[#16181a] whitespace-pre-line py-0.5">
        {trimmed}
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between pt-1.5 pb-0.5 gap-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="h-[12px] border-b border-dotted border-[#9CA3AF]"
        />
      ))}
    </div>
  );
};

const FieldValue: React.FC<{
  value: string;
  placeholder?: string;
}> = ({ value, placeholder = '........................................................' }) => {
  const clean = value.trim();
  if (clean) {
    return (
      <span className="text-[11.5px] font-medium text-[#16181a]">{clean}</span>
    );
  }
  return (
    <span className="text-[11.5px] text-[#9CA3AF] tracking-wider select-none">
      {placeholder}
    </span>
  );
};

export const FptkDocument: React.FC<FptkDocumentProps> = ({ data, docRef }) => {
  const theme = COMPANY_THEMES[data.companyId];
  const isRadin = data.companyId === 'radin';

  return (
    <div
      ref={docRef}
      data-testid="fptk-document-sheet"
      style={{
        width: `${A4_WIDTH}px`,
        height: `${A4_HEIGHT}px`,
        backgroundColor: '#FFFFFF',
        color: '#16181a',
      }}
      className="relative flex flex-col px-[42px] py-[30px] font-body border border-[#D6D3CD] box-border overflow-hidden"
    >
      {/* Top Accent Bar */}
      <div
        style={{
          backgroundColor: theme.accent,
        }}
        className="h-[4px] w-full mb-3 shrink-0"
      />

      {/* ISO-Style Document Control Header Grid */}
      <table className="w-full border-collapse border border-[#26292E] table-fixed shrink-0">
        <tbody>
          <tr>
            {/* Company Logo & Legal Name */}
            <td
              style={{
                backgroundColor: isRadin ? '#FFFFFF' : '#094552',
                borderColor: '#26292E',
              }}
              className="w-[30%] border p-2.5 align-middle text-center"
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <img
                  src={theme.logoPath}
                  alt={theme.logoAlt}
                  referrerPolicy="no-referrer"
                  style={{
                    height: isRadin ? '30px' : '21px',
                    width: 'auto',
                    objectFit: 'contain',
                  }}
                />
                <div
                  style={{
                    color: isRadin ? '#1E2B23' : '#FFFFFF',
                  }}
                  className="text-[10.5px] font-semibold leading-tight"
                >
                  {theme.legalName}
                </div>
              </div>
            </td>

            {/* Document Title */}
            <td className="w-[40%] border border-[#26292E] px-3 py-2 align-middle text-center bg-[#FAF9F6]">
              <div
                style={{ color: theme.accent }}
                className="text-[9.5px] font-bold uppercase tracking-[0.16em]"
              >
                Formulir Kepegawaian
              </div>
              <h1 className="font-display text-[16px] font-bold tracking-tight text-[#16181a] leading-snug mt-0.5 uppercase">
                Form Permintaan
                <br />
                Tenaga Kerja
              </h1>
            </td>

            {/* Document Metadata Control */}
            <td className="w-[30%] border border-[#26292E] p-0 align-top">
              <table className="w-full h-full border-collapse text-[10.5px]">
                <tbody>
                  <tr className="border-b border-[#26292E]">
                    <td className="px-2.5 py-1.5 font-medium text-[#525860] bg-[#F4F3EF] w-[42%] border-r border-[#26292E]">
                      No. Dok
                    </td>
                    <td className="px-2.5 py-1.5 font-mono-code font-semibold text-[#16181a]">
                      {data.documentNumber}
                    </td>
                  </tr>
                  <tr className="border-b border-[#26292E]">
                    <td className="px-2.5 py-1.5 font-medium text-[#525860] bg-[#F4F3EF] border-r border-[#26292E]">
                      Revisi
                    </td>
                    <td className="px-2.5 py-1.5 font-mono-code text-[#16181a]">
                      {data.revision}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2.5 py-1.5 font-medium text-[#525860] bg-[#F4F3EF] border-r border-[#26292E]">
                      Halaman
                    </td>
                    <td className="px-2.5 py-1.5 font-mono-code text-[#16181a]">
                      1 dari 1
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Section I: Identitas Pemohon */}
      <section className="mt-3 shrink-0">
        <div
          style={{
            backgroundColor: isRadin ? '#E6F2E9' : '#EEF7F8',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em]"
        >
          I. Identitas Pemohon
        </div>
        <table className="w-full border-collapse border border-[#26292E] text-[11.5px]">
          <tbody>
            <tr className="border-b border-[#26292E]">
              <td className="w-[26%] px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Nama Pemohon
              </td>
              <td className="px-3 py-1.5">
                <FieldValue value={data.requesterName} />
              </td>
            </tr>
            <tr className="border-b border-[#26292E]">
              <td className="px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Jabatan
              </td>
              <td className="px-3 py-1.5">
                <FieldValue value={data.requesterRole} />
              </td>
            </tr>
            <tr>
              <td className="px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Departemen
              </td>
              <td className="px-3 py-1.5">
                <FieldValue value={data.department} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section II: Detail Permintaan Posisi & Tugas */}
      <section className="mt-3 shrink-0">
        <div
          style={{
            backgroundColor: isRadin ? '#E6F2E9' : '#EEF7F8',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em]"
        >
          II. Informasi Posisi yang Dibutuhkan
        </div>
        <table className="w-full border-collapse border border-[#26292E] text-[11.5px]">
          <tbody>
            <tr className="border-b border-[#26292E]">
              <td className="w-[26%] px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Posisi yang Dibutuhkan
              </td>
              <td className="w-[36%] px-3 py-1.5 border-r border-[#26292E]">
                <FieldValue
                  value={data.positionNeeded}
                  placeholder=".................................."
                />
              </td>
              <td className="w-[18%] px-2.5 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Tgl. Dibutuhkan
              </td>
              <td className="w-[20%] px-2.5 py-1.5">
                <FieldValue
                  value={data.dateNeeded}
                  placeholder=".................."
                />
              </td>
            </tr>
            <tr>
              <td
                colSpan={4}
                className="px-3 py-1.5 align-top"
              >
                <div className="text-[11px] font-semibold text-[#35393e] mb-0.5">
                  Uraian Singkat Tugas dan Tanggung Jawab :
                </div>
                <RuledLines count={5} text={data.jobDescription} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section III: Kualifikasi */}
      <section className="mt-3 shrink-0">
        <div
          style={{
            backgroundColor: isRadin ? '#E6F2E9' : '#EEF7F8',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em]"
        >
          III. Kualifikasi
        </div>
        <table className="w-full border-collapse border border-[#26292E] text-[11.5px]">
          <tbody>
            <tr className="border-b border-[#26292E]">
              <td className="w-[18%] px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Pendidikan
              </td>
              <td className="w-[32%] px-3 py-1.5 border-r border-[#26292E]">
                <FieldValue
                  value={data.education}
                  placeholder="............................."
                />
              </td>
              <td className="w-[16%] px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Jurusan
              </td>
              <td className="w-[34%] px-3 py-1.5">
                <FieldValue
                  value={data.major}
                  placeholder="............................."
                />
              </td>
            </tr>
            <tr className="border-b border-[#26292E]">
              <td className="px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Pengalaman Kerja
              </td>
              <td colSpan={3} className="px-3 py-1.5">
                <div className="flex items-center gap-2">
                  <FieldValue
                    value={data.experienceYears}
                    placeholder="..............."
                  />
                  <span className="text-[11.5px] font-medium text-[#35393e]">
                    tahun
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colSpan={4} className="px-3 py-1.5 align-top">
                <div className="text-[11px] font-semibold text-[#35393e] mb-0.5">
                  Kualifikasi Khusus Lainnya :
                </div>
                <RuledLines count={4} text={data.otherQualifications} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section IV: Alasan Permintaan & Kisaran Upah */}
      <section className="mt-3 shrink-0">
        <div
          style={{
            backgroundColor: isRadin ? '#E6F2E9' : '#EEF7F8',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em]"
        >
          IV. Alasan Permintaan Tenaga Kerja &amp; Kisaran Upah
        </div>
        <table className="w-full border-collapse border border-[#26292E] text-[11.5px]">
          <tbody>
            <tr className="border-b border-[#26292E]">
              <td colSpan={2} className="px-3 py-2">
                <div className="grid grid-cols-1 gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        borderColor: '#26292E',
                        backgroundColor:
                          data.reasonType === 'replacement'
                            ? theme.accent
                            : '#FFFFFF',
                        color: '#FFFFFF',
                      }}
                      className="inline-flex items-center justify-center w-3.5 h-3.5 border text-[10px] font-bold shrink-0"
                    >
                      {data.reasonType === 'replacement' ? '✓' : ''}
                    </span>
                    <span className="text-[11.5px] font-medium text-[#16181a]">
                      Menggantikan Karyawan yang Berhenti / Habis Kontrak
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        borderColor: '#26292E',
                        backgroundColor:
                          data.reasonType === 'addition'
                            ? theme.accent
                            : '#FFFFFF',
                        color: '#FFFFFF',
                      }}
                      className="inline-flex items-center justify-center w-3.5 h-3.5 border text-[10px] font-bold shrink-0"
                    >
                      {data.reasonType === 'addition' ? '✓' : ''}
                    </span>
                    <span className="text-[11.5px] font-medium text-[#16181a]">
                      Penambahan Tenaga Kerja Baru
                    </span>
                  </div>
                </div>

                <div className="mt-2 pt-1.5 border-t border-[#E4E0D8]">
                  <div className="text-[11px] font-semibold text-[#35393e] mb-0.5">
                    Alasan :
                  </div>
                  <RuledLines count={2} text={data.reasonDetail} />
                </div>
              </td>
            </tr>
            <tr>
              <td className="w-[26%] px-3 py-1.5 font-semibold text-[#35393e] bg-[#FAF9F6] border-r border-[#26292E]">
                Kisaran Upah
              </td>
              <td className="px-3 py-1.5">
                <FieldValue value={data.salaryRange} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section V: Tanda Tangan Menyamping 3 Kolom */}
      <section className="mt-auto pt-3 shrink-0">
        <div className="text-left text-[11.5px] font-medium text-[#16181a] mb-2">
          {formatSignatureDateLine(data.city, data.signDate)}
        </div>

        <div className="grid grid-cols-3 border border-[#26292E]">
          {/* Column 1: Pemohon */}
          <div className="flex flex-col items-center text-center px-3 py-2.5 border-r border-[#26292E]">
            <div className="h-[32px] flex flex-col justify-start">
              <div className="text-[11.5px] font-semibold text-[#16181a]">
                Pemohon,
              </div>
            </div>

            <div className="h-[58px] w-full" />

            <div className="w-full pt-1">
              <div className="text-[11.5px] font-semibold text-[#16181a] border-b border-[#525860] pb-1 mx-2">
                {data.signerApplicantName.trim()
                  ? `( ${data.signerApplicantName.trim()} )`
                  : '( .................................... )'}
              </div>
              <div className="text-[10.5px] font-medium text-[#35393e] mt-1">
                {data.signerApplicantTitle.trim() || 'Kabag ....'}
              </div>
            </div>
          </div>

          {/* Column 2: Mengetahui (Atasan Langsung) */}
          <div className="flex flex-col items-center text-center px-3 py-2.5 border-r border-[#26292E]">
            <div className="h-[32px] flex flex-col justify-start">
              <div className="text-[11.5px] font-semibold text-[#16181a]">
                Mengetahui,
              </div>
              <div className="text-[10px] text-[#525860]">
                (Atasan Langsung)
              </div>
            </div>

            <div className="h-[58px] w-full" />

            <div className="w-full pt-1">
              <div className="text-[11.5px] font-semibold text-[#16181a] border-b border-[#525860] pb-1 mx-2">
                {data.signerSupervisorName.trim()
                  ? `( ${data.signerSupervisorName.trim()} )`
                  : '( .................................... )'}
              </div>
              <div className="text-[10.5px] font-medium text-[#35393e] mt-1">
                {data.signerSupervisorTitle.trim() || 'Ka. Dept ....'}
              </div>
            </div>
          </div>

          {/* Column 3: Menyetujui (Bagian Kepegawaian) */}
          <div className="flex flex-col items-center text-center px-3 py-2.5">
            <div className="h-[32px] flex flex-col justify-start">
              <div className="text-[11.5px] font-semibold text-[#16181a]">
                Menyetujui,
              </div>
              <div className="text-[10px] text-[#525860]">
                (Bagian Kepegawaian)
              </div>
            </div>

            <div className="h-[58px] w-full" />

            <div className="w-full pt-1">
              <div className="text-[11.5px] font-semibold text-[#16181a] border-b border-[#525860] pb-1 mx-2">
                {data.signerHrName.trim()
                  ? `( ${data.signerHrName.trim()} )`
                  : '( .................................... )'}
              </div>
              <div className="text-[10.5px] font-medium text-[#35393e] mt-1">
                {data.signerHrTitle.trim() || 'Ka Dept. HR & GA'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface ScaledA4FrameProps {
  data: FptkFormState;
  exportRef?: React.RefObject<HTMLDivElement | null>;
}

export const ScaledA4Frame: React.FC<ScaledA4FrameProps> = ({
  data,
  exportRef,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const available = node.clientWidth;
      if (available > 0) {
        setScale(Math.min(available, A4_WIDTH) / A4_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <div
        style={{
          width: `${Math.round(A4_WIDTH * scale)}px`,
          height: `${Math.round(A4_HEIGHT * scale)}px`,
        }}
        className="relative overflow-hidden shadow-[0_14px_38px_rgba(22,24,26,0.10)] bg-white"
      >
        <div
          style={{
            width: `${A4_WIDTH}px`,
            height: `${A4_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <FptkDocument data={data} docRef={exportRef} />
        </div>
      </div>
    </div>
  );
};
