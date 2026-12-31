import type { FlagCode } from './assets';

/** Site-wide content that is not part of a case study. */
export const site = {
  name: 'Matías Pitters',
  domain: 'mpitters.com',
  /** Hero eyebrow and intro. Two short lines in the intro (\n), so it stays clear of the photo and the Remote pill. */
  role: 'Senior product designer',
  intro: 'Beyond a clean, intuitive UI.\n15 years in design, 12 remote.',
  email: 'me@mpitters.com',
  /** One page, in /public. Replace the file to update it. */
  cv: '/Matias-Pitters-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/matiaspitters',
  // PENDIENTE (brief §5): fixed or computed dates.
  footerDates: 'Last update Jan ‘27 · shipped dec ‘26',
  /** Matt's time zone, used by the Time zone metric and the Let's talk success message. */
  timeZone: 'Europe/Madrid',
  homeCountry: 'es' as FlagCode,
};

/** Home Webflow card (Figma 502:2088). */
export const webflow = {
  video: 'https://www.youtube.com/watch?v=aQP9wY3Rtjo&t=50s',
  systemDocs: 'https://masterflowmaker.notion.site/The-System-documentation-03b73fcd9d2b41bc863b3501ecef97a1',
  systemClone: 'https://webflow.com/made-in-webflow/website/the-system',
};

/** Countries worked with remotely (brief §5, "Final"). Order = list order on Tablet/Mobile. */
export const countries: { code: FlagCode; name: string; short?: string }[] = [
  { code: 'us', name: 'United States' },
  { code: 'ca', name: 'Canada' },
  { code: 'ie', name: 'Ireland' },
  { code: 'gb', name: 'United Kingdom', short: 'UK' },
  { code: 'es', name: 'Spain' },
  { code: 'nl', name: 'Netherlands' },
  { code: 'de', name: 'Germany' },
  { code: 'ch', name: 'Switzerland' },
  { code: 'au', name: 'Australia' },
  { code: 'nz', name: 'New Zealand' },
];

/** Map metrics (brief §5). "Companies" 30+ confirmed by Matías (2026-12-31). */
export const remoteStats = [
  { label: 'Countries', value: '10' },
  { label: 'Companies', value: '30+' },
  { label: 'Years remote', value: '12' },
];
