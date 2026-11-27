import test from 'node:test';
import assert from 'node:assert/strict';
import { generateQrDataUrl } from './qr';
import { APPLY_URL } from './posterData';

test('generateQrDataUrl generates valid PNG data URL for https://bit.ly/hrm-apply', async () => {
  const dataUrl = await generateQrDataUrl(APPLY_URL);
  assert.ok(dataUrl.startsWith('data:image/png;base64,'));
  assert.ok(dataUrl.length > 500);
});
