import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[]>;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

// In-memory rate limiting per IP within warm serverless instances
const submissionLog = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const ALLOWED_PACKAGES = new Set(['Starter', 'Growth', 'Pro', 'Not Sure']);

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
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

function parseBody(rawBody: unknown): Record<string, unknown> | null {
  if (!rawBody) return null;
  if (typeof rawBody === 'string') {
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }
  if (typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    return rawBody as Record<string, unknown>;
  }
  return null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET' && req.url?.startsWith('/api/health')) {
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = parseBody(req.body);
  if (!body) {
    return res.status(400).json({ error: 'Invalid request payload.' });
  }

  // Honeypot check (bots fill hidden fields)
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    return res.status(400).json({ error: 'Spam protection triggered.' });
  }

  // Minimum form dwell time check (1.5 seconds)
  if (typeof body.loadedAt === 'number' && Date.now() - body.loadedAt < 1500) {
    return res
      .status(400)
      .json({ error: 'Please take a moment to complete the form before submitting.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many inquiries sent recently. Please email Jilani@cliptosocial.com directly.',
    });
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
    return res.status(400).json({ error: 'Please provide your name (2–120 characters).' });
  }
  if (businessName.length < 2 || businessName.length > 160) {
    return res.status(400).json({ error: 'Please provide your business name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (phone && !/^[+\d\s().-]{7,20}$/.test(phone)) {
    return res.status(400).json({ error: 'Phone or WhatsApp number format is invalid.' });
  }
  if (businessType.length < 2 || businessType.length > 120) {
    return res.status(400).json({ error: 'Please select your business type.' });
  }
  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ error: 'Please enter a message (10–2000 characters).' });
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
        return res.status(502).json({
          error:
            'Email provider rejected the dispatch. Please email Jilani@cliptosocial.com directly.',
        });
      }

      return res.status(200).json({
        delivered: true,
        emailConfigured: true,
        message: `Thank you, ${name}. Your inquiry has been emailed to ${toEmail}.`,
      });
    } catch {
      return res.status(502).json({
        error:
          'Could not reach the email delivery service. Please email Jilani@cliptosocial.com directly.',
      });
    }
  }

  // Honest fallback when RESEND_API_KEY is not configured yet
  return res.status(200).json({
    delivered: false,
    emailConfigured: false,
    message: `Thank you, ${name}. Your details passed validation, and no automated email provider is configured on this server yet—please click below to send your pre-filled inquiry to ${toEmail}.`,
  });
}
