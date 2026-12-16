/**
 * Single work slider behaviour (WorkSlider.astro), ported from the encaje lab
 * (docs/single-work-handoff/lab-reference.html: render(), go(), overlay()).
 *
 * - Thumbs, the arrow buttons and the ← → keys move through the pieces and wrap around.
 * - The selected thumb is scrolled to the centre of the rail / strip (smooth).
 * - The tab labels (piece label, counter) animate their width when the piece changes.
 * - Overlay scrollbar for the thumbs and for any stage that scrolls: hidden until scrolling, fades out after 0.9 s,
 *   3 wide, 4 from the edge, draggable. Never below 768 (where the mobile values apply).
 * - Strip pieces: minimap (visible part in colour, click to jump); horizontal movement = native scroll only.
 *   Their overlay bar is an indicator only (no drag, no grab cursor).
 */

const DESKTOP_VALUES = window.matchMedia('(min-width: 768px)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const behavior = (): ScrollBehavior => (reduceMotion.matches ? 'auto' : 'smooth');
const pad = (n: number) => String(n).padStart(2, '0');

export function initWorkSlider(root: HTMLElement) {
  const pieces = [...root.querySelectorAll<HTMLElement>('[data-piece]')];
  const thumbs = [...root.querySelectorAll<HTMLButtonElement>('[data-thumb]')];
  const rail = root.querySelector<HTMLElement>('[data-thumbs]');
  const fade = root.querySelector<HTMLElement>('[data-thumbs-fade]');
  const labelText = root.querySelector<HTMLElement>('[data-tab-text="label"]');
  const counterText = root.querySelector<HTMLElement>('[data-tab-text="counter"]');
  if (!pieces.length || !rail) return;

  let current = 0;
  const overlays = new Map<HTMLElement, () => void>();

  function centreThumb(smooth: boolean) {
    const thumb = thumbs[current];
    if (!rail || !thumb) return;
    const sr = rail.getBoundingClientRect();
    const r = thumb.getBoundingClientRect();
    const vertical = rail.scrollHeight > rail.clientHeight + 1 && sr.height > sr.width;
    const opts: ScrollToOptions = { behavior: smooth ? behavior() : 'auto' };
    if (vertical) opts.top = rail.scrollTop + (r.top - sr.top) - (sr.height - r.height) / 2;
    else opts.left = rail.scrollLeft + (r.left - sr.left) - (sr.width - r.width) / 2;
    rail.scrollTo(opts);
  }

  /** Width transition of a tab when its text changes (lab: .35s cubic-bezier(.2,.7,.2,1)). */
  function setTabText(el: HTMLElement | null, text: string) {
    if (!el || el.textContent === text) return;
    const tab = el.closest<HTMLElement>('.block-label');
    if (!tab || reduceMotion.matches) {
      el.textContent = text;
      return;
    }
    const w0 = tab.getBoundingClientRect().width;
    tab.style.transition = '';
    tab.style.width = '';
    el.textContent = text;
    const w1 = tab.getBoundingClientRect().width;
    if (Math.abs(w1 - w0) < 1) return;
    tab.style.width = `${w0}px`;
    void tab.offsetWidth;
    tab.style.transition = 'width .35s cubic-bezier(.2,.7,.2,1)';
    tab.style.width = `${w1}px`;
    tab.addEventListener(
      'transitionend',
      () => {
        tab.style.width = '';
        tab.style.transition = '';
      },
      { once: true },
    );
  }

  function select(i: number, smooth = true) {
    const n = pieces.length;
    const next = ((i % n) + n) % n;
    pieces[current].hidden = true;
    thumbs[current]?.setAttribute('aria-current', 'false');
    current = next;
    pieces[current].hidden = false;
    thumbs[current]?.setAttribute('aria-current', 'true');
    // Stages that scroll start at the top / left each time they are shown.
    pieces[current].querySelectorAll<HTMLElement>('[data-ovs]').forEach((sc) => sc.scrollTo({ top: 0, left: 0 }));
    setTabText(labelText, thumbs[current]?.getAttribute('aria-label') ?? '');
    setTabText(counterText, `${pad(current + 1)} / ${pad(n)}`);
    centreThumb(smooth);
    requestAnimationFrame(() => pieces[current].querySelectorAll<HTMLElement>('[data-ovs]').forEach((sc) => overlays.get(sc)?.()));
  }

  thumbs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  root.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.addEventListener('click', () => select(current + Number(b.dataset.go))));
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'ArrowLeft') select(current - 1);
    else if (e.key === 'ArrowRight') select(current + 1);
  });

  // Strip fade (below 960): hidden once the strip is scrolled to its end. The rail's bottom fade stays (lab).
  const updateFade = () => {
    if (!fade || !rail) return;
    const horizontal = rail.scrollWidth > rail.clientWidth + 1;
    fade.style.opacity = horizontal && rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2 ? '0' : '';
  };
  rail.addEventListener('scroll', updateFade, { passive: true });
  window.addEventListener('resize', updateFade);
  updateFade();

  overlays.set(rail, overlay(rail, rail.parentElement!));
  root.querySelectorAll<HTMLElement>('[data-ovs]').forEach((sc) => overlays.set(sc, overlay(sc, sc.parentElement!)));
  root.querySelectorAll<HTMLElement>('[data-strip]').forEach(strip);

  centreThumb(false);
}

/**
 * Overlay scrollbar on `host` for scroller `sc` (lab overlay()). Axis = the one that overflows.
 * Returns `place`, to re-measure when the scroller becomes visible.
 */
function overlay(sc: HTMLElement, host: HTMLElement): () => void {
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const bar = document.createElement('div');
  bar.setAttribute('aria-hidden', 'true');
  const isStrip = sc.matches('[data-strip]');
  bar.className = `absolute z-20 hidden rounded-[--spacing(2)] bg-text-primary/45 opacity-0 transition-opacity duration-250 ${isStrip ? 'pointer-events-none' : 'cursor-grab'}`;
  host.appendChild(bar);

  const minimap = sc.matches('[data-strip]') ? sc.closest('[data-piece] > div')?.querySelector<HTMLElement>('[data-minimap]') : null;
  const mmClip = minimap?.querySelector<HTMLElement>('[data-minimap-clip]');
  const mmView = minimap?.querySelector<HTMLElement>('[data-minimap-view]');

  const axisY = () => sc.scrollHeight > sc.clientHeight + 1;
  let timer = 0;

  const place = () => {
    const y = axisY();
    const vis = y ? sc.clientHeight : sc.clientWidth;
    const tot = y ? sc.scrollHeight : sc.scrollWidth;
    const pos = y ? sc.scrollTop : sc.scrollLeft;
    if (mmView && tot > 0) {
      const l = (pos / tot) * 100;
      const w = Math.min(100, (vis / tot) * 100);
      mmView.style.left = `${l}%`;
      mmView.style.width = `${w}%`;
      if (mmClip) mmClip.style.clipPath = `inset(0 ${Math.max(0, 100 - l - w)}% 0 ${l}%)`;
    }
    if (tot <= vis + 1 || !DESKTOP_VALUES.matches || sc.offsetParent === null) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'block';
    const r = sc.getBoundingClientRect();
    const hr = host.getBoundingClientRect();
    const track = vis - 8;
    const len = Math.max(28, (track * vis) / tot);
    const off = 4 + ((track - len) * pos) / (tot - vis);
    if (y) {
      Object.assign(bar.style, { width: '3px', height: `${len}px`, top: `${r.top - hr.top + off}px`, left: `${r.right - hr.left - 7}px` });
    } else {
      Object.assign(bar.style, { height: '3px', width: `${len}px`, left: `${r.left - hr.left + off}px`, top: `${r.bottom - hr.top - 7}px` });
    }
  };
  const flash = () => {
    bar.style.opacity = '1';
    clearTimeout(timer);
    timer = window.setTimeout(() => (bar.style.opacity = ''), 900);
  };

  sc.addEventListener('scroll', () => {
    place();
    flash();
  }, { passive: true });
  window.addEventListener('resize', place);
  DESKTOP_VALUES.addEventListener('change', place);

  if (!isStrip) bar.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    const y = axisY();
    const s0 = y ? e.clientY : e.clientX;
    const p0 = y ? sc.scrollTop : sc.scrollLeft;
    const vis = y ? sc.clientHeight : sc.clientWidth;
    const tot = y ? sc.scrollHeight : sc.scrollWidth;
    const k = (tot - vis) / Math.max(1, vis - 8 - Math.max(28, ((vis - 8) * vis) / tot));
    bar.style.opacity = '1';
    clearTimeout(timer);
    const move = (ev: PointerEvent) => {
      const d = (y ? ev.clientY : ev.clientX) - s0;
      if (y) sc.scrollTop = p0 + d * k;
      else sc.scrollLeft = p0 + d * k;
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', () => {
      bar.removeEventListener('pointermove', move);
      flash();
    }, { once: true });
  });

  requestAnimationFrame(place);
  sc.querySelectorAll('img').forEach((im) => im.complete || im.addEventListener('load', place, { once: true }));
  return place;
}

/** Strip piece: minimap click to jump. Horizontal movement is the native scroll only (no drag, no wheel remapping). */
function strip(sc: HTMLElement) {
  const minimap = sc.closest('[data-piece] > div')?.querySelector<HTMLElement>('[data-minimap]');
  minimap?.addEventListener('click', (e) => {
    const r = (minimap.querySelector('[data-minimap-image]') ?? minimap).getBoundingClientRect();
    sc.scrollTo({ left: ((e.clientX - r.left) / r.width) * sc.scrollWidth - sc.clientWidth / 2, behavior: behavior() });
  });
}
