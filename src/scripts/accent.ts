/**
 * Accent selector (brief §6.3 / §12): changes the `Accent` mode of the whole page
 * by setting <html data-accent="…">. Each mode redefines accent, accent-tint and accent-text, and every semantic
 * accent token (text/accent, text/accent-display, bg/accent…, border/accent, icon/accent) points to them.
 */

// PENDIENTE (brief §6.3): remember the choice between visits? Flip to true once decided.
const PERSIST = false;
const STORAGE_KEY = 'mpitters:accent';

export function initAccentPicker() {
  const root = document.documentElement;

  if (PERSIST) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) root.dataset.accent = saved;
    } catch {
      /* storage unavailable: keep default */
    }
  }

  document.querySelectorAll<HTMLFieldSetElement>('[data-accent-picker]').forEach((picker) => {
    const current = root.dataset.accent;
    picker.querySelectorAll<HTMLInputElement>('input[name="accent"]').forEach((input) => {
      input.checked = input.value === current;
    });

    picker.addEventListener('change', (event) => {
      const input = event.target as HTMLInputElement;
      if (input.name !== 'accent') return;
      root.dataset.accent = input.value;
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
