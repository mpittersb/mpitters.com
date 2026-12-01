import type { FlagCode } from './assets';

/** Site-wide content that is not part of a case study. */
export const site = {
  name: 'Matías Pitters',
  role: 'Design systems · Product designer · Design engineer',
  domain: 'mpitters.com',
  // PENDIENTE (brief §5): LinkedIn URL.
  linkedin: 'https://www.linkedin.com/in/',
  // PENDIENTE (brief §5): destination of "Available · Full-time / Contract →".
  availabilityHref: '#lets-talk',
  // PENDIENTE (brief §5): fixed or computed dates.
  footerDates: 'Last update Jan ‘27 · shipped dec ‘26',
  /** Matt's time zone, used by the Time zone metric and the Let's talk success message. */
  timeZone: 'Europe/Madrid',
  homeCountry: 'es' as FlagCode,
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

/** Map metrics (brief §5). PENDIENTE: "Companies" 30+ vs 50+. */
export const remoteStats = [
  { label: 'Countries', value: '10' },
  { label: 'Companies', value: '30+' },
  { label: 'Years remote', value: '12' },
];
