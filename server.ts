import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Simple in-memory rate limiting per IP for contact form spam protection
const submissionLog = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const ALLOWED_PACKAGES = new Set(['Starter', 'Growth', 'Pro', 'Not Sure']);

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    submissionLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissionLog.set(ip, recent);
  return false;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  // Serve uploaded media assets with proper video MIME types and byte-range support
  app.use(
    '/assets',
    express.static(path.resolve(__dirname, 'public/assets'), {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.m4v')) {
          res.setHeader('Content-Type', 'video/mp4');
        }
      },
    })
  );

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Contact form API with validation, honeypot, timing check, and optional Resend dispatch
  app.post('/api/contact', async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check (bots fill hidden fields)
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ error: 'Spam protection triggered.' });
      return;
    }

    // Minimum form dwell time check (1.5 seconds)
    if (typeof body.loadedAt === 'number' && Date.now() - body.loadedAt < 1500) {
      res.status(400).json({ error: 'Please take a moment to complete the form before submitting.' });
      return;
    }

    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries sent recently. Please email Jilani@cliptosocial.com directly.',
      });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const businessType = typeof body.businessType === 'string' ? body.businessType.trim() : '';
    const packageInterested =
      typeof body.packageInterested === 'string' && ALLOWED_PACKAGES.has(body.packageInterested)
        ? body.packageInterested
        : 'Not Sure';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please provide your name (2–120 characters).' });
      return;
    }
    if (businessName.length < 2 || businessName.length > 160) {
      res.status(400).json({ error: 'Please provide your business name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (phone && !/^[+\d\s().-]{7,20}$/.test(phone)) {
      res.status(400).json({ error: 'Phone or WhatsApp number format is invalid.' });
      return;
    }
    if (businessType.length < 2 || businessType.length > 120) {
      res.status(400).json({ error: 'Please select your business type.' });
      return;
    }
    if (message.length < 10 || message.length > 2000) {
      res.status(400).json({ error: 'Please enter a message (10–2000 characters).' });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'Jilani@cliptosocial.com';

    if (resendApiKey) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'ClipToSocial Website <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: email,
            subject: `New ClipToSocial Inquiry (${packageInterested}) — ${businessName}`,
            text: [
              `Name: ${name}`,
              `Business Name: ${businessName}`,
              `Email: ${email}`,
              `Phone / WhatsApp: ${phone || 'Not provided'}`,
              `Business Type: ${businessType}`,
              `Package Interested In: ${packageInterested}`,
              '',
              'Message:',
              message,
            ].join('\n'),
          }),
        });

        if (!resendResponse.ok) {
          res.status(502).json({
            error:
              'Email provider rejected the dispatch. Please email Jilani@cliptosocial.com directly.',
          });
          return;
        }

        res.json({
          delivered: true,
          emailConfigured: true,
          message: `Thank you, ${name}. Your inquiry has been emailed to ${toEmail}.`,
        });
        return;
      } catch {
        res.status(502).json({
          error:
            'Could not reach the email delivery service. Please email Jilani@cliptosocial.com directly.',
        });
        return;
      }
    }

    // Honest fallback when RESEND_API_KEY is not configured yet
    res.json({
      delivered: false,
      emailConfigured: false,
      message: `Thank you, ${name}. Your details passed validation, and no automated email provider is configured on this server yet—please click below to send your pre-filled inquiry to ${toEmail}.`,
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClipToSocial server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
