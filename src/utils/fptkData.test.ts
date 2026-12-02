import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FPTK_DOCUMENT_NUMBER,
  FPTK_PRESETS,
  createBlankFptkState,
  formatSignatureDateLine,
  getFptkExportFilename,
  getFptkPdfFilename,
  getFptkXlsxFilename,
  getRequestDetailOptions,
  toggleRequestDetail,
} from './fptkData';

test('blank FPTK state uses FRM-HRD-FPTK-001 and updated 2-signer defaults', () => {
  const radinBlank = createBlankFptkState('radin');
  assert.equal(radinBlank.documentNumber, 'FRM-HRD-FPTK-001');
  assert.equal(radinBlank.companyId, 'radin');
  assert.deepEqual(radinBlank.requestDetails, []);
  assert.equal(radinBlank.signerApplicantTitle, '');
  assert.equal(radinBlank.signerReceiverTitle, 'Bagian Kepegawaian');

  const mitraBlank = createBlankFptkState('mitra');
  assert.equal(mitraBlank.companyId, 'mitra');
  assert.equal(mitraBlank.documentNumber, FPTK_DOCUMENT_NUMBER);
});

test('getRequestDetailOptions adapts company checkbox label for Radin and Mitra', () => {
  assert.deepEqual(
    getRequestDetailOptions('radin').map((o) => o.label),
    [
      'Menggantikan Tenaga Kerja yang Berhenti',
      'Penambahan Tenaga Kerja Baru',
      'PT. Radin Mitra Lestari',
      'Alih Daya (Outsourcing)',
    ]
  );

  assert.deepEqual(
    getRequestDetailOptions('mitra').map((o) => o.label),
    [
      'Menggantikan Tenaga Kerja yang Berhenti',
      'Penambahan Tenaga Kerja Baru',
      'PT. Mitra Binamandiri Makmur',
      'Alih Daya (Outsourcing)',
    ]
  );
});

test('toggleRequestDetail adds and removes request detail options cleanly', () => {
  const step1 = toggleRequestDetail([], 'addition');
  assert.deepEqual(step1, ['addition']);

  const step2 = toggleRequestDetail(step1, 'company');
  assert.deepEqual(step2, ['addition', 'company']);

  const step3 = toggleRequestDetail(step2, 'addition');
  assert.deepEqual(step3, ['company']);
});

test('all presets share FRM-HRD-FPTK-001 and valid request details', () => {
  assert.ok(FPTK_PRESETS.length >= 3);
  for (const preset of FPTK_PRESETS) {
    assert.equal(preset.state.documentNumber, 'FRM-HRD-FPTK-001');
    assert.ok(preset.state.positionNeeded.length > 0);
    assert.ok(preset.state.requestDetails.length > 0);
    assert.equal(preset.state.signerApplicantTitle, '');
    assert.equal(preset.state.signerReceiverTitle, 'Bagian Kepegawaian');
  }
});

test('formatSignatureDateLine formats dotted placeholder or concrete city and date', () => {
  assert.equal(
    formatSignatureDateLine('', ''),
    '..........................., ....................................'
  );
  assert.equal(
    formatSignatureDateLine('Surabaya', '27 November 2026'),
    'Surabaya, 27 November 2026'
  );
});

test('getFptkExportFilename, getFptkPdfFilename, and getFptkXlsxFilename produce clean filenames for blank and filled forms', () => {
  const blank = createBlankFptkState('radin');
  assert.equal(getFptkExportFilename(blank), 'frm-hrd-fptk-001-reholz-blanko.png');
  assert.equal(getFptkPdfFilename(blank), 'frm-hrd-fptk-001-reholz-blanko.pdf');
  assert.equal(getFptkXlsxFilename(blank), 'frm-hrd-fptk-001-reholz-blanko.xlsx');

  const mitraFilled = FPTK_PRESETS[1].state;
  assert.match(
    getFptkExportFilename(mitraFilled),
    /^frm-hrd-fptk-001-mitra-maintenance-teknisi-ac.*\.png$/
  );
  assert.match(
    getFptkPdfFilename(mitraFilled),
    /^frm-hrd-fptk-001-mitra-maintenance-teknisi-ac.*\.pdf$/
  );
  assert.match(
    getFptkXlsxFilename(mitraFilled),
    /^frm-hrd-fptk-001-mitra-maintenance-teknisi-ac.*\.xlsx$/
  );
});
