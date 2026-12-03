import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHrisGuideWorkbook } from './exportHrisXlsx';

test('buildHrisGuideWorkbook configures A4 portrait 1-page print layout with ReHolz data', async () => {
  const wb = buildHrisGuideWorkbook();
  const ws = wb.getWorksheet('Panduan HRIS');
  assert.ok(ws);

  assert.equal(ws.pageSetup.paperSize, 9);
  assert.equal(ws.pageSetup.orientation, 'portrait');
  assert.equal(ws.pageSetup.fitToPage, true);
  assert.equal(ws.pageSetup.fitToWidth, 1);
  assert.equal(ws.pageSetup.fitToHeight, 1);

  assert.equal(ws.getCell('A3').value, 'PT. Radin Mitra Lestari');
  assert.equal(ws.getCell('C3').value, 'CHECKLIST KODE AREA & ATTENDANCE');

  assert.equal(ws.getCell('A7').value, 'I. CHECKLIST KODE AREA');
  assert.equal(ws.getCell('A10').value, 'Marketing & Operation');
  assert.equal(ws.getCell('A11').value, 'Marketing & Operation Manager');
  const staffMoRich = ws.getCell('A12').value as {
    richText: { text: string; font: { size: number } }[];
  };
  assert.equal(staffMoRich.richText[1].font.size, 9.5);
  assert.equal(ws.getCell('C11').value, 'X');
  assert.equal(ws.getCell('G11').value, '✓');
  assert.equal(ws.getCell('H11').value, '✓');

  assert.equal(ws.getCell('A15').value, 'Construction & Instalation');
  assert.equal(ws.getCell('A16').value, 'Project Manager');
  assert.equal(ws.getCell('C16').value, '✓');
  assert.equal(ws.getCell('H16').value, 'X');

  assert.equal(ws.getCell('A21').value, 'II. DEFINISI AREA');
  assert.equal(ws.getCell('A23').value, 'Area 1');
  assert.equal(ws.getCell('B23').value, 'Jatim, Jateng');

  assert.equal(ws.getCell('A30').value, 'III. KODE ATTENDANCE (PANDUAN UNTUK ADMIN)');
  assert.equal(ws.getCell('A32').value, 'H');
  assert.equal(ws.getCell('B32').value, 'Hadir (Kantor / Area Sekitar)');
  assert.equal(ws.getCell('A53').value, 'SDR-DLL');
  assert.equal(ws.getCell('A54').value, 'Kode Time Off');
  assert.equal(ws.getCell('B54').value, 'Sama dengan Mekari Talenta');

  const buf = await wb.xlsx.writeBuffer();
  const bytes = new Uint8Array(buf);
  assert.equal(bytes[0], 0x50);
  assert.equal(bytes[1], 0x4b);
});
