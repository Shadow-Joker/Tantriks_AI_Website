/**
 * Vercel Function: POST /api/contact
 * Validates a contact-form submission and emails it to the team: through Resend when
 * RESEND_API_KEY is set, otherwise through FormSubmit (formsubmit.co), sent from here so
 * visitors' browsers and ad-blockers never talk to a third party.
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      required. API key from resend.com.
 *   CONTACT_TO_EMAIL    optional. Where submissions go. Default: info@tantriks.co.in
 *   CONTACT_FROM_EMAIL  optional. Sender on a domain verified in Resend,
 *                       e.g. "Tantriks website <website@tantriks.co.in>".
 *                       Default: Resend's test sender, which only delivers to the Resend account owner.
 */

import { waitUntil } from '@vercel/functions';

declare const process: { env: Record<string, string | undefined> };

const SITE = 'https://www.tantriks.co.in';
/** How long the visitor waits for FormSubmit before we reply and let it finish in the background. */
const FORMSUBMIT_WAIT_MS = 8000;

const INTERESTS = new Set([
  'Voice receptionist',
  'Verification calls',
  'Support agent',
  'n8n automation',
  'Tantriks Cloud',
  'Dashboards',
  'Partnership',
  'Not sure yet',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

export async function POST(request: Request): Promise<Response> {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { error: 'Invalid request.' });
  }

  // Spam trap: real visitors never fill this hidden field. Pretend success.
  if (text(data.website, 200)) return json(200, { ok: true });

  const name = text(data.name, 100);
  const email = text(data.email, 200);
  const company = text(data.company, 120);
  const phone = text(data.phone, 40);
  const message = text(data.message, 4000);
  const interests = Array.isArray(data.interests)
    ? data.interests.filter((i): i is string => typeof i === 'string' && INTERESTS.has(i))
    : [];

  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return json(422, { error: 'Please fill in your name, a valid email and a message.' });
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Company', company],
    ['Phone', phone],
    ['Interested in', interests.join(', ')],
  ];
  const html = `
    <h2 style="font-family:Georgia,serif">New website enquiry</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`)
        .join('')}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const to = process.env.CONTACT_TO_EMAIL || 'info@tantriks.co.in';
  const subject = `Website enquiry from ${name}${company ? ` (${company})` : ''}`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return sendViaFormSubmit(to, subject, rows, message, email);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Tantriks website <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject,
      html,
      text: `${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}`,
    }),
  });

  if (!res.ok) return json(502, { error: 'The message could not be delivered.' });
  return json(200, { ok: true });
}

/**
 * FormSubmit can take 30-40 s to answer. Wait a few seconds so an outright refusal
 * (e.g. the inbox has not clicked FormSubmit's activation link) reaches the visitor as
 * an error with the email fallback; if it is still working after that, reply right away
 * and let the delivery finish in the background.
 */
async function sendViaFormSubmit(
  to: string,
  subject: string,
  rows: [string, string][],
  message: string,
  replyTo: string
): Promise<Response> {
  const fields: Record<string, string> = Object.fromEntries(rows.map(([k, v]) => [k, v || '-']));
  const delivery = fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: SITE,
      Referer: `${SITE}/contact-us`,
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _replyto: replyTo,
      ...fields,
      Message: message,
    }),
  })
    .then(async (res) => {
      const body = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      const ok = res.ok && (body.success === true || body.success === 'true');
      if (!ok) console.error('FormSubmit refused the enquiry', res.status, body.message);
      return ok;
    })
    .catch((err: unknown) => {
      console.error('FormSubmit request failed', err);
      return false;
    });

  const early = await Promise.race([
    delivery,
    new Promise<'pending'>((resolve) => setTimeout(() => resolve('pending'), FORMSUBMIT_WAIT_MS)),
  ]);
  if (early === 'pending') {
    waitUntil(delivery);
    return json(202, { ok: true });
  }
  return early ? json(200, { ok: true }) : json(502, { error: 'The message could not be delivered.' });
}
