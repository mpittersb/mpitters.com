import type { ImageMetadata } from 'astro';
import encaje from './works/encaje.json';
import aspect from './works/aspect.json';

/**
 * El Patio works: the home "Selected work" list and the five single work pages (docs/single-work-handoff).
 *
 * - encaje.json  = the lab export (categories, pieces per work, hero facts). Edit pieces there, not here.
 * - aspect.json  = width / height of every image key (from the lab), so layouts that size by aspect ratio
 *                  (phones) work before and after the images are imported.
 * - Images: src/assets/works/<work>/<key>.<ext> (scripts/import-work-images.mjs). Covers: src/assets/works/covers.
 */

export type WorkKey = 'sofar' | 'surveyhoney' | 'ebertech' | 'finsweet' | 'centiment';

export interface Work {
  key: WorkKey;
  name: string;
  /** Company description under the H1 of the work page (HeroHeader subtitle). */
  description: string;
  /** Facts of the export not shown on the work page (Title Case keys, e.g. 'Year'). */
  hideFacts?: string[];
  /** Role fact of the work page (one per line there). Overrides the export's Role. */
  role: string[];
  /** Work item type line: the role joined with " · ". */
  type: string;
  href: string;
  /** Client site, for the Link fact. Overrides the export when it has none (Sofar Ocean). */
  link?: string;
  cover?: ImageMetadata;
}

const coverFiles = import.meta.glob<ImageMetadata>('../assets/works/covers/*.{png,svg,jpg,webp}', { eager: true, import: 'default' });
const cover = (key: WorkKey) => Object.entries(coverFiles).find(([p]) => p.split('/').pop()!.split('.')[0] === key)?.[1];

/** Order of the home list and of "Next work" (centiment → surveyhoney → finsweet → sofar → ebertech → centiment). */
export const works: Work[] = (
  [
    // Descriptions by Matías (2026-12-16). PENDIENTE: Finsweet's is still Claude's draft.
    // The Centiment case study is /case-studies/centiment; /work/centiment redirects there (astro.config.mjs).
    { key: 'centiment', description: 'Enterprise survey platform with an audience panel built in.', name: 'Centiment', href: '/work/centiment-website', role: ['Design direction', 'UI/UX', 'Dev'] },
    { key: 'surveyhoney', description: 'Share your opinion on brands and products, get paid.', name: 'SurveyHoney', href: '/work/surveyhoney', role: ['Visual identity', 'Design direction', 'UI/UX', 'Dev'] },
    { key: 'finsweet', description: 'A Chrome extension to design custom scrollbars for Webflow sites without writing code.', name: 'Finsweet Scrollbar', href: '/work/finsweet-scrollbar', hideFacts: ['Year'], role: ['Visual identity', 'Design direction', 'UI/UX', 'Dev'] },
    { key: 'sofar', description: 'Democratization of ocean data.', name: 'Sofar Ocean', href: '/work/sofar-ocean', link: 'https://www.sofarocean.com', role: ['Design direction', 'UI/UX', 'Dev'] },
    { key: 'ebertech', description: 'Consultancy, from managed IT and DevOps to automation and custom software.', name: 'Ebertech', href: '/work/ebertech', role: ['Visual identity', 'Design direction', 'UI/UX', 'Dev'] },
  ] as Omit<Work, 'type' | 'cover'>[]
).map((w) => ({ ...w, type: w.role.join(' · '), cover: cover(w.key) }));

export const nextWork = (key: WorkKey) => works[(works.findIndex((w) => w.key === key) + 1) % works.length];

/* ── Hero facts ─────────────────────────────────────────────────────────── */

export type Fact =
  | { kind: 'text'; label: string; value: string }
  | { kind: 'list'; label: string; items: string[] }
  | { kind: 'link'; label: string; text: string; href: string };

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

/** Facts from `hero[work]`: keys in Title Case, Role → list (from `work.role`, not the export), Link → "View {Client} site". */
export function facts(work: Work): Fact[] {
  const raw = (encaje.hero as Record<string, { k: string; v: string }[]>)[work.key].map((f) => ({ k: titleCase(f.k), v: f.v.trim() }));
  const client = raw.find((f) => f.k === 'Client')?.v ?? work.name;
  if (work.link && !raw.some((f) => f.k === 'Link')) raw.push({ k: 'Link', v: work.link });
  return raw.filter((f) => !work.hideFacts?.includes(f.k)).map((f): Fact => {
    if (f.k === 'Role') return { kind: 'list', label: f.k, items: work.role };
    if (f.k === 'Link') return { kind: 'link', label: f.k, text: `View ${client} site`, href: /^https?:\/\//.test(f.v) ? f.v : `https://${f.v}` };
    return { kind: 'text', label: f.k, value: f.v };
  });
}

/* ── Slider pieces ──────────────────────────────────────────────────────── */

export type Category = 'fill' | 'center' | 'phones' | 'grid' | 'gallery' | 'strip';
/** Values of one viewport: piece values merged over the category's shared values. */
export type PieceValues = Record<string, string | number>;

export interface PieceImage {
  key: string;
  /** width / height */
  ar: number;
  src?: ImageMetadata;
}

export interface Piece {
  id: string;
  cap: string;
  cat: Category;
  images: PieceImage[];
  bgimg: { desktop?: PieceImage; mobile?: PieceImage };
  /** Export `desktop` values: used from 768 up. */
  desktop: PieceValues;
  /** Export `mobile` values: used below 768 (with the mobile-only behaviours). */
  mobile: PieceValues;
}

const imageFiles = import.meta.glob<ImageMetadata>('../assets/works/*/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });
const byKey = Object.fromEntries(
  Object.entries(imageFiles)
    .filter(([p]) => !p.includes('/covers/'))
    .map(([p, m]) => [p.split('/').pop()!.split('.')[0], m]),
);
const image = (key: string): PieceImage => ({ key, ar: (aspect as Record<string, number>)[key] ?? 1, src: byKey[key] });

type ExportPiece = { keys: string[]; cap: string; cat: Category; hidden: boolean; desktop: PieceValues; mobile: PieceValues };
const categories = encaje.categories as unknown as Record<Category, { desktop: PieceValues; mobile: PieceValues }>;

/**
 * Changes to the export's pieces (encaje.json stays as the lab exported it), by work and image keys (the piece id).
 * Merged over the piece's values for both viewports.
 */
const pieceOverrides: Partial<Record<WorkKey, Record<string, PieceValues>>> = {
  surveyhoney: { surv015: { bg: '#ffffff' } }, // Step: white background (was #ebebe8)
};

/** Visible pieces of a work, in the export's order. */
export function pieces(work: Work): Piece[] {
  return ((encaje.images as unknown as Record<string, ExportPiece[]>)[work.key] ?? [])
    .filter((p) => !p.hidden)
    .map((p) => {
      const override = pieceOverrides[work.key]?.[p.keys.join('+')] ?? {};
      const desktop = { ...categories[p.cat].desktop, ...p.desktop, ...override };
      const mobile = { ...categories[p.cat].mobile, ...p.mobile, ...override };
      return {
        id: p.keys.join('+'),
        cap: p.cap,
        cat: p.cat,
        images: p.keys.map(image),
        bgimg: {
          desktop: desktop.bgimg ? image(String(desktop.bgimg)) : undefined,
          mobile: mobile.bgimg ? image(String(mobile.bgimg)) : undefined,
        },
        desktop,
        mobile,
      };
    });
}

/** Stage (and thumb) background of a piece for a viewport. Fill pieces cover it, so they use the art muted grey. */
export const pieceBackground = (p: Piece, vp: 'd' | 'm') =>
  p.cat === 'fill' ? 'var(--art-bg-muted)' : String((vp === 'd' ? p.desktop : p.mobile).bg || '#ffffff');

/** Every web work, in list order. Appical has a case study and no page under /work: it opens the list. */
export const workIndex = [{ name: 'Appical', href: '/case-studies/appical', role: ['Team lead', 'Webflow lead', 'Dev'], art: 'page' as const }, ...works];
