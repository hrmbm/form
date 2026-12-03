import ExcelJS from 'exceljs';
import { COMPANY_THEMES } from './posterData';
import { resolveAssetUrl } from './assetUrl';
import {
  FptkFormState,
  formatSignatureDateLine,
  getFptkXlsxFilename,
  getRequestDetailOptions,
} from './fptkData';

const DARK_BORDER_ARGB = 'FF26292E';
const SUBTLE_BORDER_ARGB = 'FF525860';
const INK_ARGB = 'FF16181A';
const LABEL_INK_ARGB = 'FF35393E';
const MUTED_INK_ARGB = 'FF525860';
const PLACEHOLDER_ARGB = 'FF9CA3AF';
const LABEL_BG_ARGB = 'FFFAF9F6';
const META_LABEL_BG_ARGB = 'FFF4F3EF';
const WHITE_ARGB = 'FFFFFFFF';

function toArgb(hex: string): string {
  return `FF${hex.replace('#', '').toUpperCase()}`;
}

const THIN_DARK: Partial<ExcelJS.Border> = {
  style: 'thin',
  color: { argb: DARK_BORDER_ARGB },
};

function applyBorderToRange(
  ws: ExcelJS.Worksheet,
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number,
  options: {
    top?: Partial<ExcelJS.Border>;
    bottom?: Partial<ExcelJS.Border>;
    left?: Partial<ExcelJS.Border>;
    right?: Partial<ExcelJS.Border>;
  }
) {
  for (let r = startRow; r <= endRow; r += 1) {
    for (let c = startCol; c <= endCol; c += 1) {
      const cell = ws.getCell(r, c);
      const next: Partial<ExcelJS.Borders> = { ...(cell.border || {}) };
      if (r === startRow && options.top) next.top = options.top;
      if (r === endRow && options.bottom) next.bottom = options.bottom;
      if (c === startCol && options.left) next.left = options.left;
      if (c === endCol && options.right) next.right = options.right;
      cell.border = next;
    }
  }
}

function setFieldCellValue(
  cell: ExcelJS.Cell,
  value: string,
  placeholder: string,
  extraSuffix?: string
) {
  const clean = value.trim();
  if (clean) {
    cell.value = extraSuffix ? `${clean}   ${extraSuffix}` : clean;
    cell.font = {
      name: 'Calibri',
      size: 10,
      bold: false,
      color: { argb: INK_ARGB },
    };
  } else if (extraSuffix) {
    cell.value = {
      richText: [
        {
          text: placeholder,
          font: {
            name: 'Calibri',
            size: 10,
            color: { argb: PLACEHOLDER_ARGB },
          },
        },
        {
          text: `   ${extraSuffix}`,
          font: {
            name: 'Calibri',
            size: 10,
            color: { argb: LABEL_INK_ARGB },
          },
        },
      ],
    };
  } else {
    cell.value = placeholder;
    cell.font = {
      name: 'Calibri',
      size: 10,
      color: { argb: PLACEHOLDER_ARGB },
    };
  }
}

function estimateWrappedLineCount(text: string, approxCharsPerLine: number): number {
  const lines = text.split('\n');
  let total = 0;
  for (const line of lines) {
    total += Math.max(1, Math.ceil(line.length / approxCharsPerLine));
  }
  return Math.max(1, total);
}

export interface EmbeddedLogoAsset {
  base64: string;
  widthPx: number;
  heightPx: number;
}

export function buildFptkWorkbook(
  data: FptkFormState,
  logo?: EmbeddedLogoAsset
): ExcelJS.Workbook {
  const theme = COMPANY_THEMES[data.companyId];
  const isRadin = data.companyId === 'radin';

  const accentArgb = toArgb(theme.accent);
  const accentDarkArgb = toArgb(theme.accentDark);
  const sectionBgArgb = isRadin ? 'FFE6F2E9' : 'FFEEF7F8';
  const logoCellBgArgb = isRadin ? WHITE_ARGB : 'FF094552';
  const logoTextArgb = isRadin ? 'FF1E2B23' : WHITE_ARGB;

  const workbook = new ExcelJS.Workbook();
  workbook.creator = theme.legalName;
  workbook.created = new Date();

  const ws = workbook.addWorksheet('FPTK', {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 9, // A4
      orientation: 'portrait',
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      horizontalCentered: true,
      verticalCentered: false,
      margins: {
        left: 0.35,
        right: 0.35,
        top: 0.32,
        bottom: 0.32,
        header: 0.15,
        footer: 0.15,
      },
    },
  });

  // 10-column grid matching exact visual percentages (total = 100 width units)
  ws.columns = [
    { key: 'c1', width: 18 }, // A: 0-18%
    { key: 'c2', width: 8 },  // B: 18-26%
    { key: 'c3', width: 4 },  // C: 26-30%
    { key: 'c4', width: 20 }, // D: 30-50%
    { key: 'c5', width: 12 }, // E: 50-62%
    { key: 'c6', width: 4 },  // F: 62-66%
    { key: 'c7', width: 4 },  // G: 66-70%
    { key: 'c8', width: 10 }, // H: 70-80%
    { key: 'c9', width: 3 },  // I: 80-83%
    { key: 'c10', width: 17 }, // J: 83-100%
  ];

  // Row 1: Top Accent Bar
  ws.mergeCells('A1:J1');
  ws.getRow(1).height = 4.5;
  ws.getCell('A1').fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: accentArgb },
  };

  // Row 2: Spacer
  ws.getRow(2).height = 8;

  // Rows 3-5: ISO-Style Document Control Header Grid
  ws.getRow(3).height = 22;
  ws.getRow(4).height = 20;
  ws.getRow(5).height = 20;

  // Left: Company Logo & Legal Name (A3:C5)
  ws.mergeCells('A3:C5');
  const logoCell = ws.getCell('A3');
  logoCell.value = theme.legalName;
  logoCell.font = {
    name: 'Calibri',
    size: 9.5,
    bold: true,
    color: { argb: logoTextArgb },
  };
  logoCell.alignment = {
    horizontal: 'center',
    vertical: 'bottom',
    wrapText: true,
  };
  logoCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: logoCellBgArgb },
  };
  applyBorderToRange(ws, 3, 1, 5, 3, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  if (logo?.base64) {
    const targetH = isRadin ? 28 : 20;
    const ratio = logo.heightPx > 0 ? logo.widthPx / logo.heightPx : 2.5;
    const targetW = Math.min(140, Math.round(targetH * ratio));
    const imageId = workbook.addImage({
      base64: logo.base64,
      extension: 'png',
    });
    // Center horizontally in A3:C5 (~210px wide) and vertically in upper half
    const colOffset = Math.max(0.15, (210 - targetW) / 2 / 120);
    ws.addImage(imageId, {
      tl: { col: colOffset, row: isRadin ? 2.22 : 2.35 },
      ext: { width: targetW, height: targetH },
      editAs: 'oneCell',
    });
  }

  // Center: Document Title (D3:G5)
  ws.mergeCells('D3:G5');
  const titleCell = ws.getCell('D3');
  titleCell.value = {
    richText: [
      {
        text: 'FORMULIR KEPEGAWAIAN\n',
        font: {
          name: 'Calibri',
          size: 8.5,
          bold: true,
          color: { argb: accentArgb },
        },
      },
      {
        text: 'FORM PERMINTAAN\nTENAGA KERJA',
        font: {
          name: 'Calibri',
          size: 13,
          bold: true,
          color: { argb: INK_ARGB },
        },
      },
    ],
  };
  titleCell.alignment = {
    horizontal: 'center',
    vertical: 'middle',
    wrapText: true,
  };
  titleCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: LABEL_BG_ARGB },
  };
  applyBorderToRange(ws, 3, 4, 5, 7, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Right: Document Metadata Control (H3:J5)
  const metaRows: { row: number; label: string; value: string; bold?: boolean }[] = [
    { row: 3, label: 'No. Dok', value: data.documentNumber, bold: true },
    { row: 4, label: 'Revisi', value: data.revision },
    { row: 5, label: 'Halaman', value: '1 dari 1' },
  ];
  for (const item of metaRows) {
    ws.mergeCells(item.row, 8, item.row, 9);
    const lblCell = ws.getCell(item.row, 8);
    lblCell.value = item.label;
    lblCell.font = {
      name: 'Calibri',
      size: 9.5,
      bold: false,
      color: { argb: MUTED_INK_ARGB },
    };
    lblCell.alignment = { horizontal: 'left', vertical: 'middle' };
    lblCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: META_LABEL_BG_ARGB },
    };
    applyBorderToRange(ws, item.row, 8, item.row, 9, {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    });

    const valCell = ws.getCell(item.row, 10);
    valCell.value = item.value;
    valCell.font = {
      name: 'Consolas',
      size: 9.5,
      bold: Boolean(item.bold),
      color: { argb: INK_ARGB },
    };
    valCell.alignment = { horizontal: 'left', vertical: 'middle' };
    valCell.border = {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    };
  }

  // Row 6: Spacer
  ws.getRow(6).height = 8;

  const styleSectionHeader = (rowNum: number, title: string) => {
    ws.mergeCells(rowNum, 1, rowNum, 10);
    ws.getRow(rowNum).height = 19;
    const cell = ws.getCell(rowNum, 1);
    cell.value = title;
    cell.font = {
      name: 'Calibri',
      size: 9.5,
      bold: true,
      color: { argb: accentDarkArgb },
    };
    cell.alignment = { horizontal: 'left', vertical: 'middle' };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: sectionBgArgb },
    };
    applyBorderToRange(ws, rowNum, 1, rowNum, 10, {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    });
  };

  // Section I: I. IDENTITAS PEMOHON (Rows 7-10)
  styleSectionHeader(7, 'I. IDENTITAS PEMOHON');
  const sec1Rows: { row: number; label: string; value: string }[] = [
    { row: 8, label: 'Nama Pemohon', value: data.requesterName },
    { row: 9, label: 'Jabatan', value: data.requesterRole },
    { row: 10, label: 'Departemen', value: data.department },
  ];
  for (const item of sec1Rows) {
    ws.getRow(item.row).height = 20;
    ws.mergeCells(item.row, 1, item.row, 2);
    const lblCell = ws.getCell(item.row, 1);
    lblCell.value = item.label;
    lblCell.font = {
      name: 'Calibri',
      size: 10,
      bold: true,
      color: { argb: LABEL_INK_ARGB },
    };
    lblCell.alignment = { horizontal: 'left', vertical: 'middle' };
    lblCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: LABEL_BG_ARGB },
    };
    applyBorderToRange(ws, item.row, 1, item.row, 2, {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    });

    ws.mergeCells(item.row, 3, item.row, 10);
    const valCell = ws.getCell(item.row, 3);
    setFieldCellValue(
      valCell,
      item.value,
      '........................................................'
    );
    valCell.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    applyBorderToRange(ws, item.row, 3, item.row, 10, {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    });
  }

  // Row 11: Spacer
  ws.getRow(11).height = 8;

  // Section II: II. INFORMASI POSISI YANG DIBUTUHKAN (Rows 12-14)
  styleSectionHeader(12, 'II. INFORMASI POSISI YANG DIBUTUHKAN');

  const posLines = estimateWrappedLineCount(data.positionNeeded, 32);
  ws.getRow(13).height = posLines > 1 ? 30 : 21;

  ws.mergeCells(13, 1, 13, 2);
  const posLbl = ws.getCell(13, 1);
  posLbl.value = 'Posisi yang Dibutuhkan';
  posLbl.font = { name: 'Calibri', size: 10, bold: true, color: { argb: LABEL_INK_ARGB } };
  posLbl.alignment = { horizontal: 'left', vertical: 'middle' };
  posLbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, 13, 1, 13, 2, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  ws.mergeCells(13, 3, 13, 5);
  const posVal = ws.getCell(13, 3);
  setFieldCellValue(posVal, data.positionNeeded, '..................................');
  posVal.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
  applyBorderToRange(ws, 13, 3, 13, 5, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  ws.mergeCells(13, 6, 13, 8);
  const dateLbl = ws.getCell(13, 6);
  dateLbl.value = 'Tgl. Dibutuhkan';
  dateLbl.font = { name: 'Calibri', size: 10, bold: true, color: { argb: LABEL_INK_ARGB } };
  dateLbl.alignment = { horizontal: 'left', vertical: 'middle' };
  dateLbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, 13, 6, 13, 8, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  ws.mergeCells(13, 9, 13, 10);
  const dateVal = ws.getCell(13, 9);
  setFieldCellValue(dateVal, data.dateNeeded, '..................');
  dateVal.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
  applyBorderToRange(ws, 13, 9, 13, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 14: Uraian Singkat Tugas dan Tanggung Jawab (Enlarged Blank Writing Box)
  ws.mergeCells(14, 1, 14, 10);
  ws.getRow(14).height = 165;
  const jobDescCell = ws.getCell(14, 1);
  const cleanJobDesc = data.jobDescription.trim();
  jobDescCell.value = {
    richText: [
      {
        text: 'Uraian Singkat Tugas dan Tanggung Jawab :',
        font: {
          name: 'Calibri',
          size: 9.5,
          bold: true,
          color: { argb: LABEL_INK_ARGB },
        },
      },
      ...(cleanJobDesc
        ? [
            {
              text: `\n\n${cleanJobDesc}`,
              font: {
                name: 'Calibri',
                size: 10,
                bold: false,
                color: { argb: INK_ARGB },
              },
            },
          ]
        : []),
    ],
  };
  jobDescCell.alignment = { horizontal: 'left', vertical: 'top', wrapText: true };
  applyBorderToRange(ws, 14, 1, 14, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 15: Spacer
  ws.getRow(15).height = 8;

  // Section III: III. KUALIFIKASI (Rows 16-19)
  styleSectionHeader(16, 'III. KUALIFIKASI');

  const majorLines = estimateWrappedLineCount(data.major, 30);
  const eduLines = estimateWrappedLineCount(data.education, 28);
  ws.getRow(17).height = Math.max(majorLines, eduLines) > 1 ? 30 : 21;

  const eduLbl = ws.getCell(17, 1);
  eduLbl.value = 'Pendidikan';
  eduLbl.font = { name: 'Calibri', size: 10, bold: true, color: { argb: LABEL_INK_ARGB } };
  eduLbl.alignment = { horizontal: 'left', vertical: 'middle' };
  eduLbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  eduLbl.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

  ws.mergeCells(17, 2, 17, 4);
  const eduVal = ws.getCell(17, 2);
  setFieldCellValue(eduVal, data.education, '.............................');
  eduVal.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
  applyBorderToRange(ws, 17, 2, 17, 4, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  ws.mergeCells(17, 5, 17, 6);
  const majorLbl = ws.getCell(17, 5);
  majorLbl.value = 'Jurusan';
  majorLbl.font = { name: 'Calibri', size: 10, bold: true, color: { argb: LABEL_INK_ARGB } };
  majorLbl.alignment = { horizontal: 'left', vertical: 'middle' };
  majorLbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, 17, 5, 17, 6, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  ws.mergeCells(17, 7, 17, 10);
  const majorVal = ws.getCell(17, 7);
  setFieldCellValue(majorVal, data.major, '.............................');
  majorVal.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
  applyBorderToRange(ws, 17, 7, 17, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 18: Pengalaman Kerja
  ws.getRow(18).height = 21;
  const expLbl = ws.getCell(18, 1);
  expLbl.value = 'Pengalaman Kerja';
  expLbl.font = { name: 'Calibri', size: 10, bold: true, color: { argb: LABEL_INK_ARGB } };
  expLbl.alignment = { horizontal: 'left', vertical: 'middle' };
  expLbl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  expLbl.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

  ws.mergeCells(18, 2, 18, 10);
  const expVal = ws.getCell(18, 2);
  setFieldCellValue(expVal, data.experienceYears, '...............', 'tahun');
  expVal.alignment = { horizontal: 'left', vertical: 'middle' };
  applyBorderToRange(ws, 18, 2, 18, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 19: Kualifikasi Khusus Lainnya (Enlarged Blank Writing Box)
  ws.mergeCells(19, 1, 19, 10);
  ws.getRow(19).height = 135;
  const otherQualCell = ws.getCell(19, 1);
  const cleanOtherQual = data.otherQualifications.trim();
  otherQualCell.value = {
    richText: [
      {
        text: 'Kualifikasi Khusus Lainnya :',
        font: {
          name: 'Calibri',
          size: 9.5,
          bold: true,
          color: { argb: LABEL_INK_ARGB },
        },
      },
      ...(cleanOtherQual
        ? [
            {
              text: `\n\n${cleanOtherQual}`,
              font: {
                name: 'Calibri',
                size: 10,
                bold: false,
                color: { argb: INK_ARGB },
              },
            },
          ]
        : []),
    ],
  };
  otherQualCell.alignment = { horizontal: 'left', vertical: 'top', wrapText: true };
  applyBorderToRange(ws, 19, 1, 19, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 20: Spacer
  ws.getRow(20).height = 8;

  // Section IV: IV. KETERANGAN PERMINTAAN TENAGA KERJA (Rows 21-23)
  styleSectionHeader(21, 'IV. KETERANGAN PERMINTAAN TENAGA KERJA');

  const detailOptions = getRequestDetailOptions(data.companyId);
  const writeCheckboxCell = (
    cell: ExcelJS.Cell,
    label: string,
    checked: boolean
  ) => {
    cell.value = {
      richText: [
        {
          text: checked ? '☑ ' : '☐ ',
          font: {
            name: 'Segoe UI Symbol',
            size: 11,
            bold: true,
            color: { argb: checked ? accentArgb : INK_ARGB },
          },
        },
        {
          text: label,
          font: {
            name: 'Calibri',
            size: 10,
            bold: false,
            color: { argb: INK_ARGB },
          },
        },
      ],
    };
    cell.alignment = { horizontal: 'left', vertical: 'middle' };
  };

  ws.getRow(22).height = 21;
  ws.getRow(23).height = 21;

  ws.mergeCells(22, 1, 22, 4);
  writeCheckboxCell(
    ws.getCell(22, 1),
    detailOptions[0].label,
    data.requestDetails.includes(detailOptions[0].id)
  );
  ws.mergeCells(22, 5, 22, 10);
  writeCheckboxCell(
    ws.getCell(22, 5),
    detailOptions[1].label,
    data.requestDetails.includes(detailOptions[1].id)
  );

  ws.mergeCells(23, 1, 23, 4);
  writeCheckboxCell(
    ws.getCell(23, 1),
    detailOptions[2].label,
    data.requestDetails.includes(detailOptions[2].id)
  );
  ws.mergeCells(23, 5, 23, 10);
  writeCheckboxCell(
    ws.getCell(23, 5),
    detailOptions[3].label,
    data.requestDetails.includes(detailOptions[3].id)
  );

  applyBorderToRange(ws, 22, 1, 23, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Row 24: Spacer
  ws.getRow(24).height = 9;

  // Section V: Date Line & 2-Column Signature Box (Rows 25-28)
  ws.mergeCells(25, 1, 25, 10);
  ws.getRow(25).height = 18;
  const dateLineCell = ws.getCell(25, 1);
  dateLineCell.value = formatSignatureDateLine(data.city, data.signDate);
  dateLineCell.font = { name: 'Calibri', size: 10, bold: false, color: { argb: INK_ARGB } };
  dateLineCell.alignment = { horizontal: 'left', vertical: 'middle' };

  ws.getRow(26).height = 20;
  ws.getRow(27).height = 66;
  ws.getRow(28).height = 34;

  // Column 1: Pemohon (A26:D28)
  ws.mergeCells(26, 1, 26, 4);
  const pemohonHdr = ws.getCell(26, 1);
  pemohonHdr.value = 'Pemohon,';
  pemohonHdr.font = { name: 'Calibri', size: 10, bold: true, color: { argb: INK_ARGB } };
  pemohonHdr.alignment = { horizontal: 'center', vertical: 'bottom' };

  ws.mergeCells(27, 1, 27, 4);

  ws.mergeCells(28, 1, 28, 4);
  const pemohonFooter = ws.getCell(28, 1);
  const pemohonNameText = data.signerApplicantName.trim()
    ? `( ${data.signerApplicantName.trim()} )`
    : '( .................................... )';
  const pemohonTitleText = data.signerApplicantTitle.trim();
  pemohonFooter.value = {
    richText: [
      {
        text: pemohonNameText,
        font: {
          name: 'Calibri',
          size: 10,
          bold: true,
          underline: true,
          color: { argb: INK_ARGB },
        },
      },
      ...(pemohonTitleText
        ? [
            {
              text: `\n${pemohonTitleText}`,
              font: {
                name: 'Calibri',
                size: 9,
                bold: false,
                color: { argb: LABEL_INK_ARGB },
              },
            },
          ]
        : [{ text: '\n ', font: { name: 'Calibri', size: 9, color: { argb: SUBTLE_BORDER_ARGB } } }]),
    ],
  };
  pemohonFooter.alignment = { horizontal: 'center', vertical: 'top', wrapText: true };

  applyBorderToRange(ws, 26, 1, 28, 4, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  // Column 2: Menerima (E26:J28)
  ws.mergeCells(26, 5, 26, 10);
  const penerimaHdr = ws.getCell(26, 5);
  penerimaHdr.value = 'Menerima,';
  penerimaHdr.font = { name: 'Calibri', size: 10, bold: true, color: { argb: INK_ARGB } };
  penerimaHdr.alignment = { horizontal: 'center', vertical: 'bottom' };

  ws.mergeCells(27, 5, 27, 10);

  ws.mergeCells(28, 5, 28, 10);
  const penerimaFooter = ws.getCell(28, 5);
  const penerimaNameText = data.signerReceiverName.trim()
    ? `( ${data.signerReceiverName.trim()} )`
    : '( .................................... )';
  const penerimaTitleText = data.signerReceiverTitle.trim() || 'Bagian Kepegawaian';
  penerimaFooter.value = {
    richText: [
      {
        text: penerimaNameText,
        font: {
          name: 'Calibri',
          size: 10,
          bold: true,
          underline: true,
          color: { argb: INK_ARGB },
        },
      },
      {
        text: `\n${penerimaTitleText}`,
        font: {
          name: 'Calibri',
          size: 9,
          bold: false,
          color: { argb: LABEL_INK_ARGB },
        },
      },
    ],
  };
  penerimaFooter.alignment = { horizontal: 'center', vertical: 'top', wrapText: true };

  applyBorderToRange(ws, 26, 5, 28, 10, {
    top: THIN_DARK,
    bottom: THIN_DARK,
    left: THIN_DARK,
    right: THIN_DARK,
  });

  return workbook;
}

async function fetchLogoAsset(logoPath: string): Promise<EmbeddedLogoAsset | undefined> {
  try {
    const response = await fetch(resolveAssetUrl(logoPath));
    if (!response.ok) return undefined;
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read logo'));
      reader.readAsDataURL(blob);
    });
    const base64 = dataUrl.split(',')[1] || '';
    if (!base64) return undefined;

    const dims = await new Promise<{ widthPx: number; heightPx: number }>((resolve) => {
      const img = new Image();
      img.onload = () =>
        resolve({
          widthPx: img.naturalWidth || 200,
          heightPx: img.naturalHeight || 80,
        });
      img.onerror = () => resolve({ widthPx: 200, heightPx: 80 });
      img.src = dataUrl;
    });

    return { base64, ...dims };
  } catch {
    return undefined;
  }
}

export async function exportFptkToXlsx(data: FptkFormState): Promise<void> {
  const theme = COMPANY_THEMES[data.companyId];
  const logo = await fetchLogoAsset(theme.logoPath);
  const workbook = buildFptkWorkbook(data, logo);
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = getFptkXlsxFilename(data);
  link.href = blobUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}
