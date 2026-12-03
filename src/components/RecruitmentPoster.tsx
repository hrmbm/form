import React, { useEffect, useRef, useState } from 'react';
import {
  COMPANY_THEMES,
  JobPosterSpec,
} from '../utils/posterData';
import { resolveAssetUrl } from '../utils/assetUrl';
import { POSTER_HEIGHT, POSTER_WIDTH } from '../utils/exportPoster';

interface RecruitmentPosterProps {
  poster: JobPosterSpec;
  qrDataUrl: string;
  posterRef?: React.RefObject<HTMLDivElement | null>;
}

export const RecruitmentPoster: React.FC<RecruitmentPosterProps> = ({
  poster,
  qrDataUrl,
  posterRef,
}) => {
  const theme = COMPANY_THEMES[poster.companyId];
  const isDenseList = poster.requirements.length >= 6;
  const isRadin = poster.companyId === 'radin';

  return (
    <div
      ref={posterRef}
      data-testid={`poster-canvas-${poster.id}`}
      style={{
        width: `${POSTER_WIDTH}px`,
        height: `${POSTER_HEIGHT}px`,
        backgroundColor: theme.surfaceBg,
        color: theme.ink,
        borderColor: theme.cardBorder,
      }}
      className="relative flex flex-col overflow-hidden select-none font-body border"
    >
      {/* Top Corporate Brand Header */}
      <header
        style={{
          backgroundColor: theme.headerBg,
          borderBottom: `3px solid ${theme.headerAccentRule}`,
          borderTop: isRadin ? `4px solid ${theme.accent}` : 'none',
        }}
        className="flex items-center justify-between px-7 py-3.5 shrink-0"
      >
        <div className="flex items-center">
          <img
            src={resolveAssetUrl(theme.logoPath)}
            alt={theme.logoAlt}
            referrerPolicy="no-referrer"
            style={{
              height: isRadin ? '36px' : '25px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>
        <div className="text-right">
          <div
            style={{ color: theme.headerText }}
            className="font-display text-[13px] font-bold leading-tight tracking-tight"
          >
            {theme.legalName}
          </div>
          <div
            style={{ color: theme.headerMuted }}
            className="text-[11px] font-medium leading-tight mt-0.5"
          >
            {isRadin ? 'Surabaya Barat' : 'Gempol, Pasuruan'}
          </div>
        </div>
      </header>

      {/* Clean Editorial Workplace Photography Band */}
      <div
        style={{
          height: '138px',
          borderBottom: `1px solid ${theme.cardBorder}`,
        }}
        className="relative w-full overflow-hidden shrink-0 bg-neutral-200"
      >
        <img
          src={resolveAssetUrl(poster.photoUrl)}
          alt={poster.photoAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
        />
      </div>

      {/* Role Title & Structured Metadata Band */}
      <section
        style={{
          backgroundColor: isRadin ? theme.surfaceBg : '#FFFFFF',
          borderBottom: `1px solid ${theme.cardBorder}`,
        }}
        className="px-7 pt-3.5 pb-3 shrink-0"
      >
        <div
          style={{ color: theme.accent }}
          className="text-[10.5px] font-bold uppercase tracking-[0.14em]"
        >
          {poster.kicker}
        </div>
        <h2
          style={{ color: theme.ink }}
          className="font-display text-[27px] font-bold tracking-tight leading-[1.14] mt-1"
        >
          {poster.positionTitle}
        </h2>

        {/* Clean Unboxed Fact Grid */}
        <div
          style={{ borderColor: theme.cardBorder }}
          className="grid grid-cols-12 gap-x-5 gap-y-2 mt-2.5 pt-2.5 border-t"
        >
          {poster.facts.map((fact, idx) => {
            const spanClass =
              poster.facts.length === 3
                ? idx === 0
                  ? 'col-span-7'
                  : idx === 1
                  ? 'col-span-5'
                  : 'col-span-12 pt-1.5 border-t'
                : idx === 0
                ? 'col-span-5'
                : 'col-span-7';

            return (
              <div
                key={fact.label}
                style={{ borderColor: theme.cardBorder }}
                className={spanClass}
              >
                <div
                  style={{ color: theme.inkMuted }}
                  className="text-[10px] font-semibold uppercase tracking-[0.08em]"
                >
                  {fact.label}
                </div>
                <div
                  style={{ color: theme.ink }}
                  className="text-[12px] font-semibold leading-snug mt-0.5"
                >
                  {fact.value}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Qualifications List */}
      <section
        style={{ backgroundColor: '#FFFFFF' }}
        className="flex-1 px-7 py-3.5 flex flex-col justify-start min-h-0"
      >
        <div className="flex items-center justify-between mb-2">
          <span
            style={{ color: theme.inkMuted }}
            className="text-[10.5px] font-bold uppercase tracking-[0.12em]"
          >
            Kualifikasi
          </span>
          <span
            style={{ color: theme.inkMuted }}
            className="font-mono-code text-[10.5px] font-medium"
          >
            {String(poster.requirements.length).padStart(2, '0')} Poin
          </span>
        </div>

        <ol className={isDenseList ? 'space-y-1.5' : 'space-y-2.5'}>
          {poster.requirements.map((item, index) => (
            <li
              key={item}
              className="flex items-start gap-2.5"
            >
              <span
                style={{
                  color: isRadin ? theme.accent : theme.warmAccent,
                }}
                className="font-mono-code text-[11px] font-semibold leading-[1.45] shrink-0 pt-[1px]"
              >
                {String(index + 1).padStart(2, '0')}.
              </span>
              <span
                style={{ color: theme.ink }}
                className={`${
                  isDenseList ? 'text-[12px] leading-[1.38]' : 'text-[13px] leading-[1.45]'
                } font-normal tracking-[0.008em]`}
              >
                {item}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Bottom Application Dock & Genuine QR Code */}
      <footer
        style={{
          backgroundColor: theme.dockBg,
          borderTop: `3px solid ${isRadin ? theme.warmAccent : theme.accent}`,
        }}
        className="mt-auto px-7 py-3.5 flex items-center justify-between gap-5 shrink-0"
      >
        <div className="min-w-0 flex-1">
          <div
            style={{ color: theme.dockMuted }}
            className="text-[10px] font-semibold uppercase tracking-[0.12em]"
          >
            Pendaftaran Online
          </div>
          <div
            style={{ color: theme.dockText }}
            className="font-display text-[15.5px] font-semibold leading-snug mt-0.5"
          >
            Scan QR Code untuk melamar
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span
              style={{
                color: '#FFFFFF',
                borderBottom: `1.5px solid ${isRadin ? '#3FA877' : '#38BDF8'}`,
              }}
              className="font-mono-code text-[13px] font-semibold pb-0.5"
            >
              {poster.applyUrl}
            </span>
          </div>
        </div>

        {/* High-Contrast Unmodified QR Box */}
        <div
          style={{
            width: '86px',
            height: '86px',
            backgroundColor: '#FFFFFF',
          }}
          className="p-1.5 rounded-md shrink-0 flex items-center justify-center shadow-sm"
        >
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`QR Code pendaftaran ${poster.applyUrl}`}
              className="w-full h-full object-contain block"
            />
          ) : (
            <div className="w-full h-full bg-neutral-100 animate-pulse rounded-sm" />
          )}
        </div>
      </footer>
    </div>
  );
};

interface ScaledPosterFrameProps {
  poster: JobPosterSpec;
  qrDataUrl: string;
  exportRef?: React.RefObject<HTMLDivElement | null>;
  maxWidth?: number;
}

export const ScaledPosterFrame: React.FC<ScaledPosterFrameProps> = ({
  poster,
  qrDataUrl,
  exportRef,
  maxWidth = 540,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const availableWidth = node.clientWidth;
      if (availableWidth > 0) {
        const nextScale = Math.min(availableWidth, maxWidth) / POSTER_WIDTH;
        setScale(nextScale);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, [maxWidth]);

  return (
    <div
      ref={containerRef}
      className="w-full flex justify-center"
    >
      <div
        style={{
          width: `${Math.round(POSTER_WIDTH * scale)}px`,
          height: `${Math.round(POSTER_HEIGHT * scale)}px`,
        }}
        className="relative overflow-hidden rounded-lg shadow-[0_12px_32px_rgba(22,24,26,0.08)]"
      >
        <div
          style={{
            width: `${POSTER_WIDTH}px`,
            height: `${POSTER_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <RecruitmentPoster
            poster={poster}
            qrDataUrl={qrDataUrl}
            posterRef={exportRef}
          />
        </div>
      </div>
    </div>
  );
};
