import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HRIS_AREA_COLUMNS,
  HRIS_AREA_DEFINITIONS,
  HRIS_ATTENDANCE_CODES,
  HRIS_BOARD_CATEGORY,
  HRIS_DEPARTMENTS,
  HRIS_TIME_OFF_NOTE,
  filterHrisAttendanceCodes,
  filterHrisDepartments,
  getHrisGuidePdfFilename,
  getHrisGuidePngFilename,
  getHrisGuideXlsxFilename,
} from './hrisGuideData';

test('HRIS checklist preserves exact ReHolz departments, roles, and area matrix', () => {
  assert.equal(HRIS_BOARD_CATEGORY, 'Papan Pengumuman HRIS');
  assert.equal(HRIS_AREA_COLUMNS.length, 6);
  assert.equal(HRIS_DEPARTMENTS.length, 2);

  const mo = HRIS_DEPARTMENTS[0];
  assert.equal(mo.name, 'Marketing & Operation');
  assert.equal(mo.roles.length, 4);
  assert.equal(mo.roles[1].title, 'Staff MO');
  assert.match(mo.roles[1].subtitle ?? '', /Cost Estimator/);
  for (const role of mo.roles) {
    assert.equal(role.areas.area1, false);
    assert.equal(role.areas.area4, false);
    assert.equal(role.areas.areaSekitar, true);
    assert.equal(role.areas.areaLain, true);
  }

  const ci = HRIS_DEPARTMENTS[1];
  assert.equal(ci.name, 'Construction & Instalation');
  assert.equal(ci.roles.length, 4);
  for (const pmOrSite of ci.roles.slice(0, 3)) {
    assert.equal(pmOrSite.areas.area1, true);
    assert.equal(pmOrSite.areas.area2, true);
    assert.equal(pmOrSite.areas.area3, true);
    assert.equal(pmOrSite.areas.area4, true);
    assert.equal(pmOrSite.areas.areaSekitar, true);
    assert.equal(pmOrSite.areas.areaLain, false);
  }
  const staffCi = ci.roles[3];
  assert.equal(staffCi.title, 'Staff CI');
  assert.equal(staffCi.areas.area1, false);
  assert.equal(staffCi.areas.areaSekitar, true);
  assert.equal(staffCi.areas.areaLain, true);
});

test('HRIS area definitions and attendance codes include all 22 entries plus Time Off', () => {
  assert.equal(HRIS_AREA_DEFINITIONS.length, 6);
  assert.equal(HRIS_AREA_DEFINITIONS[4].code, 'Area Sekitar');
  assert.equal(HRIS_AREA_DEFINITIONS[4].lines.length, 2);

  assert.equal(HRIS_ATTENDANCE_CODES.length, 22);
  assert.equal(HRIS_ATTENDANCE_CODES[0].code, 'H');
  assert.equal(HRIS_ATTENDANCE_CODES[21].code, 'SDR-DLL');
  assert.equal(HRIS_TIME_OFF_NOTE.code, 'Kode Time Off');
  assert.equal(HRIS_TIME_OFF_NOTE.definition, 'Sama dengan Mekari Talenta');
});

test('HRIS lookup filters departments and attendance codes accurately', () => {
  const ciOnly = filterHrisDepartments(HRIS_DEPARTMENTS, 'ci', '');
  assert.equal(ciOnly.length, 1);
  assert.equal(ciOnly[0].id, 'ci');

  const pmSearch = filterHrisDepartments(HRIS_DEPARTMENTS, 'all', 'Project Manager');
  assert.equal(pmSearch.length, 1);
  assert.equal(pmSearch[0].roles.length, 1);
  assert.equal(pmSearch[0].roles[0].id, 'project-manager');

  const standbyOnly = filterHrisAttendanceCodes(HRIS_ATTENDANCE_CODES, 'standby', '');
  assert.equal(standbyOnly.length, 5);
  assert.deepEqual(
    standbyOnly.map((c) => c.code),
    ['SDL1', 'SDL2', 'SDL3', 'SDL4', 'SDLL']
  );

  const searchSdr = filterHrisAttendanceCodes(HRIS_ATTENDANCE_CODES, 'all', 'surat dokter');
  assert.equal(searchSdr.length, 5);
});

test('HRIS guide export filenames match consistent ReHolz naming', () => {
  assert.equal(
    getHrisGuidePdfFilename(),
    'panduan-hris-reholz-kode-area-attendance.pdf'
  );
  assert.equal(
    getHrisGuideXlsxFilename(),
    'panduan-hris-reholz-kode-area-attendance.xlsx'
  );
  assert.equal(
    getHrisGuidePngFilename(),
    'panduan-hris-reholz-kode-area-attendance.png'
  );
});
