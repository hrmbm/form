import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPLY_URL,
  COMPANY_THEMES,
  JOB_POSTERS,
  filterPostersByCompany,
  getExportFilename,
} from './posterData';

test('contains all 4 required job posters with exact companies', () => {
  assert.equal(JOB_POSTERS.length, 4);
  const radinPosters = filterPostersByCompany(JOB_POSTERS, 'radin');
  const mitraPosters = filterPostersByCompany(JOB_POSTERS, 'mitra');
  assert.equal(radinPosters.length, 1);
  assert.equal(mitraPosters.length, 3);
  assert.equal(radinPosters[0].positionTitle, 'Office Boy');
  assert.deepEqual(
    mitraPosters.map((p) => p.positionTitle),
    ['Maintenance & Teknisi AC', 'Operator CNC', 'Operator Spindel']
  );
});

test('all posters route to https://bit.ly/hrm-apply and use original logos', () => {
  for (const poster of JOB_POSTERS) {
    assert.equal(poster.applyUrl, 'https://bit.ly/hrm-apply');
    assert.equal(poster.applyUrl, APPLY_URL);
    const theme = COMPANY_THEMES[poster.companyId];
    assert.ok(theme.logoPath.startsWith('/logos/'));
    assert.ok(poster.photoUrl.startsWith('/src/assets/images/'));
  }
  assert.equal(COMPANY_THEMES.radin.logoPath, '/logos/reholz-logo-green.png');
  assert.equal(COMPANY_THEMES.mitra.logoPath, '/logos/logo-mitra.png');
});

test('all job requirements and placements match brief specifications', () => {
  const ob = JOB_POSTERS[0];
  assert.match(ob.placement, /Surabaya Barat/i);
  assert.match(ob.placement, /Ruko Villa Bukit Mas/i);
  assert.equal(ob.schedule, '07.00 – 14.00 WIB');
  assert.deepEqual(ob.benefits, ['Gaji Bulanan', 'Uang Makan', 'BPJS']);
  assert.equal(ob.requirements.length, 4);

  const maint = JOB_POSTERS[1];
  assert.equal(maint.placement, 'Gempol, Pasuruan');
  assert.equal(maint.requirements.length, 6);
  assert.ok(maint.requirements.some((r) => /Furniture \/ Mebel/i.test(r)));

  const cnc = JOB_POSTERS[2];
  assert.equal(cnc.placement, 'Gempol, Pasuruan');
  assert.equal(cnc.requirements.length, 6);
  assert.ok(cnc.requirements.some((r) => /Tidak diperlukan keahlian programming CNC/i.test(r)));

  const spindel = JOB_POSTERS[3];
  assert.equal(spindel.placement, 'Gempol, Pasuruan');
  assert.equal(spindel.requirements.length, 4);
  assert.ok(spindel.requirements.some((r) => /Spindel Kayu/i.test(r)));
});

test('export filename generator formats clean png filenames', () => {
  assert.equal(
    getExportFilename(JOB_POSTERS[0]),
    'lowongan-pt-radin-mitra-lestari-office-boy.png'
  );
  assert.equal(
    getExportFilename(JOB_POSTERS[2]),
    'lowongan-pt-mitra-binamandiri-makmur-operator-cnc.png'
  );
});
