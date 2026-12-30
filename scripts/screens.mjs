// Visual check: screenshots of each page at the Figma artboard widths + overflow report.
//   node scripts/screens.mjs [baseUrl] [outDir]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4321';
const out = process.argv[3] ?? 'screens';
// Figma artboards (Centiment 1440 · Home 1327 · 768 · 512 · 390) and the last pixel before each breakpoint (D13).
const widths = [1920, 1440, 1327, 960, 959, 768, 767, 512, 511, 390];
const pages = ['/', '/case-studies/centiment', '/lab'];
mkdirSync(out, { recursive: true });

// Uses the installed Google Chrome (no Playwright browser download needed).
const browser = await chromium.launch({ channel: 'chrome' });
for (const path of pages) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(base + path, { waitUntil: 'networkidle' });
    // Scroll through the page so lazy images load before the full-page screenshot.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(() => {
      // body uses overflow-x: clip, so only report a real horizontal scroll.
      if (document.documentElement.scrollWidth <= document.documentElement.clientWidth) return { scrollWidth: 0, vw: 1, offenders: [] };
      const vw = document.documentElement.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1 && r.width > 0) {
          // skip elements inside a clipping ancestor
          let p = el.parentElement, clipped = false;
          while (p && p !== document.body) {
            const s = getComputedStyle(p);
            if (/(hidden|clip)/.test(s.overflowX)) { clipped = true; break; }
            p = p.parentElement;
          }
          if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 4).join('.')} → ${Math.round(r.right)}`);
        }
      }
      return { scrollWidth: document.documentElement.scrollWidth, vw, offenders: offenders.slice(0, 8) };
    });
    const name = `${out}/${path === '/' ? 'home' : path.slice(1).replace(/\//g, '-')}-${width}.png`;
    await page.screenshot({ path: name, fullPage: true });
    if (overflow.scrollWidth > overflow.vw) console.log(`OVERFLOW ${path} @${width}: ${overflow.scrollWidth}px`, overflow.offenders);
    await page.close();
  }
}
await browser.close();
console.log('done →', out);
