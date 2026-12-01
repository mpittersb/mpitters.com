/**
 * PostCSS plugin: rounds every non-token size to the nearest whole px (D11, 2026-11-29).
 *
 * Classes and art write Figma px as `calc(var(--spacing) * N)` (Tailwind numbers, `--spacing(N)`) or
 * `calc(var(--u) * N)`. From Tablet up `--u` is 2/3 px, so 37 → 24.67. This wraps each of those in
 * `round(…, var(--u-round))`: `--u-round` is 1px from Tablet up and 0.01px on Mobile (no visible change there).
 * Tokens are snapped to their own grid by scripts/build-tokens.mjs and are not touched here.
 */
const RE = /calc\(\s*var\(--(?:spacing|u)\)\s*\*\s*(-?[\d.]+)\s*\)/g;

export default function roundU() {
  return {
    postcssPlugin: 'round-u',
    // Once (not Declaration): a changed declaration would be visited again and wrapped twice.
    Once(root) {
      root.walkDecls((decl) => {
        if (decl.prop === '--u' || decl.prop === '--u-round' || !decl.value.includes('var(--')) return;
        const next = decl.value.replace(RE, (m, n) => {
          const v = parseFloat(n);
          // Hairlines (≤ 1.5 Figma px) never round down to 0.
          if (v > 0 && v <= 1.5) return `max(${m}, 1px)`;
          if (v < 0 && v >= -1.5) return `min(${m}, -1px)`;
          return `round(${m}, var(--u-round))`;
        });
        if (next !== decl.value) decl.value = next;
      });
    },
  };
}
roundU.postcss = true;
