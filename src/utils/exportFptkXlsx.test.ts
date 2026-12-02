import test from 'node:test';
import assert from 'node:assert/strict';
import { FPTK_PRESETS, createBlankFptkState } from './fptkData';
import { buildFptkWorkbook } from './exportFptkXlsx';

test('buildFptkWorkbook configures A4 portrait 1-page print layout and matching headers', async () => {
  const radinBlank = createBlankFptkState('radin');
  const wb = buildFptkWorkbook(radinBlank);
  const ws = wb.getWorksheet('FPTK');
  assert.ok(ws);

  assert.equal(ws.pageSetup.paperSize, 9);
  assert.equal(ws.pageSetup.orientation, 'portrait');
  assert.equal(ws.pageSetup.fitToPage, true);
  assert.equal(ws.pageSetup.fitToWidth, 1);
  assert.equal(ws.pageSetup.fitToHeight, 1);

  assert.equal(ws.getCell('A3').value, 'PT. Radin Mitra Lestari');
  assert.equal(ws.getCell('J3').value, 'FRM-HRD-FPTK-001');
  assert.equal(ws.getCell('A7').value, 'I. IDENTITAS PEMOHON');
  assert.equal(ws.getCell('A12').value, 'II. INFORMASI POSISI YANG DIBUTUHKAN');
  assert.equal(ws.getCell('A16').value, 'III. KUALIFIKASI');
  assert.equal(ws.getCell('A21').value, 'IV. KETERANGAN PERMINTAAN TENAGA KERJA');

  // Dynamic company label in Section IV for Radin
  const radinCompanyRich = ws.getCell('A23').value as {
    richText: { text: string }[];
  };
  assert.equal(
    radinCompanyRich.richText.map((r) => r.text).join(''),
    '☐ PT. Radin Mitra Lestari'
  );

  // Two-column signature headers
  assert.equal(ws.getCell('A26').value, 'Pemohon,');
  assert.equal(ws.getCell('E26').value, 'Menerima,');

  const penerimaRich = ws.getCell('E28').value as {
    richText: { text: string }[];
  };
  assert.match(
    penerimaRich.richText.map((r) => r.text).join(''),
    /Bagian Kepegawaian$/
  );

  // Verify workbook serializes cleanly to valid XLSX (ZIP magic PK)
  const buf = await wb.xlsx.writeBuffer();
  const bytes = new Uint8Array(buf);
  assert.equal(bytes[0], 0x50);
  assert.equal(bytes[1], 0x4b);
});

test('buildFptkWorkbook reflects Mitra preset values and checked Section IV boxes', () => {
  const mitraPreset = FPTK_PRESETS[1].state;
  const wb = buildFptkWorkbook(mitraPreset);
  const ws = wb.getWorksheet('FPTK');
  assert.ok(ws);

  assert.equal(ws.getCell('A3').value, 'PT. Mitra Binamandiri Makmur');
  assert.equal(ws.getCell('C8').value, 'Agus Setiawan');

  const box1 = ws.getCell('A22').value as { richText: { text: string }[] };
  assert.equal(
    box1.richText.map((r) => r.text).join(''),
    '☑ Menggantikan Tenaga Kerja yang Berhenti'
  );

  const box3 = ws.getCell('A23').value as { richText: { text: string }[] };
  assert.equal(
    box3.richText.map((r) => r.text).join(''),
    '☑ PT. Mitra Binamandiri Makmur'
  );
});
