import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';

/**
 * Let's talk endpoint. The only server route; everything else is prerendered (tech-brief §2).
 *
 * Delivery: Resend (2026-12-01). From web@mpitters.com to me@mpitters.com.
 * Env vars (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  Resend API key (domain mpitters.com verified in Resend) — required
 *   CONTACT_TO      optional override of the inbox (default me@mpitters.com)
 * Reply-To = the visitor's email, so a reply goes straight to them.
 * Without the API key: dev logs and answers ok; production answers 503 (the form shows the send-failure message).
 */
export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM = 'mpitters.com <web@mpitters.com>';
const TO = 'me@mpitters.com';


export const POST: APIRoute = async ({ request }) => {
  let body: { name?: unknown; email?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 200) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 320) : '';
  if (!name || !EMAIL.test(email)) {
    return Response.json({ ok: false, error: 'invalid_fields' }, { status: 422 });
  }

  // Read at runtime (Vercel function), not inlined at build.
  const key = getSecret('RESEND_API_KEY');
  const to = getSecret('CONTACT_TO') ?? TO;
  if (!key) {
    if (import.meta.env.DEV) {
      console.info('[contact] (not sent: RESEND_API_KEY missing)', { name, email });
      return Response.json({ ok: true });
    }
    console.error('[contact] RESEND_API_KEY missing');
    return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to,
      reply_to: email,
      subject: `New conversation: ${name}`,
      text: `${name} <${email}> wants to start a conversation.`,
    }),
  });
  if (!res.ok) {
    console.error('[contact] Resend', res.status, await res.text());
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
};
