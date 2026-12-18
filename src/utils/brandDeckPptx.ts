import fs from 'fs';
import path from 'path';
import PptxGenJS from 'pptxgenjs';
import { BRAND_DECK_SLIDES, BrandDeckSlide } from '../data/brandDeckSlides';

const ROOT_DIR = process.cwd();

function resolveDiskAsset(urlPath: string): string | null {
  const clean = urlPath.replace(/^\/+/, '');
  const directCandidate = path.resolve(ROOT_DIR, clean);
  if (fs.existsSync(directCandidate)) return directCandidate;

  const publicCandidate = path.resolve(ROOT_DIR, 'public', clean);
  if (fs.existsSync(publicCandidate)) return publicCandidate;

  return null;
}

function addFooterBar(slide: PptxGenJS.Slide, pageNumber: number, isDark: boolean) {
  const textColor = isDark ? '94A3B8' : '64748B';
  const accentColor = isDark ? '2DD4BF' : '0F766E';

  slide.addText('StackUpgrade · Get Skilled. Master Your Passion. · stackupgrade@gmail.com · +91 90528 16385', {
    x: 0.6,
    y: 7.02,
    w: 10.6,
    h: 0.3,
    fontFace: 'DM Sans',
    fontSize: 9.5,
    color: textColor,
  });

  slide.addText(`0${pageNumber} / 08`, {
    x: 11.4,
    y: 7.02,
    w: 1.33,
    h: 0.3,
    align: 'right',
    fontFace: 'Consolas',
    fontSize: 10,
    bold: true,
    color: accentColor,
  });
}

function addImageSafe(
  slide: PptxGenJS.Slide,
  urlPath: string,
  opts: PptxGenJS.ImageProps
) {
  const filePath = resolveDiskAsset(urlPath);
  if (!filePath) return;
  slide.addImage({ path: filePath, ...opts });
}

function renderSlideHeader(slide: PptxGenJS.Slide, data: BrandDeckSlide) {
  const isDark = data.theme === 'dark';
  slide.background = { color: isDark ? '0B1528' : 'F7F9FC' };

  slide.addText(data.kicker.toUpperCase(), {
    x: 0.6,
    y: 0.42,
    w: 10.5,
    h: 0.28,
    fontFace: 'Consolas',
    fontSize: 10.5,
    bold: true,
    color: isDark ? '2DD4BF' : '0F766E',
  });

  slide.addText(data.title, {
    x: 0.6,
    y: 0.74,
    w: 12.1,
    h: 0.56,
    fontFace: 'Plus Jakarta Sans',
    fontSize: 25,
    bold: true,
    color: isDark ? 'FFFFFF' : '0F172A',
  });

  slide.addText(data.subtitle, {
    x: 0.6,
    y: 1.32,
    w: 11.8,
    h: 0.5,
    fontFace: 'DM Sans',
    fontSize: 12.5,
    color: isDark ? 'CBD5E1' : '475569',
  });
}

export async function buildBrandDeckPptxBuffer(): Promise<Buffer> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'StackUpgrade';
  pptx.company = 'StackUpgrade IT Coaching Institute';
  pptx.title = 'Why Choose StackUpgrade & Logo Color Guide';
  pptx.subject = 'StackUpgrade Brand Identity, Courses & Color Symbolism';

  for (const data of BRAND_DECK_SLIDES) {
    const slide = pptx.addSlide();
    const isDark = data.theme === 'dark';

    if (data.layout === 'cover') {
      slide.background = { color: '0B1528' };

      if (data.secondaryImageUrl) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.6,
          y: 0.45,
          w: 3.15,
          h: 0.92,
          fill: { color: 'FFFFFF' },
          line: { color: 'E2E8F0', width: 1 },
          rectRadius: 0.08,
        });
        addImageSafe(slide, data.secondaryImageUrl, {
          x: 0.76,
          y: 0.54,
          w: 2.83,
          h: 0.74,
          sizing: { type: 'contain', w: 2.83, h: 0.74 },
        });
      }

      slide.addText(data.kicker.toUpperCase(), {
        x: 0.6,
        y: 1.65,
        w: 6.4,
        h: 0.28,
        fontFace: 'Consolas',
        fontSize: 11,
        bold: true,
        color: '2DD4BF',
      });

      slide.addText(data.title, {
        x: 0.6,
        y: 2.02,
        w: 6.5,
        h: 0.95,
        fontFace: 'Plus Jakarta Sans',
        fontSize: 34,
        bold: true,
        color: 'FFFFFF',
      });

      slide.addText(data.subtitle, {
        x: 0.6,
        y: 3.05,
        w: 6.3,
        h: 1.1,
        fontFace: 'DM Sans',
        fontSize: 14,
        color: 'CBD5E1',
      });

      addImageSafe(slide, data.imageUrl, {
        x: 7.25,
        y: 0.75,
        w: 5.48,
        h: 4.15,
        sizing: { type: 'cover', w: 5.48, h: 4.15 },
      });

      const stats = data.stats || [];
      stats.forEach((stat, idx) => {
        const cardX = 0.6 + idx * 3.06;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: cardX,
          y: 5.35,
          w: 2.88,
          h: 1.28,
          fill: { color: '13223F' },
          line: { color: '27406B', width: 1 },
          rectRadius: 0.08,
        });
        slide.addText(stat.value, {
          x: cardX + 0.18,
          y: 5.52,
          w: 2.52,
          h: 0.48,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 22,
          bold: true,
          color: idx === 1 ? 'FBBF24' : '2DD4BF',
        });
        slide.addText(stat.label, {
          x: cardX + 0.18,
          y: 6.06,
          w: 2.52,
          h: 0.35,
          fontFace: 'DM Sans',
          fontSize: 11.5,
          color: 'E2E8F0',
        });
      });

      addFooterBar(slide, data.pageNumber, true);
      continue;
    }

    renderSlideHeader(slide, data);

    if (data.layout === 'pillars') {
      addImageSafe(slide, data.imageUrl, {
        x: 0.6,
        y: 2.05,
        w: 5.0,
        h: 4.65,
        sizing: { type: 'cover', w: 5.0, h: 4.65 },
      });

      data.highlights.forEach((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cardX = 5.9 + col * 3.48;
        const cardY = 2.05 + row * 2.4;

        slide.addShape(pptx.ShapeType.roundRect, {
          x: cardX,
          y: cardY,
          w: 3.32,
          h: 2.22,
          fill: { color: 'FFFFFF' },
          line: { color: 'CBD5E1', width: 1 },
          rectRadius: 0.08,
        });

        slide.addText((item.label || '').toUpperCase(), {
          x: cardX + 0.18,
          y: cardY + 0.16,
          w: 2.96,
          h: 0.24,
          fontFace: 'Consolas',
          fontSize: 9.5,
          bold: true,
          color: '0F766E',
        });

        slide.addText(item.title, {
          x: cardX + 0.18,
          y: cardY + 0.44,
          w: 2.96,
          h: 0.48,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 14,
          bold: true,
          color: '0F172A',
        });

        slide.addText(item.detail, {
          x: cardX + 0.18,
          y: cardY + 0.96,
          w: 2.96,
          h: 1.12,
          fontFace: 'DM Sans',
          fontSize: 11,
          color: '475569',
        });
      });
    } else if (data.layout === 'programs') {
      data.highlights.forEach((item, idx) => {
        const cardY = 2.02 + idx * 1.56;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.6,
          y: cardY,
          w: 7.05,
          h: 1.38,
          fill: { color: 'FFFFFF' },
          line: { color: 'CBD5E1', width: 1 },
          rectRadius: 0.08,
        });

        slide.addText((item.label || '').toUpperCase(), {
          x: 0.82,
          y: cardY + 0.14,
          w: 6.6,
          h: 0.24,
          fontFace: 'Consolas',
          fontSize: 10,
          bold: true,
          color: '0F766E',
        });

        slide.addText(item.title, {
          x: 0.82,
          y: cardY + 0.4,
          w: 6.6,
          h: 0.36,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 14.5,
          bold: true,
          color: '0F172A',
        });

        slide.addText(item.detail, {
          x: 0.82,
          y: cardY + 0.8,
          w: 6.6,
          h: 0.48,
          fontFace: 'DM Sans',
          fontSize: 11,
          color: '475569',
        });
      });

      addImageSafe(slide, data.imageUrl, {
        x: 7.95,
        y: 2.02,
        w: 4.78,
        h: 2.35,
        sizing: { type: 'cover', w: 4.78, h: 2.35 },
      });

      if (data.secondaryImageUrl) {
        addImageSafe(slide, data.secondaryImageUrl, {
          x: 7.95,
          y: 4.52,
          w: 4.78,
          h: 2.05,
          sizing: { type: 'cover', w: 4.78, h: 2.05 },
        });
      }
    } else if (data.layout === 'logo-anatomy') {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 2.08,
        w: 5.1,
        h: 4.58,
        fill: { color: 'FFFFFF' },
        line: { color: '334155', width: 1 },
        rectRadius: 0.1,
      });

      addImageSafe(slide, data.imageUrl, {
        x: 0.85,
        y: 3.1,
        w: 4.6,
        h: 1.35,
        sizing: { type: 'contain', w: 4.6, h: 1.35 },
      });

      slide.addText('Stacked Layers + Graduation Cap + Upward Orange Arrow', {
        x: 0.85,
        y: 5.05,
        w: 4.6,
        h: 0.6,
        align: 'center',
        fontFace: 'Consolas',
        fontSize: 11,
        color: '334155',
      });

      data.highlights.forEach((item, idx) => {
        const cardY = 2.08 + idx * 1.16;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 6.0,
          y: cardY,
          w: 6.73,
          h: 1.04,
          fill: { color: '13223F' },
          line: { color: '27406B', width: 1 },
          rectRadius: 0.08,
        });

        slide.addText(`${(item.label || '').toUpperCase()}  ·  ${item.title}`, {
          x: 6.22,
          y: cardY + 0.12,
          w: 6.3,
          h: 0.3,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 13,
          bold: true,
          color: 'FBBF24',
        });

        slide.addText(item.detail, {
          x: 6.22,
          y: cardY + 0.44,
          w: 6.3,
          h: 0.52,
          fontFace: 'DM Sans',
          fontSize: 10.8,
          color: 'E2E8F0',
        });
      });
    } else if (data.layout === 'logo-colors' || data.layout === 'site-colors') {
      const tokens = data.colorTokens || [];
      tokens.forEach((token, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cardX = 0.6 + col * 4.28;
        const cardY = 2.05 + row * 2.38;
        const hexClean = token.hex.replace('#', '');

        slide.addShape(pptx.ShapeType.roundRect, {
          x: cardX,
          y: cardY,
          w: 4.08,
          h: 2.2,
          fill: { color: 'FFFFFF' },
          line: { color: 'CBD5E1', width: 1 },
          rectRadius: 0.08,
        });

        slide.addShape(pptx.ShapeType.roundRect, {
          x: cardX + 0.18,
          y: cardY + 0.18,
          w: 3.72,
          h: 0.64,
          fill: { color: hexClean },
          line: { color: hexClean === 'FFFFFF' || hexClean === 'F7F9FC' ? 'CBD5E1' : hexClean, width: 1 },
          rectRadius: 0.06,
        });

        slide.addText(`${token.name}   ${token.hex}`, {
          x: cardX + 0.32,
          y: cardY + 0.32,
          w: 3.44,
          h: 0.36,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 12.5,
          bold: true,
          color: token.textLight ? 'FFFFFF' : '0F172A',
        });

        slide.addText(token.partUsed, {
          x: cardX + 0.18,
          y: cardY + 0.92,
          w: 3.72,
          h: 0.3,
          fontFace: 'Consolas',
          fontSize: 9.5,
          bold: true,
          color: '0F766E',
        });

        slide.addText(token.indicates, {
          x: cardX + 0.18,
          y: cardY + 1.24,
          w: 3.72,
          h: 0.85,
          fontFace: 'DM Sans',
          fontSize: 10.8,
          color: '334155',
        });
      });

      if (data.layout === 'logo-colors') {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 9.22,
          y: 2.05,
          w: 3.51,
          h: 1.5,
          fill: { color: 'FFFFFF' },
          line: { color: 'CBD5E1', width: 1 },
          rectRadius: 0.08,
        });
        addImageSafe(slide, data.imageUrl, {
          x: 9.42,
          y: 2.38,
          w: 3.1,
          h: 0.86,
          sizing: { type: 'contain', w: 3.1, h: 0.86 },
        });
        if (data.secondaryImageUrl) {
          addImageSafe(slide, data.secondaryImageUrl, {
            x: 9.22,
            y: 3.72,
            w: 3.51,
            h: 2.9,
            sizing: { type: 'cover', w: 3.51, h: 2.9 },
          });
        }
      } else {
        addImageSafe(slide, data.imageUrl, {
          x: 9.22,
          y: 2.05,
          w: 3.51,
          h: 4.58,
          sizing: { type: 'cover', w: 3.51, h: 4.58 },
        });
      }
    } else if (data.layout === 'delivery') {
      data.highlights.forEach((item, idx) => {
        const cardY = 2.05 + idx * 1.56;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.6,
          y: cardY,
          w: 6.45,
          h: 1.38,
          fill: { color: '13223F' },
          line: { color: '27406B', width: 1 },
          rectRadius: 0.08,
        });

        slide.addText((item.label || '').toUpperCase(), {
          x: 0.82,
          y: cardY + 0.14,
          w: 6.0,
          h: 0.25,
          fontFace: 'Consolas',
          fontSize: 10,
          bold: true,
          color: '2DD4BF',
        });

        slide.addText(item.title, {
          x: 0.82,
          y: cardY + 0.4,
          w: 6.0,
          h: 0.36,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 15,
          bold: true,
          color: 'FFFFFF',
        });

        slide.addText(item.detail, {
          x: 0.82,
          y: cardY + 0.78,
          w: 6.0,
          h: 0.5,
          fontFace: 'DM Sans',
          fontSize: 11.2,
          color: 'CBD5E1',
        });
      });

      addImageSafe(slide, data.imageUrl, {
        x: 7.35,
        y: 2.05,
        w: 5.38,
        h: 2.35,
        sizing: { type: 'cover', w: 5.38, h: 2.35 },
      });

      if (data.secondaryImageUrl) {
        addImageSafe(slide, data.secondaryImageUrl, {
          x: 7.35,
          y: 4.55,
          w: 5.38,
          h: 2.0,
          sizing: { type: 'cover', w: 5.38, h: 2.0 },
        });
      }
    } else if (data.layout === 'outcomes') {
      data.highlights.forEach((item, idx) => {
        const cardY = 2.02 + idx * 1.18;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.6,
          y: cardY,
          w: 6.7,
          h: 1.04,
          fill: { color: 'FFFFFF' },
          line: { color: 'CBD5E1', width: 1 },
          rectRadius: 0.08,
        });

        slide.addText(`${(item.label || '').toUpperCase()}  ·  ${item.title}`, {
          x: 0.82,
          y: cardY + 0.14,
          w: 6.26,
          h: 0.28,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 12.5,
          bold: true,
          color: '0F766E',
        });

        slide.addText(item.detail, {
          x: 0.82,
          y: cardY + 0.46,
          w: 6.26,
          h: 0.46,
          fontFace: 'DM Sans',
          fontSize: 11,
          color: '334155',
        });
      });

      addImageSafe(slide, data.imageUrl, {
        x: 7.6,
        y: 2.02,
        w: 5.13,
        h: 3.38,
        sizing: { type: 'cover', w: 5.13, h: 3.38 },
      });

      const stats = data.stats || [];
      stats.forEach((stat, idx) => {
        const cardX = 0.6 + idx * 4.1;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: cardX,
          y: 5.64,
          w: 3.92,
          h: 1.02,
          fill: { color: '0F1E3D' },
          line: { color: '1E3A8A', width: 1 },
          rectRadius: 0.08,
        });
        slide.addText(stat.value, {
          x: cardX + 0.2,
          y: 5.76,
          w: 3.52,
          h: 0.36,
          fontFace: 'Plus Jakarta Sans',
          fontSize: 14,
          bold: true,
          color: '2DD4BF',
        });
        slide.addText(stat.label, {
          x: cardX + 0.2,
          y: 6.18,
          w: 3.52,
          h: 0.32,
          fontFace: 'DM Sans',
          fontSize: 10.5,
          color: 'E2E8F0',
        });
      });
    }

    addFooterBar(slide, data.pageNumber, isDark);
  }

  const output = await pptx.write({ outputType: 'nodebuffer' });
  return Buffer.isBuffer(output) ? output : Buffer.from(output as Uint8Array);
}
