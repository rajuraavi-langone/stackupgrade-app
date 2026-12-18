import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import {
  generateInitials,
  generateReferenceCode,
  validateCallbackForm,
  validateCorporateForm,
  validateReviewForm,
} from './src/utils/validation.ts';
import { buildBrandDeckPptxBuffer } from './src/utils/brandDeckPptx.ts';
import { buildBrandDeckPdfBuffer } from './src/utils/brandDeckPdf.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

function getSupabaseConfig() {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    ''
  ).trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  return { url, key };
}

let cachedClient: SupabaseClient | null = null;
let cachedConfigKey = '';

function getSupabaseClient(): SupabaseClient | null {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) return null;

  const signature = `${url}|${key}`;
  if (!cachedClient || cachedConfigKey !== signature) {
    cachedClient = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    cachedConfigKey = signature;
  }
  return cachedClient;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function formatSupabaseError(error: { code?: string; message?: string; hint?: string }) {
  if (error.code === '42501') {
    return {
      status: 502,
      error: 'Unable to save your request right now. Please try again shortly or call +91 90528 16385.',
      code: error.code,
    };
  }
  if (error.code === 'PGRST204' || error.code === '42703') {
    return {
      status: 502,
      error: 'Unable to save all fields right now. Please call +91 90528 16385 for immediate assistance.',
      code: error.code,
    };
  }
  return {
    status: 502,
    error: 'Unable to save your submission right now. Please try again shortly.',
    code: error.code || 'SUPABASE_ERROR',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const supabase = getSupabaseClient();
    res.json({ ok: true, configured: Boolean(supabase) });
  });

  app.get('/api/brand-deck.pptx', async (_req: Request, res: Response) => {
    try {
      const buffer = await buildBrandDeckPptxBuffer();
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="StackUpgrade-Why-Choose-and-Logo-Guide.pptx"'
      );
      res.setHeader('Content-Length', String(buffer.length));
      return res.send(buffer);
    } catch (err) {
      console.error('PPTX generation error:', err);
      return res.status(500).json({ error: 'Unable to generate presentation file.' });
    }
  });

  app.get('/api/brand-deck.pdf', async (_req: Request, res: Response) => {
    try {
      const buffer = await buildBrandDeckPdfBuffer();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="StackUpgrade-Why-Choose-and-Logo-Guide.pdf"'
      );
      res.setHeader('Content-Length', String(buffer.length));
      return res.send(buffer);
    } catch (err) {
      console.error('PDF generation error:', err);
      return res.status(500).json({ error: 'Unable to generate PDF file.' });
    }
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 120);
    const phone = cleanString(req.body?.phone, 30);
    const email = cleanString(req.body?.email, 160);
    const course = cleanString(req.body?.course, 140);
    const batchPreference = cleanString(req.body?.batchPreference, 80);
    const message = cleanString(req.body?.message, 1500);
    const source = cleanString(req.body?.source, 40);

    const validation = validateCallbackForm({ name, phone, email, course, message }, true);
    if (!validation.valid) {
      return res.status(400).json({ error: 'Please check the highlighted fields.', errors: validation.errors });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return res.status(503).json({
        error: 'Submission service is temporarily unavailable. Please call +91 90528 16385.',
      });
    }

    const sourcePrefixes: Record<string, string> = {
      enquire_modal: 'SYL',
      contact_form: 'ENQ',
      course_page: 'PRG',
    };
    const referenceCode = generateReferenceCode(sourcePrefixes[source] || 'CB');

    const row: Record<string, string> = {
      name,
      phone,
      email,
      course,
      reference_code: referenceCode,
    };
    if (batchPreference) row.batch_preference = batchPreference;
    if (message) row.message = message;

    const { error } = await supabase.from('enquiries').insert([row]);
    if (error) {
      console.error('Supabase enquiries insert error:', error.code, error.message);
      const formatted = formatSupabaseError(error);
      return res.status(formatted.status).json({ error: formatted.error, code: formatted.code });
    }

    return res.status(201).json({ ok: true, referenceCode });
  });

  app.post('/api/corporate-requests', async (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 120);
    const email = cleanString(req.body?.email, 160);
    const phone = cleanString(req.body?.phone, 30);
    const company = cleanString(req.body?.company, 160);
    const requirement = cleanString(req.body?.requirement, 2000);

    const validation = validateCorporateForm({ name, email, phone, company, requirement });
    if (!validation.valid) {
      return res.status(400).json({ error: 'Please check the highlighted fields.', errors: validation.errors });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return res.status(503).json({
        error: 'Submission service is temporarily unavailable. Please call +91 90528 16385.',
      });
    }

    const referenceCode = generateReferenceCode('CORP');
    const { error } = await supabase.from('corporate_requests').insert([
      {
        name,
        email,
        phone,
        company,
        requirement,
        reference_code: referenceCode,
      },
    ]);

    if (error) {
      console.error('Supabase corporate_requests insert error:', error.code, error.message);
      const formatted = formatSupabaseError(error);
      return res.status(formatted.status).json({ error: formatted.error, code: formatted.code });
    }

    return res.status(201).json({ ok: true, referenceCode });
  });

  app.get('/api/reviews', async (_req: Request, res: Response) => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return res.json({ reviews: [], configured: false });
    }

    const { data, error } = await supabase
      .from('reviews')
      .select('id, name, role, course, rating, quote, initials, created_at')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      if (error.code === '42501') {
        console.warn('Supabase reviews select awaiting anon policy:', error.code);
      } else {
        console.error('Supabase reviews select error:', error.code, error.message);
      }
      return res.json({ reviews: [], configured: true, accessRestricted: error.code === '42501' });
    }

    const reviews = (data || [])
      .filter((row) => Boolean(String(row.name || '').trim() && String(row.quote || '').trim()))
      .map((row) => ({
        id: `sb-${row.id}`,
        initials: row.initials || generateInitials(String(row.name)),
        name: String(row.name).trim(),
        role: String(row.role || 'Student').trim(),
        course: String(row.course || 'IT Training').trim(),
        rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
        quote: String(row.quote).trim(),
      }));

    return res.json({ reviews, configured: true });
  });

  app.post('/api/reviews', async (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 120);
    const course = cleanString(req.body?.course, 100);
    const role = cleanString(req.body?.role, 100) || 'Student';
    const rating = Number(req.body?.rating);
    const quote = cleanString(req.body?.quote, 1500);

    const validation = validateReviewForm({ name, course, role, rating, quote });
    if (!validation.valid) {
      return res.status(400).json({ error: 'Please check the highlighted fields.', errors: validation.errors });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return res.status(503).json({
        error: 'Submission service is temporarily unavailable. Please call +91 90528 16385.',
      });
    }

    const initials = generateInitials(name);
    const cleanRating = Math.min(5, Math.max(1, Math.round(rating)));

    const { error } = await supabase.from('reviews').insert([
      {
        name,
        course,
        role,
        rating: cleanRating,
        quote,
        initials,
      },
    ]);

    if (error) {
      console.error('Supabase reviews insert error:', error.code, error.message);
      const formatted = formatSupabaseError(error);
      return res.status(formatted.status).json({ error: formatted.error, code: formatted.code });
    }

    return res.status(201).json({
      ok: true,
      review: {
        id: `rev-${Date.now()}`,
        initials,
        name,
        role,
        course,
        rating: cleanRating,
        quote,
      },
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StackUpgrade server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
