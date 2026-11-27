export type CompanyId = 'radin' | 'mitra';

export interface CompanyTheme {
  id: CompanyId;
  legalName: string;
  brandLabel: string;
  referenceUrl: string;
  logoPath: string;
  logoAlt: string;
  logoOnDark: boolean;
  headerBg: string;
  headerText: string;
  headerMuted: string;
  headerAccentRule: string;
  surfaceBg: string;
  surfaceTint: string;
  cardBorder: string;
  ink: string;
  inkMuted: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  warmAccent: string;
  dockBg: string;
  dockText: string;
  dockMuted: string;
  qrAccentHex: string;
}

export interface PosterDetailFact {
  label: string;
  value: string;
}

export interface JobPosterSpec {
  id: string;
  companyId: CompanyId;
  positionTitle: string;
  kicker: string;
  placement: string;
  schedule?: string;
  benefits?: string[];
  facts: PosterDetailFact[];
  requirements: string[];
  applyUrl: string;
  applyDisplayUrl: string;
  photoUrl: string;
  photoAlt: string;
  filenameSlug: string;
}

export const APPLY_URL = 'https://bit.ly/hrm-apply';
export const APPLY_DISPLAY_URL = 'bit.ly/hrm-apply';

export const COMPANY_THEMES: Record<CompanyId, CompanyTheme> = {
  radin: {
    id: 'radin',
    legalName: 'PT. Radin Mitra Lestari',
    brandLabel: 'ReHolz',
    referenceUrl: 'https://hrmbm.github.io/Radin',
    logoPath: '/logos/reholz-logo-green.png',
    logoAlt: 'Logo resmi ReHolz — PT. Radin Mitra Lestari',
    logoOnDark: false,
    headerBg: '#FFFFFF',
    headerText: '#1E2B23',
    headerMuted: '#5E6E63',
    headerAccentRule: '#007850',
    surfaceBg: '#F4FAF6',
    surfaceTint: '#E6F2E9',
    cardBorder: '#DCE7DE',
    ink: '#1E2B23',
    inkMuted: '#5E6E63',
    accent: '#007850',
    accentDark: '#004C33',
    accentSoft: '#D8EBDE',
    warmAccent: '#B77932',
    dockBg: '#004C33',
    dockText: '#FFFFFF',
    dockMuted: '#D8EBDE',
    qrAccentHex: '#003D29',
  },
  mitra: {
    id: 'mitra',
    legalName: 'PT. Mitra Binamandiri Makmur',
    brandLabel: 'MITRA',
    referenceUrl: 'https://hrmbm.github.io/testing',
    logoPath: '/logos/logo-mitra.png',
    logoAlt: 'Logo resmi PT. Mitra Binamandiri Makmur',
    logoOnDark: true,
    headerBg: '#094552',
    headerText: '#FFFFFF',
    headerMuted: '#CBE4E8',
    headerAccentRule: '#C2591B',
    surfaceBg: '#FFFFFF',
    surfaceTint: '#EEF7F8',
    cardBorder: '#E4E0D8',
    ink: '#16181a',
    inkMuted: '#666b73',
    accent: '#0d5c6b',
    accentDark: '#094552',
    accentSoft: '#eef7f8',
    warmAccent: '#c2591b',
    dockBg: '#16181a',
    dockText: '#FFFFFF',
    dockMuted: '#D1D5DB',
    qrAccentHex: '#16181a',
  },
};

export const JOB_POSTERS: JobPosterSpec[] = [
  {
    id: 'radin-office-boy',
    companyId: 'radin',
    positionTitle: 'Office Boy',
    kicker: 'Lowongan Kerja',
    placement: 'Surabaya Barat (Ruko Villa Bukit Mas)',
    schedule: '07.00 – 14.00 WIB',
    benefits: ['Gaji Bulanan', 'Uang Makan', 'BPJS'],
    facts: [
      { label: 'Penempatan', value: 'Surabaya Barat (Ruko Villa Bukit Mas)' },
      { label: 'Jam Kerja', value: '07.00 – 14.00 WIB' },
      { label: 'Benefit', value: 'Gaji Bulanan · Uang Makan · BPJS' },
    ],
    requirements: [
      'Bisa memahami instruksi dengan baik',
      'Lulusan tidak diutamakan',
      'Pernah menjadi cleaning service / office boy menjadi nilai tambah',
      'Rajin & cekatan',
    ],
    applyUrl: APPLY_URL,
    applyDisplayUrl: APPLY_DISPLAY_URL,
    photoUrl: '/src/assets/images/poster_office_architectural_1795761144586.jpg',
    photoAlt: 'Interior kantor arsitektural PT. Radin Mitra Lestari',
    filenameSlug: 'lowongan-pt-radin-mitra-lestari-office-boy',
  },
  {
    id: 'mitra-maintenance-ac',
    companyId: 'mitra',
    positionTitle: 'Maintenance & Teknisi AC',
    kicker: 'Lowongan Kerja',
    placement: 'Gempol, Pasuruan',
    facts: [
      { label: 'Penempatan', value: 'Gempol, Pasuruan' },
      { label: 'Bidang', value: 'Maintenance Mesin, AC & Kelistrikan' },
    ],
    requirements: [
      'Laki-laki',
      'Maksimal 45 Tahun',
      'Pendidikan minimal SMK / Sederajat',
      'Diutamakan punya pengalaman sebagai Maintenance (Perbaikan mesin, AC, Kelistrikan)',
      'Punya pengalaman di bidang Furniture / Mebel menjadi nilai tambah',
      'Terbiasa ritme bekerja dengan target terukur',
    ],
    applyUrl: APPLY_URL,
    applyDisplayUrl: APPLY_DISPLAY_URL,
    photoUrl: '/src/assets/images/poster_maintenance_hvac_1795761144950.jpg',
    photoAlt: 'Area teknis maintenance utilitas dan peralatan HVAC industri',
    filenameSlug: 'lowongan-pt-mitra-binamandiri-makmur-maintenance-teknisi-ac',
  },
  {
    id: 'mitra-operator-cnc',
    companyId: 'mitra',
    positionTitle: 'Operator CNC',
    kicker: 'Lowongan Kerja',
    placement: 'Gempol, Pasuruan',
    facts: [
      { label: 'Penempatan', value: 'Gempol, Pasuruan' },
      { label: 'Bidang', value: 'Operasional Mesin CNC Bubut / Milling' },
    ],
    requirements: [
      'Laki-laki',
      'Usia maksimal 45 Tahun',
      'Lulusan Teknik (Fresh graduate dipersilakan)',
      'Pernah mengoperasikan Mesin CNC Bubut / Milling & memahami gambar teknik',
      'Memahami cara mengoperasikan CNC dengan baik',
      'Tidak diperlukan keahlian programming CNC',
    ],
    applyUrl: APPLY_URL,
    applyDisplayUrl: APPLY_DISPLAY_URL,
    photoUrl: '/src/assets/images/poster_cnc_precision_1795761145382.jpg',
    photoAlt: 'Mesin CNC presisi tinggi di lingkungan manufaktur modern',
    filenameSlug: 'lowongan-pt-mitra-binamandiri-makmur-operator-cnc',
  },
  {
    id: 'mitra-operator-spindel',
    companyId: 'mitra',
    positionTitle: 'Operator Spindel',
    kicker: 'Lowongan Kerja',
    placement: 'Gempol, Pasuruan',
    facts: [
      { label: 'Penempatan', value: 'Gempol, Pasuruan' },
      { label: 'Bidang', value: 'Operasional Mesin Spindel Kayu / Potong' },
    ],
    requirements: [
      'Laki-laki',
      'Usia maksimal 45 Tahun',
      'Lulusan tidak diutamakan',
      'Wajib punya pengalaman bekerja sebagai Operator Mesin Spindel Kayu ataupun Potong',
    ],
    applyUrl: APPLY_URL,
    applyDisplayUrl: APPLY_DISPLAY_URL,
    photoUrl: '/src/assets/images/poster_wood_spindle_1795761145404.jpg',
    photoAlt: 'Mesin spindel kayu di bengkel manufaktur furnitur',
    filenameSlug: 'lowongan-pt-mitra-binamandiri-makmur-operator-spindel',
  },
];

export type FilterScope = 'all' | CompanyId;

export function filterPostersByCompany(
  posters: JobPosterSpec[],
  scope: FilterScope
): JobPosterSpec[] {
  if (scope === 'all') {
    return posters;
  }
  return posters.filter((poster) => poster.companyId === scope);
}

export function getExportFilename(poster: JobPosterSpec): string {
  return `${poster.filenameSlug}.png`;
}
