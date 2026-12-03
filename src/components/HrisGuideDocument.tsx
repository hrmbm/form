import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_THEMES } from '../utils/posterData';
import { resolveAssetUrl } from '../utils/assetUrl';
import {
  HRIS_AREA_COLUMNS,
  HRIS_AREA_DEFINITIONS,
  HRIS_ATTENDANCE_CODES,
  HRIS_BOARD_CATEGORY,
  HRIS_DEPARTMENTS,
  HRIS_TIME_OFF_NOTE,
} from '../utils/hrisGuideData';
import { A4_HEIGHT, A4_WIDTH } from './FptkDocument';

interface HrisGuideDocumentProps {
  docRef?: React.RefObject<HTMLDivElement | null>;
}

export const HrisGuideDocument: React.FC<HrisGuideDocumentProps> = ({
  docRef,
}) => {
  const theme = COMPANY_THEMES.radin;
  const leftCodes = HRIS_ATTENDANCE_CODES.slice(0, 11);
  const rightCodes = HRIS_ATTENDANCE_CODES.slice(11, 22);

  return (
    <div
      ref={docRef}
      data-testid="hris-document-sheet"
      style={{
        width: `${A4_WIDTH}px`,
        height: `${A4_HEIGHT}px`,
        backgroundColor: '#FFFFFF',
        color: '#16181a',
      }}
      className="relative flex flex-col px-[38px] py-[22px] font-body border border-[#D6D3CD] box-border overflow-hidden"
    >
      {/* Top Accent Bar */}
      <div
        style={{ backgroundColor: theme.accent }}
        className="h-[4px] w-full mb-2.5 shrink-0"
      />

      {/* Notice Board Header (Papan Pengumuman) */}
      <table className="w-full border-collapse border border-[#26292E] table-fixed shrink-0">
        <tbody>
          <tr>
            {/* Brand & Legal Name */}
            <td className="w-[28%] border border-[#26292E] px-3 py-2.5 align-middle text-center bg-white">
              <div className="flex flex-col items-center justify-center gap-1">
                <img
                  src={resolveAssetUrl(theme.logoPath)}
                  alt={theme.logoAlt}
                  referrerPolicy="no-referrer"
                  style={{
                    height: '30px',
                    width: 'auto',
                    objectFit: 'contain',
                  }}
                />
                <div className="text-[10.5px] font-semibold leading-tight text-[#1E2B23]">
                  {theme.legalName}
                </div>
              </div>
            </td>

            {/* Notice Board Title */}
            <td className="w-[72%] border border-[#26292E] px-5 py-2.5 align-middle text-center bg-[#FAF9F6]">
              <h1 className="font-display text-[18px] font-bold tracking-tight text-[#16181a] leading-snug uppercase">
                Checklist Kode Area &amp; Attendance
              </h1>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Section I: Checklist Kode Area */}
      <section className="mt-2.5 shrink-0">
        <div
          style={{
            backgroundColor: '#E6F2E9',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em]"
        >
          I. Checklist Kode Area
        </div>
        <table className="w-full border-collapse border border-[#26292E] table-fixed text-[10px]">
          <thead>
            <tr className="bg-[#FAF9F6] border-b border-[#26292E]">
              <th
                rowSpan={2}
                className="w-[38%] px-2.5 py-1 text-left font-bold text-[#35393e] border-r border-[#26292E]"
              >
                Bagian / Jabatan
              </th>
              <th
                colSpan={6}
                className="px-2 py-1 text-center font-bold text-[#35393e] border-b border-[#26292E]"
              >
                Kode Area
              </th>
            </tr>
            <tr className="bg-[#F4F3EF] border-b border-[#26292E]">
              {HRIS_AREA_COLUMNS.map((col, idx) => (
                <th
                  key={col.key}
                  className={`px-1 py-1 text-center text-[9.5px] font-semibold text-[#35393e] ${
                    idx < HRIS_AREA_COLUMNS.length - 1
                      ? 'border-r border-[#26292E]'
                      : ''
                  } ${
                    col.key === 'areaSekitar' || col.key === 'areaLain'
                      ? 'w-[11.5%]'
                      : 'w-[9.75%]'
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HRIS_DEPARTMENTS.map((dept) => (
              <React.Fragment key={dept.id}>
                <tr className="bg-[#F4FAF6] border-b border-[#26292E]">
                  <td
                    colSpan={7}
                    className="px-2.5 py-1 font-bold text-[10px] text-[#004C33]"
                  >
                    {dept.name}
                  </td>
                </tr>
                {dept.roles.map((role) => (
                  <tr
                    key={role.id}
                    className="border-b border-[#26292E] last:border-b-0"
                  >
                    <td className="px-2.5 py-1 border-r border-[#26292E] align-middle">
                      <div className="font-semibold text-[10px] text-[#16181a] leading-tight">
                        {role.title}
                      </div>
                      {role.subtitle && (
                        <div className="text-[10px] font-normal text-[#16181a] leading-snug mt-0.5">
                          {role.subtitle}
                        </div>
                      )}
                    </td>
                    {HRIS_AREA_COLUMNS.map((col, idx) => {
                      const allowed = role.areas[col.key];
                      return (
                        <td
                          key={col.key}
                          style={{
                            backgroundColor: allowed ? '#E6F2E9' : '#F8F7F4',
                            color: allowed ? '#007850' : '#7B8189',
                          }}
                          className={`px-1 py-1 text-center align-middle font-mono-code text-[11px] ${
                            allowed ? 'font-bold' : 'font-medium'
                          } ${
                            idx < HRIS_AREA_COLUMNS.length - 1
                              ? 'border-r border-[#26292E]'
                              : ''
                          }`}
                        >
                          {allowed ? '✓' : 'X'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </section>

      {/* Section II: Definisi Area */}
      <section className="mt-2.5 shrink-0">
        <div
          style={{
            backgroundColor: '#E6F2E9',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em]"
        >
          II. Definisi Area
        </div>
        <table className="w-full border-collapse border border-[#26292E] text-[10px]">
          <tbody>
            {HRIS_AREA_DEFINITIONS.map((areaDef, index) => (
              <tr
                key={areaDef.code}
                className={
                  index < HRIS_AREA_DEFINITIONS.length - 1
                    ? 'border-b border-[#26292E]'
                    : ''
                }
              >
                <td className="w-[18%] px-2.5 py-1 font-bold text-[#004C33] bg-[#FAF9F6] border-r border-[#26292E] align-top">
                  {areaDef.code}
                </td>
                <td className="w-[82%] px-2.5 py-1 text-[#16181a] leading-snug">
                  {areaDef.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Section III: Kode Attendance (Panduan Untuk Admin) */}
      <section className="mt-2.5 flex-1 flex flex-col min-h-0">
        <div
          style={{
            backgroundColor: '#E6F2E9',
            borderColor: '#26292E',
            color: theme.accentDark,
          }}
          className="border border-b-0 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] shrink-0"
        >
          III. Kode Attendance (Panduan Untuk Admin)
        </div>

        <div className="flex-1 flex flex-col border border-[#26292E] min-h-0">
          <table className="w-full flex-1 border-collapse table-fixed text-[9.5px]">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#26292E]">
                <th className="w-[58px] px-2 py-1 text-center font-bold text-[#35393e] border-r border-[#26292E]">
                  Kode
                </th>
                <th className="px-2 py-1 text-left font-bold text-[#35393e] border-r border-[#26292E]">
                  Definisi
                </th>
                <th className="w-[68px] px-2 py-1 text-center font-bold text-[#35393e] border-r border-[#26292E]">
                  Kode
                </th>
                <th className="px-2 py-1 text-left font-bold text-[#35393e]">
                  Definisi
                </th>
              </tr>
            </thead>
            <tbody>
              {leftCodes.map((leftItem, idx) => {
                const rightItem = rightCodes[idx];
                const isAlt = idx % 2 === 1;
                return (
                  <tr
                    key={leftItem.code}
                    className={`border-b border-[#26292E] last:border-b-0 ${
                      isAlt ? 'bg-[#FAF9F6]/65' : 'bg-white'
                    }`}
                  >
                    <td className="px-1.5 py-1 text-center font-mono-code font-bold text-[#004C33] bg-[#F4FAF6] border-r border-[#26292E] align-middle">
                      {leftItem.code}
                    </td>
                    <td className="px-2 py-1 text-[#16181a] leading-[1.28] border-r border-[#26292E] align-middle">
                      {leftItem.definition}
                    </td>
                    <td className="px-1.5 py-1 text-center font-mono-code font-bold text-[#004C33] bg-[#F4FAF6] border-r border-[#26292E] align-middle">
                      {rightItem?.code ?? ''}
                    </td>
                    <td className="px-2 py-1 text-[#16181a] leading-[1.28] align-middle">
                      {rightItem?.definition ?? ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Time Off Footer Row */}
          <div className="border-t border-[#26292E] bg-[#E6F2E9]/70 px-3 py-1.5 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2 text-[10px]">
              <span className="font-bold text-[#004C33]">
                {HRIS_TIME_OFF_NOTE.code} :
              </span>
              <span className="font-semibold text-[#16181a]">
                {HRIS_TIME_OFF_NOTE.definition}
              </span>
            </div>
            <div className="text-[9.5px] font-medium text-[#5E6E63]">
              {HRIS_BOARD_CATEGORY} · {theme.legalName}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface ScaledHrisA4FrameProps {
  exportRef?: React.RefObject<HTMLDivElement | null>;
}

export const ScaledHrisA4Frame: React.FC<ScaledHrisA4FrameProps> = ({
  exportRef,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.85);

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
          <HrisGuideDocument docRef={exportRef} />
        </div>
      </div>
    </div>
  );
};
