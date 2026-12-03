import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import nodemailer from 'nodemailer';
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

function getNotificationTargets() {
  return {
    whatsappTarget: (process.env['WHATSAPP_TARGET'] || '919361015476').replace(/\D/g, ''),
    emailTarget: (process.env['NOTIFICATION_EMAIL'] || 'sagayarajgilbert@gmail.com').trim(),
  };
}

function getChannelModes() {
  const hasWaCloud = Boolean(process.env['WHATSAPP_CLOUD_TOKEN'] && process.env['WHATSAPP_PHONE_NUMBER_ID']);
  const hasWaWebhook = Boolean(process.env['WHATSAPP_WEBHOOK_URL']);
  const hasResend = Boolean(process.env['RESEND_API_KEY']);
  const hasSmtp = Boolean(process.env['SMTP_USER'] && process.env['SMTP_PASS']);
  return {
    whatsappMode: hasWaCloud ? 'cloud-api' : hasWaWebhook ? 'webhook' : 'wa-link',
    emailMode: hasResend ? 'resend' : hasSmtp ? 'smtp' : 'mailto-link',
  };
}

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'mindgeek-website',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/whatsapp/status', (_req, res) => {
  const { whatsappTarget, emailTarget } = getNotificationTargets();
  const { whatsappMode, emailMode } = getChannelModes();
  res.json({ ok: true, mode: whatsappMode, target: whatsappTarget, emailMode, emailTarget });
});

app.get('/api/notifications/status', (_req, res) => {
  const { whatsappTarget, emailTarget } = getNotificationTargets();
  const { whatsappMode, emailMode } = getChannelModes();
  res.json({ ok: true, whatsappMode, whatsappTarget, emailMode, emailTarget });
});

async function dispatchWhatsApp(
  targetNumber: string,
  messageText: string,
  lead: Record<string, string>,
): Promise<{ sent: boolean; whatsappUrl?: string; error?: boolean }> {
  const cloudToken = process.env['WHATSAPP_CLOUD_TOKEN'];
  const phoneNumberId = process.env['WHATSAPP_PHONE_NUMBER_ID'];
  const templateName = process.env['WHATSAPP_TEMPLATE_NAME'];
  const webhookUrl = process.env['WHATSAPP_WEBHOOK_URL'];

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
      headers: { Authorization: `Bearer ${cloudToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!apiRes.ok) {
      console.error('WhatsApp Cloud API error:', apiRes.status, await apiRes.text().catch(() => ''));
      return { sent: false, error: true, whatsappUrl: `https://wa.me/${targetNumber}?text=${encodeURIComponent(messageText)}` };
    }
    return { sent: true };
  }

  if (webhookUrl) {
    const hookRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: targetNumber, message: messageText, lead }),
    });
    if (!hookRes.ok) {
      console.error('WhatsApp webhook error:', hookRes.status);
      return { sent: false, error: true, whatsappUrl: `https://wa.me/${targetNumber}?text=${encodeURIComponent(messageText)}` };
    }
    return { sent: true };
  }

  return { sent: false, whatsappUrl: `https://wa.me/${targetNumber}?text=${encodeURIComponent(messageText)}` };
}

async function dispatchEmail(
  toEmail: string,
  subject: string,
  plainText: string,
  replyTo: string,
): Promise<{ sent: boolean; mailtoUrl?: string; error?: boolean }> {
  const resendKey = process.env['RESEND_API_KEY'];
  const smtpUser = process.env['SMTP_USER'];
  const smtpPass = process.env['SMTP_PASS'];
  const fallbackUrl = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`;

  if (resendKey) {
    const from = process.env['RESEND_FROM'] || 'Mindgeek Website <onboarding@resend.dev>';
    const apiRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [toEmail], reply_to: replyTo, subject, text: plainText }),
    });
    if (!apiRes.ok) {
      console.error('Resend API error:', apiRes.status, await apiRes.text().catch(() => ''));
      return { sent: false, error: true, mailtoUrl: fallbackUrl };
    }
    return { sent: true };
  }

  if (smtpUser && smtpPass) {
    try {
      const host = process.env['SMTP_HOST'] || 'smtp.gmail.com';
      const port = Number(process.env['SMTP_PORT'] || 465);
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: process.env['SMTP_FROM'] || `"Mindgeek Demo" <${smtpUser}>`,
        to: toEmail,
        replyTo,
        subject,
        text: plainText,
      });
      return { sent: true };
    } catch (err) {
      console.error('SMTP sendMail error:', err);
      return { sent: false, error: true, mailtoUrl: fallbackUrl };
    }
  }

  return { sent: false, mailtoUrl: fallbackUrl };
}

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

  const { whatsappTarget, emailTarget } = getNotificationTargets();
  const lead = { name, workEmail, institution, role, studentCount, phone, location, campusCount, requirements };
  const detailsLines = [
    `Name: ${name}`,
    `Email: ${workEmail}`,
    `Institution: ${institution}`,
    `Role: ${role}`,
    `Students: ${studentCount}`,
    phone ? `Phone: ${phone}` : '',
    location ? `Location: ${location}` : '',
    campusCount ? `Campuses: ${campusCount}` : '',
    requirements ? `Notes: ${requirements}` : '',
  ].filter(Boolean);

  const whatsappText = ['*New Mindgeek Demo Request*', ...detailsLines].join('\n');
  const emailSubject = `New Mindgeek Demo Request — ${institution}`;
  const emailText = ['New Mindgeek Demo Request', '-------------------------', ...detailsLines].join('\n');

  try {
    const [waResult, emailResult] = await Promise.all([
      dispatchWhatsApp(whatsappTarget, whatsappText, lead),
      dispatchEmail(emailTarget, emailSubject, emailText, workEmail),
    ]);

    const anySent = waResult.sent || emailResult.sent;
    res.json({
      ok: true,
      mode: anySent ? 'sent' : 'wa-link',
      whatsappSent: waResult.sent,
      emailSent: emailResult.sent,
      whatsappUrl: waResult.whatsappUrl || null,
      mailtoUrl: emailResult.mailtoUrl || null,
    });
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
