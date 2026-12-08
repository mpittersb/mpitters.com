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
 *
 * Abuse protection (no extra services):
 *   - Origin must be the site's domain (astro.config `site`, with or without www) or the deployment's own
 *     origin (Vercel previews, dev). Missing or foreign Origin → 403. Astro's checkOrigin skips JSON bodies.
 *   - Honeypot field `website`: hidden in the form; if it is filled, answer ok and send nothing.
 */
export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM = 'mpitters.com <web@mpitters.com>';
const TO = 'me@mpitters.com';

function allowedOrigins(request: Request): Set<string> {
  const allowed = new Set([new URL(request.url).origin]);
  const site = import.meta.env.SITE;
  if (site) {
    const url = new URL(site);
    allowed.add(url.origin);
    const bare = url.hostname.replace(/^www\./, '');
    allowed.add(`${url.protocol}//${bare}`);
    allowed.add(`${url.protocol}//www.${bare}`);
  }
  return allowed;
}


export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (!origin || !allowedOrigins(request).has(origin)) {
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }

  let body: { name?: unknown; email?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot filled: a bot. Pretend it worked.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return Response.json({ ok: true });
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
