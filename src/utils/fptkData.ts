import { CompanyId } from './posterData';

export const FPTK_DOCUMENT_NUMBER = 'FRM-HRD-FPTK-001';

export type RequestReasonType = 'replacement' | 'addition' | '';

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
  reasonType: RequestReasonType;
  reasonDetail: string;
  salaryRange: string;
  city: string;
  signDate: string;
  signerApplicantName: string;
  signerApplicantTitle: string;
  signerSupervisorName: string;
  signerSupervisorTitle: string;
  signerHrName: string;
  signerHrTitle: string;
}

export interface FptkPreset {
  id: string;
  label: string;
  state: FptkFormState;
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
    reasonType: '',
    reasonDetail: '',
    salaryRange: '',
    city: '',
    signDate: '',
    signerApplicantName: '',
    signerApplicantTitle: 'Kabag ....',
    signerSupervisorName: '',
    signerSupervisorTitle: 'Ka. Dept ....',
    signerHrName: '',
    signerHrTitle: 'Ka Dept. HR & GA',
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
      reasonType: 'addition',
      reasonDetail:
        'Penambahan personel kebersihan dan dukungan operasional untuk kantor area Ruko Villa Bukit Mas, Surabaya Barat.',
      salaryRange: 'Sesuai standar perusahaan + Uang Makan + BPJS',
      city: 'Surabaya',
      signDate: '27 November 2026',
      signerApplicantName: 'Hendra Wijaya',
      signerApplicantTitle: 'Kabag General Affairs',
      signerSupervisorName: 'Budi Santoso',
      signerSupervisorTitle: 'Ka. Dept Operasional',
      signerHrName: 'Rina Kusuma',
      signerHrTitle: 'Ka Dept. HR & GA',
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
      reasonType: 'replacement',
      reasonDetail:
        'Menggantikan teknisi maintenance sebelumnya yang habis masa kontrak pada unit produksi Gempol.',
      salaryRange: 'UMK Pasuruan – Negosiasi sesuai kompetensi',
      city: 'Pasuruan',
      signDate: '27 November 2026',
      signerApplicantName: 'Agus Setiawan',
      signerApplicantTitle: 'Kabag Maintenance',
      signerSupervisorName: 'Darmawan Putra',
      signerSupervisorTitle: 'Ka. Dept Produksi',
      signerHrName: 'Siti Rahmawati',
      signerHrTitle: 'Ka Dept. HR & GA',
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
      reasonType: 'addition',
      reasonDetail:
        'Penambahan operator untuk mendukung peningkatan kapasitas lini CNC di pabrik Gempol, Pasuruan.',
      salaryRange: 'UMK Pasuruan – Sesuai pengalaman',
      city: 'Pasuruan',
      signDate: '27 November 2026',
      signerApplicantName: 'Slamet Riyadi',
      signerApplicantTitle: 'Kabag Machining',
      signerSupervisorName: 'Darmawan Putra',
      signerSupervisorTitle: 'Ka. Dept Produksi',
      signerHrName: 'Siti Rahmawati',
      signerHrTitle: 'Ka Dept. HR & GA',
    },
  },
];

export function formatSignatureDateLine(city: string, signDate: string): string {
  const cleanCity = city.trim() || '...........................';
  const cleanDate = signDate.trim() || '....................................';
  return `${cleanCity}, ${cleanDate}`;
}

export function getFptkExportFilename(state: FptkFormState): string {
  const companySlug = state.companyId === 'radin' ? 'reholz' : 'mitra';
  const positionPart = state.positionNeeded
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const suffix = positionPart ? `-${positionPart}` : '-blanko';
  return `frm-hrd-fptk-001-${companySlug}${suffix}.png`;
}
