/** "Built *the foundations.*" → [{ text: 'Built ' }, { text: 'the foundations.', accent: true }] */
export function accentParts(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), accent: true }
        : { text: part, accent: false },
    );
}
