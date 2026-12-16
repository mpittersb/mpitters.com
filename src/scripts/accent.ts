/**
 * Accent selector (brief §6.3 / §12): changes the `Accent` mode of the whole page
 * by setting <html data-accent="…">. Each mode redefines accent, accent-tint and accent-text, and every semantic
 * accent token (text/accent, text/accent-display, bg/accent…, border/accent, icon/accent) points to them.
 * The favicon follows the mode too (BaseLayout <head>).
 */

// The choice is kept between pages and visits (Matías, 2026-12-16), in localStorage. BaseLayout applies it in <head>
// before the first paint (same key), so pages without the picker show it too.
const PERSIST = true;
const STORAGE_KEY = 'mpitters:accent';

declare global {
  interface Window {
    /** BaseLayout <head>: sets <html data-accent> and the favicon for a mode (ignores unknown modes). */
    mpittersAccent?: (mode: string) => void;
  }
}

export function initAccentPicker() {
  const root = document.documentElement;

  document.querySelectorAll<HTMLFieldSetElement>('[data-accent-picker]').forEach((picker) => {
    // The saved mode is already applied by BaseLayout <head>: reflect it in the radios.
    const current = root.dataset.accent;
    picker.querySelectorAll<HTMLInputElement>('input[name="accent"]').forEach((input) => {
      input.checked = input.value === current;
    });

    picker.addEventListener('change', (event) => {
      const input = event.target as HTMLInputElement;
      if (input.name !== 'accent') return;
      if (window.mpittersAccent) window.mpittersAccent(input.value);
      else root.dataset.accent = input.value;
      if (PERSIST) {
        try {
          localStorage.setItem(STORAGE_KEY, input.value);
        } catch {
          /* ignore */
        }
      }
    });
  });
}
