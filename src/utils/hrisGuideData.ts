export const HRIS_BOARD_CATEGORY = 'Papan Pengumuman HRIS';
export const HRIS_BOARD_AUDIENCE = 'Seluruh Karyawan';
export const HRIS_PLATFORM_LABEL = 'Mekari Talenta';

export type HrisAreaKey =
  | 'area1'
  | 'area2'
  | 'area3'
  | 'area4'
  | 'areaSekitar'
  | 'areaLain';

export interface HrisAreaColumn {
  key: HrisAreaKey;
  label: string;
}

export const HRIS_AREA_COLUMNS: HrisAreaColumn[] = [
  { key: 'area1', label: 'Area 1' },
  { key: 'area2', label: 'Area 2' },
  { key: 'area3', label: 'Area 3' },
  { key: 'area4', label: 'Area 4' },
  { key: 'areaSekitar', label: 'Area Sekitar' },
  { key: 'areaLain', label: 'Area Lain' },
];

export type HrisDepartmentId = 'mo' | 'ci';

export interface HrisRoleRow {
  id: string;
  title: string;
  subtitle?: string;
  areas: Record<HrisAreaKey, boolean>;
}

export interface HrisDepartmentGroup {
  id: HrisDepartmentId;
  name: string;
  roles: HrisRoleRow[];
}

export const HRIS_DEPARTMENTS: HrisDepartmentGroup[] = [
  {
    id: 'mo',
    name: 'Marketing & Operation',
    roles: [
      {
        id: 'mo-manager',
        title: 'Marketing & Operation Manager',
        areas: {
          area1: false,
          area2: false,
          area3: false,
          area4: false,
          areaSekitar: true,
          areaLain: true,
        },
      },
      {
        id: 'staff-mo',
        title: 'Staff MO',
        subtitle:
          '(Cost Estimator, R&D, Product Specifier, General Admin, Digital Marketing)',
        areas: {
          area1: false,
          area2: false,
          area3: false,
          area4: false,
          areaSekitar: true,
          areaLain: true,
        },
      },
      {
        id: 'sales-manager',
        title: 'Sales Manager',
        areas: {
          area1: false,
          area2: false,
          area3: false,
          area4: false,
          areaSekitar: true,
          areaLain: true,
        },
      },
      {
        id: 'sales-consultant',
        title: 'Sales Consultant',
        areas: {
          area1: false,
          area2: false,
          area3: false,
          area4: false,
          areaSekitar: true,
          areaLain: true,
        },
      },
    ],
  },
  {
    id: 'ci',
    name: 'Construction & Instalation',
    roles: [
      {
        id: 'project-manager',
        title: 'Project Manager',
        areas: {
          area1: true,
          area2: true,
          area3: true,
          area4: true,
          areaSekitar: true,
          areaLain: false,
        },
      },
      {
        id: 'site-manager',
        title: 'Site Manager',
        areas: {
          area1: true,
          area2: true,
          area3: true,
          area4: true,
          areaSekitar: true,
          areaLain: false,
        },
      },
      {
        id: 'site-supervisor',
        title: 'Site Supervisor',
        areas: {
          area1: true,
          area2: true,
          area3: true,
          area4: true,
          areaSekitar: true,
          areaLain: false,
        },
      },
      {
        id: 'staff-ci',
        title: 'Staff CI',
        subtitle: '(R&D, General Admin Project)',
        areas: {
          area1: false,
          area2: false,
          area3: false,
          area4: false,
          areaSekitar: true,
          areaLain: true,
        },
      },
    ],
  },
];

export interface HrisAreaDefinition {
  code: string;
  lines: string[];
}

export const HRIS_AREA_DEFINITIONS: HrisAreaDefinition[] = [
  { code: 'Area 1', lines: ['Jatim, Jateng'] },
  { code: 'Area 2', lines: ['Jabar'] },
  { code: 'Area 3', lines: ['Jakarta, Bali'] },
  { code: 'Area 4', lines: ['Luar Pulau lain'] },
  {
    code: 'Area Sekitar',
    lines: [
      'Area sekitar kantor Surabaya / Jakarta / Pasuruan (Construction & Instalation)',
      'Semua Area kerja kecuali dalam penugasan khusus (Sales Consultant & Tim Hybrid)',
    ],
  },
  { code: 'Area Lain', lines: ['Area penugasan khusus'] },
];

export type AttendanceCategory =
  | 'all'
  | 'kantor'
  | 'dinas'
  | 'standby'
  | 'piket'
  | 'sakit';

export interface HrisAttendanceCode {
  code: string;
  definition: string;
  category: Exclude<AttendanceCategory, 'all'>;
}

export const HRIS_ATTENDANCE_CATEGORY_LABELS: {
  id: AttendanceCategory;
  label: string;
}[] = [
  { id: 'all', label: 'Semua Kode (22)' },
  { id: 'kantor', label: 'Hadir Kantor' },
  { id: 'dinas', label: 'Dinas Luar (DL)' },
  { id: 'standby', label: 'Standby (SDL)' },
  { id: 'piket', label: 'Piket (P)' },
  { id: 'sakit', label: 'Sakit DL (SDR)' },
];

export const HRIS_ATTENDANCE_CODES: HrisAttendanceCode[] = [
  {
    code: 'H',
    definition: 'Hadir (Kantor / Area Sekitar)',
    category: 'kantor',
  },
  { code: 'DL1', definition: 'Dinas Luar Area 1', category: 'dinas' },
  { code: 'DL2', definition: 'Dinas Luar Area 2', category: 'dinas' },
  { code: 'DL3', definition: 'Dinas Luar Area 3', category: 'dinas' },
  { code: 'DL4', definition: 'Dinas Luar Area 4', category: 'dinas' },
  { code: 'DLL', definition: 'Dinas Luar Area Lain', category: 'dinas' },
  {
    code: 'SDL1',
    definition: 'Standby (tidak pulang ketika day off) saat Dinas Luar di Area 1',
    category: 'standby',
  },
  {
    code: 'SDL2',
    definition: 'Standby (tidak pulang ketika day off) saat Dinas Luar di Area 2',
    category: 'standby',
  },
  {
    code: 'SDL3',
    definition: 'Standby (tidak pulang ketika day off) saat Dinas Luar di Area 3',
    category: 'standby',
  },
  {
    code: 'SDL4',
    definition: 'Standby (tidak pulang ketika day off) saat Dinas Luar di Area 4',
    category: 'standby',
  },
  {
    code: 'SDLL',
    definition: 'Standby (tidak pulang ketika day off) saat Dinas Luar di Area Lain',
    category: 'standby',
  },
  {
    code: 'P',
    definition: 'Piket (Kantor / Area Sekitar)',
    category: 'piket',
  },
  { code: 'P1', definition: 'Piket Dinas Luar Area 1', category: 'piket' },
  { code: 'P2', definition: 'Piket Dinas Luar Area 2', category: 'piket' },
  { code: 'P3', definition: 'Piket Dinas Luar Area 3', category: 'piket' },
  { code: 'P4', definition: 'Piket Dinas Luar Area 4', category: 'piket' },
  { code: 'PL', definition: 'Piket Dinas Luar Area Lain', category: 'piket' },
  {
    code: 'SDR-DL1',
    definition: 'Sakit dengan surat dokter saat sedang Dinas Luar di Area 1',
    category: 'sakit',
  },
  {
    code: 'SDR-DL2',
    definition: 'Sakit dengan surat dokter saat sedang Dinas Luar di Area 2',
    category: 'sakit',
  },
  {
    code: 'SDR-DL3',
    definition: 'Sakit dengan surat dokter saat sedang Dinas Luar di Area 3',
    category: 'sakit',
  },
  {
    code: 'SDR-DL4',
    definition: 'Sakit dengan surat dokter saat sedang Dinas Luar di Area 4',
    category: 'sakit',
  },
  {
    code: 'SDR-DLL',
    definition: 'Sakit dengan surat dokter saat sedang Dinas Luar di Area Lain',
    category: 'sakit',
  },
];

export const HRIS_TIME_OFF_NOTE = {
  code: 'Kode Time Off',
  definition: 'Sama dengan Mekari Talenta',
};

export function filterHrisDepartments(
  departments: HrisDepartmentGroup[],
  departmentFilter: 'all' | HrisDepartmentId,
  query: string
): HrisDepartmentGroup[] {
  const normalized = query.trim().toLowerCase();
  return departments
    .filter(
      (dept) => departmentFilter === 'all' || dept.id === departmentFilter
    )
    .map((dept) => {
      if (!normalized) return dept;
      const deptMatches = dept.name.toLowerCase().includes(normalized);
      if (deptMatches) return dept;
      return {
        ...dept,
        roles: dept.roles.filter(
          (role) =>
            role.title.toLowerCase().includes(normalized) ||
            (role.subtitle?.toLowerCase().includes(normalized) ?? false)
        ),
      };
    })
    .filter((dept) => dept.roles.length > 0);
}

export function filterHrisAttendanceCodes(
  codes: HrisAttendanceCode[],
  category: AttendanceCategory,
  query: string
): HrisAttendanceCode[] {
  const normalized = query.trim().toLowerCase();
  return codes.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      item.code.toLowerCase().includes(normalized) ||
      item.definition.toLowerCase().includes(normalized)
    );
  });
}

export function getHrisGuideExportBaseName(): string {
  return 'panduan-hris-reholz-kode-area-attendance';
}

export function getHrisGuidePdfFilename(): string {
  return `${getHrisGuideExportBaseName()}.pdf`;
}

export function getHrisGuideXlsxFilename(): string {
  return `${getHrisGuideExportBaseName()}.xlsx`;
}

export function getHrisGuidePngFilename(): string {
  return `${getHrisGuideExportBaseName()}.png`;
}
