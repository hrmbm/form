import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FPTK_DOCUMENT_NUMBER,
  FPTK_PRESETS,
  createBlankFptkState,
  formatSignatureDateLine,
  getFptkExportFilename,
} from './fptkData';

test('blank FPTK state uses FRM-HRD-FPTK-001 and clean signature defaults', () => {
  const radinBlank = createBlankFptkState('radin');
  assert.equal(radinBlank.documentNumber, 'FRM-HRD-FPTK-001');
  assert.equal(radinBlank.companyId, 'radin');
  assert.equal(radinBlank.reasonType, '');
  assert.equal(radinBlank.signerApplicantTitle, 'Kabag ....');
  assert.equal(radinBlank.signerSupervisorTitle, 'Ka. Dept ....');
  assert.equal(radinBlank.signerHrTitle, 'Ka Dept. HR & GA');

  const mitraBlank = createBlankFptkState('mitra');
  assert.equal(mitraBlank.companyId, 'mitra');
  assert.equal(mitraBlank.documentNumber, FPTK_DOCUMENT_NUMBER);
});

test('all presets share FRM-HRD-FPTK-001 and valid reasons', () => {
  assert.ok(FPTK_PRESETS.length >= 3);
  for (const preset of FPTK_PRESETS) {
    assert.equal(preset.state.documentNumber, 'FRM-HRD-FPTK-001');
    assert.ok(preset.state.positionNeeded.length > 0);
    assert.ok(
      preset.state.reasonType === 'replacement' ||
        preset.state.reasonType === 'addition'
    );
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

test('getFptkExportFilename produces clean png filenames for blank and filled forms', () => {
  const blank = createBlankFptkState('radin');
  assert.equal(getFptkExportFilename(blank), 'frm-hrd-fptk-001-reholz-blanko.png');

  const mitraFilled = FPTK_PRESETS[1].state;
  assert.match(
    getFptkExportFilename(mitraFilled),
    /^frm-hrd-fptk-001-mitra-maintenance-teknisi-ac/
  );
});
