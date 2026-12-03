import ExcelJS from 'exceljs';
import { COMPANY_THEMES } from './posterData';
import { resolveAssetUrl } from './assetUrl';
import { EmbeddedLogoAsset } from './exportFptkXlsx';
import {
  HRIS_AREA_COLUMNS,
  HRIS_AREA_DEFINITIONS,
  HRIS_ATTENDANCE_CODES,
  HRIS_DEPARTMENTS,
  HRIS_TIME_OFF_NOTE,
  getHrisGuideXlsxFilename,
} from './hrisGuideData';

const DARK_BORDER_ARGB = 'FF26292E';
const INK_ARGB = 'FF16181A';
const LABEL_INK_ARGB = 'FF35393E';
const MUTED_INK_ARGB = 'FF525860';
const ACCENT_ARGB = 'FF007850';
const ACCENT_DARK_ARGB = 'FF004C33';
const SECTION_BG_ARGB = 'FFE6F2E9';
const GROUP_BG_ARGB = 'FFF4FAF6';
const LABEL_BG_ARGB = 'FFFAF9F6';
const META_LABEL_BG_ARGB = 'FFF4F3EF';
const CHECK_BG_ARGB = 'FFE6F2E9';
const CROSS_BG_ARGB = 'FFF8F7F4';
const CROSS_INK_ARGB = 'FF7B8189';
const WHITE_ARGB = 'FFFFFFFF';

const THIN_DARK: Partial<ExcelJS.Border> = {
  style: 'thin',
  color: { argb: DARK_BORDER_ARGB },
};

function applyBorderToRange(
  ws: ExcelJS.Worksheet,
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number
) {
  for (let r = startRow; r <= endRow; r += 1) {
    for (let c = startCol; c <= endCol; c += 1) {
      const cell = ws.getCell(r, c);
      const next: Partial<ExcelJS.Borders> = { ...(cell.border || {}) };
      if (r === startRow) next.top = THIN_DARK;
      if (r === endRow) next.bottom = THIN_DARK;
      if (c === startCol) next.left = THIN_DARK;
      if (c === endCol) next.right = THIN_DARK;
      cell.border = next;
    }
  }
}

function applyAllCellBorders(
  ws: ExcelJS.Worksheet,
  row: number,
  startCol: number,
  endCol: number
) {
  for (let c = startCol; c <= endCol; c += 1) {
    ws.getCell(row, c).border = {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    };
  }
}

export function buildHrisGuideWorkbook(logo?: EmbeddedLogoAsset): ExcelJS.Workbook {
  const theme = COMPANY_THEMES.radin;

  const workbook = new ExcelJS.Workbook();
  workbook.creator = theme.legalName;
  workbook.created = new Date();

  const ws = workbook.addWorksheet('Panduan HRIS', {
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
        left: 0.3,
        right: 0.3,
        top: 0.28,
        bottom: 0.28,
        header: 0.12,
        footer: 0.12,
      },
    },
  });

  // 8-column grid (total width = 107)
  // A + B (37) aligns with Bagian; A (15) aligns cleanly with Kode Area / Kode Attendance
  ws.columns = [
    { key: 'a', width: 15 },
    { key: 'b', width: 22 },
    { key: 'c', width: 11 },
    { key: 'd', width: 11 },
    { key: 'e', width: 11 },
    { key: 'f', width: 11 },
    { key: 'g', width: 13 },
    { key: 'h', width: 13 },
  ];

  // Row 1: ReHolz Top Accent Bar
  ws.mergeCells('A1:H1');
  ws.getRow(1).height = 4.5;
  ws.getCell('A1').fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: ACCENT_ARGB },
  };

  // Row 2: Spacer
  ws.getRow(2).height = 6;

  // Rows 3-5: ISO Header
  ws.getRow(3).height = 20;
  ws.getRow(4).height = 19;
  ws.getRow(5).height = 19;

  ws.mergeCells('A3:B5');
  const logoCell = ws.getCell('A3');
  logoCell.value = theme.legalName;
  logoCell.font = {
    name: 'Calibri',
    size: 9.5,
    bold: true,
    color: { argb: 'FF1E2B23' },
  };
  logoCell.alignment = {
    horizontal: 'center',
    vertical: 'bottom',
    wrapText: true,
  };
  logoCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: WHITE_ARGB },
  };
  applyBorderToRange(ws, 3, 1, 5, 2);

  if (logo?.base64) {
    const targetH = 27;
    const ratio = logo.heightPx > 0 ? logo.widthPx / logo.heightPx : 2.5;
    const targetW = Math.min(130, Math.round(targetH * ratio));
    const imageId = workbook.addImage({
      base64: logo.base64,
      extension: 'png',
    });
    ws.addImage(imageId, {
      tl: { col: 0.45, row: 2.2 },
      ext: { width: targetW, height: targetH },
      editAs: 'oneCell',
    });
  }

  ws.mergeCells('C3:H5');
  const titleCell = ws.getCell('C3');
  titleCell.value = 'CHECKLIST KODE AREA & ATTENDANCE';
  titleCell.font = {
    name: 'Calibri',
    size: 13.5,
    bold: true,
    color: { argb: INK_ARGB },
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
  applyBorderToRange(ws, 3, 3, 5, 8);

  let rowCursor = 6;
  ws.getRow(rowCursor).height = 6;
  rowCursor += 1;

  const addSectionHeader = (title: string) => {
    ws.mergeCells(rowCursor, 1, rowCursor, 8);
    ws.getRow(rowCursor).height = 18;
    const cell = ws.getCell(rowCursor, 1);
    cell.value = title;
    cell.font = {
      name: 'Calibri',
      size: 9.5,
      bold: true,
      color: { argb: ACCENT_DARK_ARGB },
    };
    cell.alignment = { horizontal: 'left', vertical: 'middle' };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: SECTION_BG_ARGB },
    };
    applyBorderToRange(ws, rowCursor, 1, rowCursor, 8);
    rowCursor += 1;
  };

  // SECTION I: CHECKLIST KODE AREA
  addSectionHeader('I. CHECKLIST KODE AREA');

  // Header rows (2-level)
  const hdrTopRow = rowCursor;
  const hdrSubRow = rowCursor + 1;
  ws.getRow(hdrTopRow).height = 17;
  ws.getRow(hdrSubRow).height = 17;

  ws.mergeCells(hdrTopRow, 1, hdrSubRow, 2);
  const bagianHdr = ws.getCell(hdrTopRow, 1);
  bagianHdr.value = 'Bagian / Jabatan';
  bagianHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  bagianHdr.alignment = { horizontal: 'left', vertical: 'middle' };
  bagianHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, hdrTopRow, 1, hdrSubRow, 2);

  ws.mergeCells(hdrTopRow, 3, hdrTopRow, 8);
  const kodeAreaHdr = ws.getCell(hdrTopRow, 3);
  kodeAreaHdr.value = 'Kode Area';
  kodeAreaHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  kodeAreaHdr.alignment = { horizontal: 'center', vertical: 'middle' };
  kodeAreaHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, hdrTopRow, 3, hdrTopRow, 8);

  HRIS_AREA_COLUMNS.forEach((col, idx) => {
    const colIdx = 3 + idx;
    const cell = ws.getCell(hdrSubRow, colIdx);
    cell.value = col.label;
    cell.font = { name: 'Calibri', size: 9, bold: true, color: { argb: LABEL_INK_ARGB } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: META_LABEL_BG_ARGB } };
    cell.border = {
      top: THIN_DARK,
      bottom: THIN_DARK,
      left: THIN_DARK,
      right: THIN_DARK,
    };
  });
  rowCursor += 2;

  for (const dept of HRIS_DEPARTMENTS) {
    ws.mergeCells(rowCursor, 1, rowCursor, 8);
    ws.getRow(rowCursor).height = 17;
    const grpCell = ws.getCell(rowCursor, 1);
    grpCell.value = dept.name;
    grpCell.font = {
      name: 'Calibri',
      size: 9.5,
      bold: true,
      color: { argb: ACCENT_DARK_ARGB },
    };
    grpCell.alignment = { horizontal: 'left', vertical: 'middle' };
    grpCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: GROUP_BG_ARGB },
    };
    applyBorderToRange(ws, rowCursor, 1, rowCursor, 8);
    rowCursor += 1;

    for (const role of dept.roles) {
      const hasSubtitle = Boolean(role.subtitle);
      ws.getRow(rowCursor).height = hasSubtitle
        ? role.subtitle!.length > 50
          ? 36
          : 29
        : 18;
      ws.mergeCells(rowCursor, 1, rowCursor, 2);
      const roleCell = ws.getCell(rowCursor, 1);
      if (hasSubtitle) {
        roleCell.value = {
          richText: [
            {
              text: `${role.title}\n`,
              font: { name: 'Calibri', size: 9.5, bold: true, color: { argb: INK_ARGB } },
            },
            {
              text: role.subtitle!,
              font: { name: 'Calibri', size: 9.5, bold: false, color: { argb: INK_ARGB } },
            },
          ],
        };
      } else {
        roleCell.value = role.title;
        roleCell.font = { name: 'Calibri', size: 9.5, bold: false, color: { argb: INK_ARGB } };
      }
      roleCell.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      applyBorderToRange(ws, rowCursor, 1, rowCursor, 2);

      HRIS_AREA_COLUMNS.forEach((col, idx) => {
        const colIdx = 3 + idx;
        const allowed = role.areas[col.key];
        const markCell = ws.getCell(rowCursor, colIdx);
        markCell.value = allowed ? '✓' : 'X';
        markCell.font = {
          name: 'Calibri',
          size: allowed ? 10.5 : 9.5,
          bold: allowed,
          color: { argb: allowed ? ACCENT_ARGB : CROSS_INK_ARGB },
        };
        markCell.alignment = { horizontal: 'center', vertical: 'middle' };
        markCell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: allowed ? CHECK_BG_ARGB : CROSS_BG_ARGB },
        };
        markCell.border = {
          top: THIN_DARK,
          bottom: THIN_DARK,
          left: THIN_DARK,
          right: THIN_DARK,
        };
      });
      rowCursor += 1;
    }
  }

  // Spacer
  ws.getRow(rowCursor).height = 6;
  rowCursor += 1;

  // SECTION II: DEFINISI AREA
  addSectionHeader('II. DEFINISI AREA');

  ws.getRow(rowCursor).height = 17;
  const defAreaHdr = ws.getCell(rowCursor, 1);
  defAreaHdr.value = 'Kode Area';
  defAreaHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  defAreaHdr.alignment = { horizontal: 'left', vertical: 'middle' };
  defAreaHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  defAreaHdr.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

  ws.mergeCells(rowCursor, 2, rowCursor, 8);
  const defDescHdr = ws.getCell(rowCursor, 2);
  defDescHdr.value = 'Cakupan Wilayah & Ketentuan';
  defDescHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  defDescHdr.alignment = { horizontal: 'left', vertical: 'middle' };
  defDescHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, rowCursor, 2, rowCursor, 8);
  rowCursor += 1;

  for (const areaDef of HRIS_AREA_DEFINITIONS) {
    ws.getRow(rowCursor).height = areaDef.lines.length > 1 ? 28 : 17;
    const codeCell = ws.getCell(rowCursor, 1);
    codeCell.value = areaDef.code;
    codeCell.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: ACCENT_DARK_ARGB } };
    codeCell.alignment = { horizontal: 'left', vertical: 'middle' };
    codeCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
    codeCell.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

    ws.mergeCells(rowCursor, 2, rowCursor, 8);
    const valCell = ws.getCell(rowCursor, 2);
    valCell.value = areaDef.lines.join('\n');
    valCell.font = { name: 'Calibri', size: 9.5, color: { argb: INK_ARGB } };
    valCell.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    applyBorderToRange(ws, rowCursor, 2, rowCursor, 8);
    rowCursor += 1;
  }

  // Spacer
  ws.getRow(rowCursor).height = 6;
  rowCursor += 1;

  // SECTION III: KODE ATTENDANCE (PANDUAN UNTUK ADMIN)
  addSectionHeader('III. KODE ATTENDANCE (PANDUAN UNTUK ADMIN)');

  ws.getRow(rowCursor).height = 17;
  const attCodeHdr = ws.getCell(rowCursor, 1);
  attCodeHdr.value = 'Kode';
  attCodeHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  attCodeHdr.alignment = { horizontal: 'center', vertical: 'middle' };
  attCodeHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  attCodeHdr.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

  ws.mergeCells(rowCursor, 2, rowCursor, 8);
  const attDefHdr = ws.getCell(rowCursor, 2);
  attDefHdr.value = 'Definisi';
  attDefHdr.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: LABEL_INK_ARGB } };
  attDefHdr.alignment = { horizontal: 'left', vertical: 'middle' };
  attDefHdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LABEL_BG_ARGB } };
  applyBorderToRange(ws, rowCursor, 2, rowCursor, 8);
  rowCursor += 1;

  HRIS_ATTENDANCE_CODES.forEach((item, index) => {
    ws.getRow(rowCursor).height = 16;
    const isAlt = index % 2 === 1;

    const codeCell = ws.getCell(rowCursor, 1);
    codeCell.value = item.code;
    codeCell.font = { name: 'Consolas', size: 9, bold: true, color: { argb: ACCENT_DARK_ARGB } };
    codeCell.alignment = { horizontal: 'center', vertical: 'middle' };
    codeCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: isAlt ? GROUP_BG_ARGB : WHITE_ARGB },
    };
    codeCell.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

    ws.mergeCells(rowCursor, 2, rowCursor, 8);
    const defCell = ws.getCell(rowCursor, 2);
    defCell.value = item.definition;
    defCell.font = { name: 'Calibri', size: 9.5, color: { argb: INK_ARGB } };
    defCell.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    if (isAlt) {
      defCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: LABEL_BG_ARGB },
      };
    }
    applyBorderToRange(ws, rowCursor, 2, rowCursor, 8);
    rowCursor += 1;
  });

  // Kode Time Off footer row
  ws.getRow(rowCursor).height = 19;
  const timeOffCodeCell = ws.getCell(rowCursor, 1);
  timeOffCodeCell.value = HRIS_TIME_OFF_NOTE.code;
  timeOffCodeCell.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: ACCENT_DARK_ARGB } };
  timeOffCodeCell.alignment = { horizontal: 'center', vertical: 'middle' };
  timeOffCodeCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SECTION_BG_ARGB } };
  timeOffCodeCell.border = { top: THIN_DARK, bottom: THIN_DARK, left: THIN_DARK, right: THIN_DARK };

  ws.mergeCells(rowCursor, 2, rowCursor, 8);
  const timeOffValCell = ws.getCell(rowCursor, 2);
  timeOffValCell.value = HRIS_TIME_OFF_NOTE.definition;
  timeOffValCell.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: INK_ARGB } };
  timeOffValCell.alignment = { horizontal: 'left', vertical: 'middle' };
  timeOffValCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: GROUP_BG_ARGB } };
  applyAllCellBorders(ws, rowCursor, 2, 8);

  return workbook;
}

async function fetchReholzLogo(): Promise<EmbeddedLogoAsset | undefined> {
  try {
    const response = await fetch(resolveAssetUrl(COMPANY_THEMES.radin.logoPath));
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

export async function exportHrisGuideToXlsx(): Promise<void> {
  const logo = await fetchReholzLogo();
  const workbook = buildHrisGuideWorkbook(logo);
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = getHrisGuideXlsxFilename();
  link.href = blobUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}
