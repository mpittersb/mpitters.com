import type { ImageMetadata } from 'astro';

/**
 * Flags: flag-icons (MIT) for the whole UI (2026-12-01): square 1×1 set for the round flags (Flag, Remote pill,
 * map chips, Time zone) and 4×3 for the rectangular art flags (FlagRect). Only the flags a page uses are
 * downloaded; Time zone loads just the visitor's one.
 */
const flagFiles = import.meta.glob<ImageMetadata>('/node_modules/flag-icons/flags/1x1/*.svg', { eager: true, import: 'default' });
const flagRectFiles = import.meta.glob<ImageMetadata>('/node_modules/flag-icons/flags/4x3/*.svg', { eager: true, import: 'default' });
const logoFiles = import.meta.glob<ImageMetadata>('../assets/logos/*.svg', { eager: true, import: 'default' });

const byName = (files: Record<string, ImageMetadata>) =>
  Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace('.svg', ''), mod]));

/** ISO 3166-1 alpha-2 (lowercase) → flag image, square (cropped to a circle by Flag). */
export const flags = byName(flagFiles);
/** Same, 4:3, for rectangular flags. */
export const flagsRect = byName(flagRectFiles);
/** ISO 3166-1 alpha-2, lowercase ("es", "us"…). Any country flag-icons has. */
export type FlagCode = string;

export const logos = byName(logoFiles);
