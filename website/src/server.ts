import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({ limit: '16kb' }));

// shortcut: in-memory rate-limit Map is per-process and unbounded; replace with Redis/LRU when scaling horizontally
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = rateBuckets.get(ip);
  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  if (entry.count >= 10) return true;
  entry.count += 1;
  return false;
}

function cleanStr(val: unknown, max = 200): string {
  return typeof val === 'string' ? val.trim().slice(0, max) : '';
}

app.get('/api/whatsapp/status', (_req, res) => {
  const target = (process.env['WHATSAPP_TARGET'] || '919361015476').replace(/\D/g, '');
  const hasCloud = Boolean(process.env['WHATSAPP_CLOUD_TOKEN'] && process.env['WHATSAPP_PHONE_NUMBER_ID']);
  const hasWebhook = Boolean(process.env['WHATSAPP_WEBHOOK_URL']);
  const mode = hasCloud ? 'cloud-api' : hasWebhook ? 'webhook' : 'wa-link';
  res.json({ ok: true, mode, target });
});

app.post('/api/demo', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
    return;
  }

  const body = (req.body || {}) as Record<string, unknown>;
  if (cleanStr(body['websiteTrap'])) {
    res.status(400).json({ ok: false, error: 'Invalid submission.' });
    return;
  }

  const name = cleanStr(body['name'], 120);
  const workEmail = cleanStr(body['workEmail'], 160);
  const institution = cleanStr(body['institution'], 180);
  const role = cleanStr(body['role'], 80);
  const studentCount = cleanStr(body['studentCount'], 60);
  const phone = cleanStr(body['phone'], 40);
  const location = cleanStr(body['location'], 120);
  const campusCount = cleanStr(body['campusCount'], 20);
  const requirements = cleanStr(body['requirements'], 800);
  const consent = body['consent'] === true;

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail) || !institution || !role || !studentCount || !consent) {
    res.status(400).json({ ok: false, error: 'Missing required demo fields or consent.' });
    return;
  }

  const targetNumber = (process.env['WHATSAPP_TARGET'] || '919361015476').replace(/\D/g, '');
  const messageText = [
    '*New Mindgeek Demo Request*',
    `Name: ${name}`,
    `Email: ${workEmail}`,
    `Institution: ${institution}`,
    `Role: ${role}`,
    `Students: ${studentCount}`,
    phone ? `Phone: ${phone}` : '',
    location ? `Location: ${location}` : '',
    campusCount ? `Campuses: ${campusCount}` : '',
    requirements ? `Notes: ${requirements}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const cloudToken = process.env['WHATSAPP_CLOUD_TOKEN'];
  const phoneNumberId = process.env['WHATSAPP_PHONE_NUMBER_ID'];
  const templateName = process.env['WHATSAPP_TEMPLATE_NAME'];
  const webhookUrl = process.env['WHATSAPP_WEBHOOK_URL'];

  try {
    if (cloudToken && phoneNumberId) {
      const payload = templateName
        ? {
            messaging_product: 'whatsapp',
            to: targetNumber,
            type: 'template',
            template: {
              name: templateName,
              language: { code: process.env['WHATSAPP_TEMPLATE_LANG'] || 'en_US' },
            },
          }
        : {
            messaging_product: 'whatsapp',
            to: targetNumber,
            type: 'text',
            text: { body: messageText },
          };

      const apiRes = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cloudToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!apiRes.ok) {
        const errText = await apiRes.text().catch(() => '');
        console.error('WhatsApp Cloud API error:', apiRes.status, errText);
        res.status(502).json({ ok: false, error: 'WhatsApp API delivery failed.' });
        return;
      }
      res.json({ ok: true, mode: 'sent', channel: 'whatsapp-cloud' });
      return;
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: targetNumber,
          message: messageText,
          lead: { name, workEmail, institution, role, studentCount, phone, location, campusCount, requirements },
        }),
      });
      if (!hookRes.ok) {
        res.status(502).json({ ok: false, error: 'WhatsApp webhook delivery failed.' });
        return;
      }
      res.json({ ok: true, mode: 'sent', channel: 'webhook' });
      return;
    }

    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(messageText)}`;
    res.json({ ok: true, mode: 'wa-link', whatsappUrl });
  } catch {
    res.status(500).json({ ok: false, error: 'Failed to process demo notification.' });
  }
});

app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

export const reqHandler = createNodeRequestHandler(app);
