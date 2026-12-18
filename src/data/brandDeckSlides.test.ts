import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BRAND_DECK_SLIDES } from './brandDeckSlides';
import { buildBrandDeckPptxBuffer } from '../utils/brandDeckPptx';
import { buildBrandDeckPdfBuffer } from '../utils/brandDeckPdf';

test('brand deck contains exactly 8 slides covering Why StackUpgrade, logo anatomy, and color meanings', () => {
  assert.equal(BRAND_DECK_SLIDES.length, 8);
  assert.deepEqual(
    BRAND_DECK_SLIDES.map((s) => s.pageNumber),
    [1, 2, 3, 4, 5, 6, 7, 8]
  );

  const logoSlide = BRAND_DECK_SLIDES.find((s) => s.layout === 'logo-anatomy');
  assert.ok(logoSlide);
  assert.equal(logoSlide.imageUrl, '/assets/stackupgrade-logo.png');

  const logoColorSlide = BRAND_DECK_SLIDES.find((s) => s.layout === 'logo-colors');
  assert.ok(logoColorSlide?.colorTokens && logoColorSlide.colorTokens.length >= 4);

  const siteColorSlide = BRAND_DECK_SLIDES.find((s) => s.layout === 'site-colors');
  assert.ok(siteColorSlide?.colorTokens && siteColorSlide.colorTokens.length >= 4);

  for (const slide of BRAND_DECK_SLIDES) {
    const clean = slide.imageUrl.replace(/^\/+/, '');
    const resolved = fs.existsSync(path.resolve(process.cwd(), clean))
      ? path.resolve(process.cwd(), clean)
      : path.resolve(process.cwd(), 'public', clean);
    assert.equal(fs.existsSync(resolved), true, `Missing asset for slide ${slide.pageNumber}: ${slide.imageUrl}`);
  }
});

test('buildBrandDeckPptxBuffer outputs a valid non-empty PPTX archive', async () => {
  const buffer = await buildBrandDeckPptxBuffer();
  assert.ok(Buffer.isBuffer(buffer));
  assert.ok(buffer.length > 50_000, `Expected PPTX > 50KB, got ${buffer.length}`);
  assert.equal(buffer.subarray(0, 2).toString('utf8'), 'PK');
});

test('buildBrandDeckPdfBuffer outputs a valid 8-page PDF document', async () => {
  const buffer = await buildBrandDeckPdfBuffer();
  assert.ok(Buffer.isBuffer(buffer));
  assert.ok(buffer.length > 50_000, `Expected PDF > 50KB, got ${buffer.length}`);
  assert.equal(buffer.subarray(0, 5).toString('utf8'), '%PDF-');
  const pageMatches = buffer.toString('latin1').match(/\/Type\s*\/Page\b/g) || [];
  assert.equal(pageMatches.length, 8);
});
