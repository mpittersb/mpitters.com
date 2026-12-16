/**
 * Time zone metric (brief §6.2). Computes the visitor's offset from Matt's time zone with Intl, client-side.
 *  - Country: from the browser time zone, via the tz → country table that TimeZone.astro embeds
 *    (data-tz-country). Unknown (e.g. "UTC") → globe icon instead of a flag.
 *  - Half-hour (and 45-min) offsets are shown as they are: "+4.5H", "+4.75H".
 *  - Ahead (visitor later than Madrid): data-ahead → the visitor flag goes to the right.
 *  - Same time zone: data-same → no line, the two flags overlap.
 */

function offsetMinutes(timeZone: string, at = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(at);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  return Math.round((asUtc - at.getTime()) / 60000);
}

export function initTimeZone() {
  document.querySelectorAll<HTMLElement>('[data-timezone]').forEach((el) => {
    const homeTz = el.dataset.homeTz ?? 'Europe/Madrid';
    const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const diffHours = (offsetMinutes(visitorTz) - offsetMinutes(homeTz)) / 60;

    const caption = el.querySelector('[data-tz-caption]')!;
    const offset = el.querySelector('[data-tz-offset]')!;
    const abs = Math.abs(diffHours);
    const hours = `${Math.round(abs * 100) / 100}`;

    if (diffHours === 0) {
      caption.textContent = "We're in the same time zone";
      offset.textContent = '0H';
    } else {
      caption.textContent = `We're ${hours} hour${abs === 1 ? '' : 's'} apart`;
      offset.textContent = `${diffHours < 0 ? '−' : '+'}${hours}H`;
    }

    el.toggleAttribute('data-ahead', diffHours > 0);
    el.toggleAttribute('data-same', diffHours === 0);

    const flags = JSON.parse(el.dataset.flags ?? '{}') as Record<string, string>;
    const tzCountry = JSON.parse(el.dataset.tzCountry ?? '{}') as Record<string, string>;
    const country = tzCountry[visitorTz];
    const img = el.querySelector<HTMLImageElement>('[data-tz-you] img');
    const globe = el.querySelector<HTMLElement>('[data-tz-globe]');
    if (img && country && flags[country]) {
      img.src = flags[country];
      img.hidden = false;
    } else if (globe) globe.hidden = false;

    el.classList.remove('invisible');
  });
}
