import { COMPANY_THEMES, CompanyId } from './posterData';

export const FPTK_DOCUMENT_NUMBER = 'FRM-HRD-FPTK-001';

export type RequestDetailOption =
  | 'replacement'
  | 'addition'
  | 'company'
  | 'outsourcing';

export function getRequestDetailOptions(companyId: CompanyId): {
  id: RequestDetailOption;
  label: string;
}[] {
  return [
    { id: 'replacement', label: 'Menggantikan Tenaga Kerja yang Berhenti' },
    { id: 'addition', label: 'Penambahan Tenaga Kerja Baru' },
    { id: 'company', label: COMPANY_THEMES[companyId].legalName },
    { id: 'outsourcing', label: 'Alih Daya (Outsourcing)' },
  ];
}

export interface FptkFormState {
  companyId: CompanyId;
  documentNumber: string;
  revision: string;
  requesterName: string;
  requesterRole: string;
  department: string;
  positionNeeded: string;
  dateNeeded: string;
  jobDescription: string;
  education: string;
  major: string;
  experienceYears: string;
  otherQualifications: string;
  requestDetails: RequestDetailOption[];
  city: string;
  signDate: string;
  signerApplicantName: string;
  signerApplicantTitle: string;
  signerReceiverName: string;
  signerReceiverTitle: string;
}

export interface FptkPreset {
  id: string;
  label: string;
  state: FptkFormState;
}

export function toggleRequestDetail(
  current: RequestDetailOption[],
  option: RequestDetailOption
): RequestDetailOption[] {
  return current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
}

export function createBlankFptkState(companyId: CompanyId = 'radin'): FptkFormState {
  return {
    companyId,
    documentNumber: FPTK_DOCUMENT_NUMBER,
    revision: '00',
    requesterName: '',
    requesterRole: '',
    department: '',
    positionNeeded: '',
    dateNeeded: '',
    jobDescription: '',
    education: '',
    major: '',
    experienceYears: '',
    otherQualifications: '',
    requestDetails: [],
    city: '',
    signDate: '',
    signerApplicantName: '',
    signerApplicantTitle: '',
    signerReceiverName: '',
    signerReceiverTitle: 'Bagian Kepegawaian',
  };
}

export const FPTK_PRESETS: FptkPreset[] = [
  {
    id: 'preset-radin-ob',
    label: 'Contoh: Office Boy (ReHolz)',
    state: {
      companyId: 'radin',
      documentNumber: FPTK_DOCUMENT_NUMBER,
      revision: '00',
      requesterName: 'Hendra Wijaya',
      requesterRole: 'Kabag General Affairs',
      department: 'General Affairs & Operasional',
      positionNeeded: 'Office Boy (Penempatan Surabaya Barat — Ruko Villa Bukit Mas)',
      dateNeeded: '01 Desember 2026',
      jobDescription:
        '1. Menjaga kebersihan ruang kerja, ruang rapat, lobby, dan area pantry kantor.\n' +
        '2. Menyiapkan kebutuhan konsumsi dan perlengkapan tamu maupun rapat harian.\n' +
        '3. Membantu pengiriman dokumen internal dan operasional harian pukul 07.00 – 14.00 WIB.',
      education: 'Tidak diutamakan',
      major: 'Semua Jurusan',
      experienceYears: '1',
      otherQualifications:
        '- Dapat memahami instruksi kerja dengan baik.\n' +
        '- Pernah bekerja sebagai cleaning service / office boy menjadi nilai tambah.\n' +
        '- Rajin, jujur, rapi, dan cekatan.',
      requestDetails: ['addition', 'company'],
      city: 'Surabaya',
      signDate: '27 November 2026',
      signerApplicantName: 'Hendra Wijaya',
      signerApplicantTitle: '',
      signerReceiverName: 'Rina Kusuma',
      signerReceiverTitle: 'Bagian Kepegawaian',
    },
  },
  {
    id: 'preset-mitra-maintenance',
    label: 'Contoh: Maintenance & Teknisi AC (Mitra)',
    state: {
      companyId: 'mitra',
      documentNumber: FPTK_DOCUMENT_NUMBER,
      revision: '00',
      requesterName: 'Agus Setiawan',
      requesterRole: 'Kabag Maintenance',
      department: 'Engineering & Maintenance',
      positionNeeded: 'Maintenance & Teknisi AC (Gempol, Pasuruan)',
      dateNeeded: '05 Desember 2026',
      jobDescription:
        '1. Melakukan perawatan preventif dan perbaikan mesin produksi furnitur.\n' +
        '2. Menangani instalasi, servis berkala, dan troubleshooting unit AC pabrik & kantor.\n' +
        '3. Memeriksa dan memperbaiki jaringan kelistrikan area produksi sesuai target kerja.',
      education: 'Minimal SMK / Sederajat',
      major: 'Teknik Mesin / Listrik / Pendingin (HVAC)',
      experienceYears: '2',
      otherQualifications:
        '- Laki-laki, usia maksimal 45 tahun.\n' +
        '- Diutamakan berpengalaman di bidang Maintenance (mesin, AC, kelistrikan).\n' +
        '- Pengalaman di industri Furniture / Mebel menjadi nilai tambah.\n' +
        '- Terbiasa bekerja dengan ritme target terukur.',
      requestDetails: ['replacement', 'company'],
      city: 'Pasuruan',
      signDate: '27 November 2026',
      signerApplicantName: 'Agus Setiawan',
      signerApplicantTitle: '',
      signerReceiverName: 'Siti Rahmawati',
      signerReceiverTitle: 'Bagian Kepegawaian',
    },
  },
  {
    id: 'preset-mitra-cnc',
    label: 'Contoh: Operator CNC (Mitra)',
    state: {
      companyId: 'mitra',
      documentNumber: FPTK_DOCUMENT_NUMBER,
      revision: '00',
      requesterName: 'Slamet Riyadi',
      requesterRole: 'Kabag Machining',
      department: 'Produksi & Machining',
      positionNeeded: 'Operator CNC (Gempol, Pasuruan)',
      dateNeeded: '05 Desember 2026',
      jobDescription:
        '1. Mengoperasikan mesin CNC Bubut / Milling sesuai gambar teknik produksi.\n' +
        '2. Melakukan pengecekan dimensi dan kualitas hasil pemotongan/pembubutan.\n' +
        '3. Menjaga kebersihan serta kesiapan alat bantu kerja mesin CNC.',
      education: 'Lulusan Teknik (Fresh graduate dipersilakan)',
      major: 'Teknik Mesin / Pemesinan',
      experienceYears: '0 – 1',
      otherQualifications:
        '- Laki-laki, usia maksimal 45 tahun.\n' +
        '- Pernah mengoperasikan Mesin CNC Bubut / Milling dan memahami gambar teknik.\n' +
        '- Memahami cara mengoperasikan CNC dengan baik.\n' +
        '- Tidak diperlukan keahlian programming CNC.',
      requestDetails: ['addition', 'company'],
      city: 'Pasuruan',
      signDate: '27 November 2026',
      signerApplicantName: 'Slamet Riyadi',
      signerApplicantTitle: '',
      signerReceiverName: 'Siti Rahmawati',
      signerReceiverTitle: 'Bagian Kepegawaian',
    },
  },
];

export function formatSignatureDateLine(city: string, signDate: string): string {
  const cleanCity = city.trim() || '...........................';
  const cleanDate = signDate.trim() || '....................................';
  return `${cleanCity}, ${cleanDate}`;
}

export function getFptkExportBaseName(state: FptkFormState): string {
  const companySlug = state.companyId === 'radin' ? 'reholz' : 'mitra';
  const positionPart = state.positionNeeded
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const suffix = positionPart ? `-${positionPart}` : '-blanko';
  return `frm-hrd-fptk-001-${companySlug}${suffix}`;
}

export function getFptkExportFilename(state: FptkFormState): string {
  return `${getFptkExportBaseName(state)}.png`;
}

export function getFptkPdfFilename(state: FptkFormState): string {
  return `${getFptkExportBaseName(state)}.pdf`;
}

export function getFptkXlsxFilename(state: FptkFormState): string {
  return `${getFptkExportBaseName(state)}.xlsx`;
}
