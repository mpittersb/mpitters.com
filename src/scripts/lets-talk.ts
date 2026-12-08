/**
 * Let's talk form (brief §6.1). States (data-state on the <form>):
 *   empty → focus-name → typing-name → focus-email → typing-email → filled → sending → success
 * Send button (outline): disabled until both fields are valid. A click on its row while disabled, or Enter in
 * the email field, shows what is missing next to the button.
 * Forms with data-preview are frozen (lab): only the inline fields are sized, nothing else runs.
 *
 * Sending: the button reads "Sending…" (same outline look, clicks ignored); on success the send row hides.
 * Send failure: "Something went wrong. Please try again in a moment." next to the button, which is enabled again.
 * Weekend success = the Friday message. The weekday is Madrid's (site.timeZone, brief §6.1).
 *
 * PENDIENTE (brief §6.1): send destination (see src/pages/api/contact.ts).
 */

export type LetsTalkState = 'empty' | 'focus-name' | 'typing-name' | 'focus-email' | 'typing-email' | 'filled' | 'sending' | 'success';

export const SENDING = 'Sending…';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Grow the inline input to fit its text, using the input's own font. */
function autosize(input: HTMLInputElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const style = getComputedStyle(input);
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const text = input.value;
  if (!text) {
    input.style.width = '';
    return;
  }
  const width = ctx.measureText(text).width + parseFloat(style.letterSpacing || '0') * text.length + 4;
  input.style.width = `${Math.ceil(width)}px`;
}

function weekdayIn(timeZone: string, date = new Date()) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone }).format(date);
}

/** `day` fixes the weekday (lab previews); otherwise it is today in `timeZone`. */
/** What is missing, shown next to the disabled Send button. */
export function missingMessage(name: string, email: string) {
  const noName = !name.trim();
  const badEmail = !EMAIL.test(email.trim());
  if (noName && badEmail) return 'Add your name and email.';
  if (noName) return 'Add your name.';
  return 'Add a valid email.';
}

export function successMessage(name: string, email: string, timeZone: string, day = weekdayIn(timeZone)) {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const who = `<em>${esc(name.split(' ')[0])}</em>`;
  const at = `<em>${esc(email)}</em>`;
  // Friday, Saturday and Sunday share the message (brief §6.1).
  if (day === 'Friday' || day === 'Saturday' || day === 'Sunday') {
    return `Thanks, ${who}. I'll get back to you at ${at} over the weekend if I can, or on Monday at the latest.`;
  }
  // Mon–Thu: the weekday named is tomorrow's ("today or tomorrow, Wednesday" on a Tuesday).
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const tomorrow = days[(days.indexOf(day) + 1) % 7];
  return `Thanks, ${who}. I'll get back to you at ${at} today or tomorrow, ${tomorrow}.`;
}

export function initLetsTalk() {
  document.querySelectorAll<HTMLFormElement>('form[data-lets-talk]').forEach((form) => {
    const name = form.querySelector<HTMLInputElement>('[data-field="name"]')!;
    const email = form.querySelector<HTMLInputElement>('[data-field="email"]')!;
    const honeypot = form.querySelector<HTMLInputElement>('[data-honeypot]');
    const success = form.querySelector<HTMLElement>('[data-success]')!;
    const error = form.querySelector<HTMLElement>('[data-error]')!;
    const row = form.querySelector<HTMLElement>('[data-submit-row]')!;
    const send = row.querySelector<HTMLButtonElement>('button')!;
    const sendLabel = send.querySelector<HTMLElement>('[data-label]')!;
    const idleLabel = sendLabel.textContent ?? 'Send';
    const canvas = document.createElement('canvas');
    const timeZone = form.dataset.homeTz ?? 'Europe/Madrid';

    if (form.hasAttribute('data-preview')) {
      autosize(name, canvas);
      autosize(email, canvas);
      return;
    }

    const showMissing = () => {
      error.textContent = missingMessage(name.value, email.value);
      error.hidden = false;
    };

    const setState = (state: LetsTalkState) => {
      form.dataset.state = state;
      send.disabled = state !== 'filled' && state !== 'sending';
      sendLabel.textContent = state === 'sending' ? SENDING : idleLabel;
      form.toggleAttribute('aria-busy', state === 'sending');
    };

    const update = () => {
      const active = document.activeElement;
      const hasName = name.value.trim().length > 0;
      const hasEmail = email.value.trim().length > 0;
      // As soon as a field has text, its blank line disappears and it fits the text (brief §6.1, state 3).
      name.toggleAttribute('data-filled', name.value.length > 0);
      email.toggleAttribute('data-filled', email.value.length > 0);

      if (hasName && EMAIL.test(email.value.trim())) setState('filled');
      else if (active === email) setState(hasEmail ? 'typing-email' : 'focus-email');
      else if (active === name) setState(hasName ? 'typing-name' : 'focus-name');
      else setState(hasName || hasEmail ? 'typing-name' : 'empty');
    };

    for (const input of [name, email]) {
      input.addEventListener('input', () => {
        // Typing clears the message; it comes back on the next click/Enter if something is still missing.
        autosize(input, canvas);
        error.hidden = true;
        update();
      });
      input.addEventListener('focus', update);
      input.addEventListener('blur', update);
    }

    // Enter in the name field moves to the email field instead of submitting.
    name.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        email.focus();
      }
    });
    // Enter in the email field always submits (shows the error if something is missing). Explicit, so it
    // does not depend on the browser's implicit submission while the visible send controls are hidden.
    email.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        form.requestSubmit();
      }
    });

    // The disabled button has no pointer events (CSS), so its click lands on the row.
    row.addEventListener('click', (e) => {
      if (send.disabled && form.dataset.state !== 'sending' && !error.contains(e.target as Node)) showMissing();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.dataset.state === 'sending') return;
      const payload = { name: name.value.trim(), email: email.value.trim() };
      if (!payload.name || !EMAIL.test(payload.email)) {
        showMissing();
        (!payload.name ? name : email).focus();
        return;
      }
      error.hidden = true;

      setState('sending');
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, website: honeypot?.value ?? '' }),
        });
        if (!res.ok) throw new Error(String(res.status));
        success.innerHTML = successMessage(payload.name, payload.email, timeZone);
        setState('success');
      } catch {
        error.textContent = 'Something went wrong. Please try again in a moment.';
        error.hidden = false;
        setState('filled');
      }
    });

    // Browser autofill can set values before any input event.
    autosize(name, canvas);
    autosize(email, canvas);
    update();
  });
}
