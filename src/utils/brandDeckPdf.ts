import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { BRAND_DECK_SLIDES, BrandDeckSlide } from '../data/brandDeckSlides';

const ROOT_DIR = process.cwd();
const SLIDE_WIDTH = 960;
const SLIDE_HEIGHT = 540;

const FONT_PATHS = {
  regular: '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
  bold: '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
  monoBold: '/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf',
};

function registerDeckFonts(doc: PDFKit.PDFDocument) {
  const hasRegular = fs.existsSync(FONT_PATHS.regular);
  const hasBold = fs.existsSync(FONT_PATHS.bold);
  const hasMonoBold = fs.existsSync(FONT_PATHS.monoBold);

  if (hasRegular) doc.registerFont('Body', FONT_PATHS.regular);
  if (hasBold) doc.registerFont('BodyBold', FONT_PATHS.bold);
  if (hasMonoBold) doc.registerFont('MonoBold', FONT_PATHS.monoBold);

  return {
    regular: hasRegular ? 'Body' : 'Helvetica',
    bold: hasBold ? 'BodyBold' : 'Helvetica-Bold',
    monoBold: hasMonoBold ? 'MonoBold' : 'Courier-Bold',
  };
}

type FontSet = ReturnType<typeof registerDeckFonts>;

function resolveDiskAsset(urlPath: string): string | null {
  const clean = urlPath.replace(/^\/+/, '');
  const directCandidate = path.resolve(ROOT_DIR, clean);
  if (fs.existsSync(directCandidate)) return directCandidate;

  const publicCandidate = path.resolve(ROOT_DIR, 'public', clean);
  if (fs.existsSync(publicCandidate)) return publicCandidate;

  return null;
}

function drawCoverImage(
  doc: PDFKit.PDFDocument,
  urlPath: string,
  x: number,
  y: number,
  w: number,
  h: number,
  options: { radius?: number; borderColor?: string } = {}
) {
  const filePath = resolveDiskAsset(urlPath);
  const radius = options.radius ?? 8;
  if (!filePath) return;

  doc.save();
  doc.roundedRect(x, y, w, h, radius).clip();
  doc.image(filePath, x, y, {
    cover: [w, h],
    align: 'center',
    valign: 'center',
  });
  doc.restore();

  if (options.borderColor) {
    doc.roundedRect(x, y, w, h, radius).lineWidth(0.75).strokeColor(options.borderColor).stroke();
  }
}

function drawContainImage(
  doc: PDFKit.PDFDocument,
  urlPath: string,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const filePath = resolveDiskAsset(urlPath);
  if (!filePath) return;

  doc.image(filePath, x, y, {
    fit: [w, h],
    align: 'center',
    valign: 'center',
  });
}

function drawFooterBar(doc: PDFKit.PDFDocument, fonts: FontSet, pageNumber: number, isDark: boolean) {
  const lineY = 496;
  doc
    .moveTo(42, lineY)
    .lineTo(SLIDE_WIDTH - 42, lineY)
    .lineWidth(0.6)
    .strokeColor(isDark ? '#1E293B' : '#E2E8F0')
    .stroke();

  doc
    .font(fonts.regular)
    .fontSize(8.5)
    .fillColor(isDark ? '#94A3B8' : '#64748B')
    .text(
      'StackUpgrade  ·  Get Skilled. Master Your Passion.  ·  stackupgrade@gmail.com  ·  +91 90528 16385',
      42,
      508,
      { width: 760, lineBreak: false }
    );

  doc
    .font(fonts.monoBold)
    .fontSize(9.5)
    .fillColor(isDark ? '#2DD4BF' : '#0F766E')
    .text(`0${pageNumber} / 08`, SLIDE_WIDTH - 140, 507, {
      width: 98,
      align: 'right',
      lineBreak: false,
    });
}

function drawHeader(doc: PDFKit.PDFDocument, fonts: FontSet, data: BrandDeckSlide) {
  const isDark = data.theme === 'dark';

  doc.rect(0, 0, SLIDE_WIDTH, SLIDE_HEIGHT).fill(isDark ? '#0B1528' : '#F7F9FC');

  doc
    .font(fonts.monoBold)
    .fontSize(9)
    .fillColor(isDark ? '#2DD4BF' : '#0F766E')
    .text(data.kicker.toUpperCase(), 42, 28, { width: 820, lineBreak: false });

  doc
    .font(fonts.bold)
    .fontSize(20)
    .fillColor(isDark ? '#FFFFFF' : '#0F172A')
    .text(data.title, 42, 46, { width: 876, height: 30, ellipsis: true });

  doc
    .font(fonts.regular)
    .fontSize(10.5)
    .fillColor(isDark ? '#CBD5E1' : '#475569')
    .text(data.subtitle, 42, 78, { width: 876, height: 36, lineGap: 2 });
}

export async function buildBrandDeckPdfBuffer(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: [SLIDE_WIDTH, SLIDE_HEIGHT],
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      info: {
        Title: 'Why Choose StackUpgrade & Logo Color Guide',
        Author: 'StackUpgrade',
        Subject: 'StackUpgrade Brand Identity, Courses & Color Symbolism',
      },
    });

    const fonts = registerDeckFonts(doc);
    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    BRAND_DECK_SLIDES.forEach((data, slideIdx) => {
      if (slideIdx > 0) {
        doc.addPage({ size: [SLIDE_WIDTH, SLIDE_HEIGHT], margins: { top: 0, bottom: 0, left: 0, right: 0 } });
      }

      const isDark = data.theme === 'dark';

      if (data.layout === 'cover') {
        doc.rect(0, 0, SLIDE_WIDTH, SLIDE_HEIGHT).fill('#0B1528');

        if (data.secondaryImageUrl) {
          doc.roundedRect(42, 34, 224, 62, 8).fillAndStroke('#FFFFFF', '#E2E8F0');
          drawContainImage(doc, data.secondaryImageUrl, 54, 42, 200, 46);
        }

        doc
          .font(fonts.monoBold)
          .fontSize(9.5)
          .fillColor('#2DD4BF')
          .text(data.kicker.toUpperCase(), 42, 120, { width: 450, lineBreak: false });

        doc
          .font(fonts.bold)
          .fontSize(30)
          .fillColor('#FFFFFF')
          .text(data.title, 42, 142, { width: 450, lineGap: 2 });

        doc
          .font(fonts.regular)
          .fontSize(11.5)
          .fillColor('#CBD5E1')
          .text(data.subtitle, 42, 224, { width: 445, lineGap: 3.5 });

        drawCoverImage(doc, data.imageUrl, 520, 48, 398, 300, {
          radius: 10,
          borderColor: '#334155',
        });

        const stats = data.stats || [];
        stats.forEach((stat, idx) => {
          const cardX = 42 + idx * 222;
          const cardY = 384;
          doc.roundedRect(cardX, cardY, 208, 90, 8).fillAndStroke('#13223F', '#27406B');
          doc
            .font(fonts.bold)
            .fontSize(18)
            .fillColor(idx === 1 ? '#FBBF24' : '#2DD4BF')
            .text(stat.value, cardX + 16, cardY + 18, { width: 176, lineBreak: false });
          doc
            .font(fonts.regular)
            .fontSize(10)
            .fillColor('#E2E8F0')
            .text(stat.label, cardX + 16, cardY + 50, { width: 176 });
        });

        drawFooterBar(doc, fonts, data.pageNumber, true);
        return;
      }

      drawHeader(doc, fonts, data);

      if (data.layout === 'pillars') {
        drawCoverImage(doc, data.imageUrl, 42, 134, 354, 340, {
          radius: 10,
          borderColor: '#CBD5E1',
        });

        data.highlights.forEach((item, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const cardX = 414 + col * 256;
          const cardY = 134 + row * 176;
          doc.roundedRect(cardX, cardY, 244, 164, 8).fillAndStroke('#FFFFFF', '#CBD5E1');

          doc
            .font(fonts.monoBold)
            .fontSize(8)
            .fillColor('#0F766E')
            .text((item.label || '').toUpperCase(), cardX + 16, cardY + 14, { width: 212 });

          doc
            .font(fonts.bold)
            .fontSize(11.5)
            .fillColor('#0F172A')
            .text(item.title, cardX + 16, cardY + 32, { width: 212, lineGap: 1.5 });

          doc
            .font(fonts.regular)
            .fontSize(9)
            .fillColor('#475569')
            .text(item.detail, cardX + 16, cardY + 72, { width: 212, lineGap: 2 });
        });
      } else if (data.layout === 'programs') {
        data.highlights.forEach((item, idx) => {
          const cardY = 134 + idx * 116;
          doc.roundedRect(42, cardY, 512, 104, 8).fillAndStroke('#FFFFFF', '#CBD5E1');

          doc
            .font(fonts.monoBold)
            .fontSize(8.5)
            .fillColor('#0F766E')
            .text((item.label || '').toUpperCase(), 58, cardY + 14, { width: 480 });

          doc
            .font(fonts.bold)
            .fontSize(12)
            .fillColor('#0F172A')
            .text(item.title, 58, cardY + 32, { width: 480 });

          doc
            .font(fonts.regular)
            .fontSize(9.5)
            .fillColor('#475569')
            .text(item.detail, 58, cardY + 56, { width: 480, lineGap: 2 });
        });

        drawCoverImage(doc, data.imageUrl, 574, 134, 344, 164, {
          radius: 10,
          borderColor: '#CBD5E1',
        });

        if (data.secondaryImageUrl) {
          drawCoverImage(doc, data.secondaryImageUrl, 574, 310, 344, 160, {
            radius: 10,
            borderColor: '#CBD5E1',
          });
        }
      } else if (data.layout === 'logo-anatomy') {
        doc.roundedRect(42, 134, 360, 340, 10).fillAndStroke('#FFFFFF', '#334155');
        drawContainImage(doc, data.imageUrl, 66, 206, 312, 92);

        doc
          .moveTo(66, 356)
          .lineTo(378, 356)
          .lineWidth(0.75)
          .strokeColor('#E2E8F0')
          .stroke();

        doc
          .font(fonts.monoBold)
          .fontSize(8.5)
          .fillColor('#0F172A')
          .text('3D Stacked Layers · Graduation Cap · Growth Arrow', 56, 372, {
            width: 332,
            align: 'center',
          });
        doc
          .font(fonts.regular)
          .fontSize(8.5)
          .fillColor('#64748B')
          .text('Official StackUpgrade Identity Emblem', 56, 392, {
            width: 332,
            align: 'center',
          });

        data.highlights.forEach((item, idx) => {
          const cardY = 134 + idx * 87;
          doc.roundedRect(420, cardY, 498, 77, 8).fillAndStroke('#13223F', '#27406B');
          doc
            .font(fonts.bold)
            .fontSize(10.5)
            .fillColor('#FBBF24')
            .text(`${item.label} · ${item.title}`, 436, cardY + 11, { width: 466 });
          doc
            .font(fonts.regular)
            .fontSize(9)
            .fillColor('#E2E8F0')
            .text(item.detail, 436, cardY + 30, { width: 466, lineGap: 1.8 });
        });
      } else if (data.layout === 'logo-colors' || data.layout === 'site-colors') {
        const tokens = data.colorTokens || [];
        tokens.forEach((token, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const cardX = 42 + col * 308;
          const cardY = 134 + row * 176;
          const isLightSwatch = token.hex === '#FFFFFF' || token.hex === '#F7F9FC';

          doc.roundedRect(cardX, cardY, 294, 164, 8).fillAndStroke('#FFFFFF', '#CBD5E1');
          doc
            .roundedRect(cardX + 14, cardY + 14, 266, 46, 6)
            .fillAndStroke(token.hex, isLightSwatch ? '#CBD5E1' : token.hex);

          doc
            .font(fonts.bold)
            .fontSize(11)
            .fillColor(token.textLight ? '#FFFFFF' : '#0F172A')
            .text(token.name, cardX + 24, cardY + 29, { width: 184, lineBreak: false });

          doc
            .font(fonts.monoBold)
            .fontSize(10)
            .fillColor(token.textLight ? '#FFFFFF' : '#334155')
            .text(token.hex, cardX + 204, cardY + 30, {
              width: 66,
              align: 'right',
              lineBreak: false,
            });

          doc
            .font(fonts.monoBold)
            .fontSize(8)
            .fillColor('#0F766E')
            .text(token.partUsed, cardX + 14, cardY + 69, { width: 266 });

          doc
            .font(fonts.regular)
            .fontSize(9)
            .fillColor('#334155')
            .text(token.indicates, cardX + 14, cardY + 95, { width: 266, lineGap: 2 });
        });

        if (data.layout === 'logo-colors') {
          doc.roundedRect(662, 134, 256, 112, 8).fillAndStroke('#FFFFFF', '#CBD5E1');
          drawContainImage(doc, data.imageUrl, 678, 154, 224, 72);
          if (data.secondaryImageUrl) {
            drawCoverImage(doc, data.secondaryImageUrl, 662, 260, 256, 214, {
              radius: 8,
              borderColor: '#CBD5E1',
            });
          }
        } else {
          drawCoverImage(doc, data.imageUrl, 662, 134, 256, 340, {
            radius: 10,
            borderColor: '#CBD5E1',
          });
        }
      } else if (data.layout === 'delivery') {
        data.highlights.forEach((item, idx) => {
          const cardY = 134 + idx * 116;
          doc.roundedRect(42, cardY, 468, 104, 8).fillAndStroke('#13223F', '#27406B');
          doc
            .font(fonts.monoBold)
            .fontSize(8.5)
            .fillColor('#2DD4BF')
            .text((item.label || '').toUpperCase(), 58, cardY + 14, { width: 436 });
          doc
            .font(fonts.bold)
            .fontSize(12)
            .fillColor('#FFFFFF')
            .text(item.title, 58, cardY + 32, { width: 436 });
          doc
            .font(fonts.regular)
            .fontSize(9.5)
            .fillColor('#CBD5E1')
            .text(item.detail, 58, cardY + 56, { width: 436, lineGap: 2 });
        });

        drawCoverImage(doc, data.imageUrl, 530, 134, 388, 164, {
          radius: 10,
          borderColor: '#334155',
        });

        if (data.secondaryImageUrl) {
          drawCoverImage(doc, data.secondaryImageUrl, 530, 310, 388, 160, {
            radius: 10,
            borderColor: '#334155',
          });
        }
      } else if (data.layout === 'outcomes') {
        data.highlights.forEach((item, idx) => {
          const cardY = 134 + idx * 86;
          doc.roundedRect(42, cardY, 488, 76, 8).fillAndStroke('#FFFFFF', '#CBD5E1');
          doc
            .font(fonts.bold)
            .fontSize(10)
            .fillColor('#0F766E')
            .text(`${item.label} · ${item.title}`, 58, cardY + 12, { width: 456 });
          doc
            .font(fonts.regular)
            .fontSize(9.2)
            .fillColor('#334155')
            .text(item.detail, 58, cardY + 32, { width: 456, lineGap: 1.8 });
        });

        drawCoverImage(doc, data.imageUrl, 548, 134, 370, 248, {
          radius: 10,
          borderColor: '#CBD5E1',
        });

        const stats = data.stats || [];
        stats.forEach((stat, idx) => {
          const cardX = 42 + idx * 296;
          const cardY = 400;
          doc.roundedRect(cardX, cardY, 282, 74, 8).fillAndStroke('#0F1E3D', '#1E3A8A');
          doc
            .font(fonts.monoBold)
            .fontSize(10.5)
            .fillColor('#2DD4BF')
            .text(stat.value, cardX + 16, cardY + 16, { width: 250, lineBreak: false });
          doc
            .font(fonts.regular)
            .fontSize(9)
            .fillColor('#E2E8F0')
            .text(stat.label, cardX + 16, cardY + 40, { width: 250 });
        });
      }

      drawFooterBar(doc, fonts, data.pageNumber, isDark);
    });

    doc.end();
  });
}
