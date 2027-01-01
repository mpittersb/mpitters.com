/**
 * Landing for web design and marketing site roles (/web-design), next to the product landing (home). Matías, 2026-12-30.
 * What it answers comes from the offers in his tracker (Attio, Mira, Deel, Fingerprint): own the site end to end,
 * a system the marketing team can use, motion and craft, and working from data.
 * Facts: CV v3.0 and his own application letters. Not to claim (Matías's notes): Webflow Awards winner (finalist twice),
 * writing React by hand, or conversion results of a marketing site (there are none).
 * Confirmed by Matías (2026-12-31): Edgar Allan was a client (an agency, he worked for its clients), Webflow Certified Partner 2019 to 2026, 30+ companies.
 */
import type { WorkKey } from './works';

export const webDesign = {
  meta: {
    title: 'Matías Pitters · Senior web designer · Webflow & design systems',
    description:
      'Senior web designer for B2B marketing sites. Designs and builds end to end, in Webflow and in code, and hands over a system the marketing team can run. 15 years in design, 12 fully remote.',
    image: '/og/web-design.png',
    imageAlt: 'Matías Pitters, senior web designer. Marketing sites, designed and built as products.',
  },
  hero: {
    eyebrow: 'Senior web designer',
    subtitle: 'Webflow and design systems.\n15 years in design, 12 remote.',
    pill: 'Web designer',
  },
  showcase: {
    eyebrow: 'Selected work',
    headline: 'Five sites. *Designed and built by me.*',
    description: 'Visual direction, interface and Webflow build on every one.',
  },
  appical: {
    headline: 'Their marketing team built 10+ pages *without a developer.*',
    summary: 'HubSpot to Webflow for an employee journey platform. I put the team together and led the build of a component library they run on their own.',
  },
  ways: {
    eyebrow: 'How I work',
    headline: 'Not a site to be launched. *A product to be delivered.*',
  },
  experience: { headline: '15 years, *most of them on the web.*' },
  /** Approved by Matías (2026-12-31). Replace the file in /public to update it. */
  cv: '/Matias-Pitters-CV-Web-Design.pdf',
};

/** Cards of "Selected work": the first screen of each site. Order: the two with the strongest visual identity first. */
export const showcase: { key: WorkKey; image: string; alt: string }[] = [
  { key: 'surveyhoney', image: 'surv003', alt: 'SurveyHoney home page: orange hexagon shapes around a sign-up form.' },
  { key: 'sofar', image: 'sofa002', alt: 'Sofar Ocean home page: a blue sea seen from above.' },
  { key: 'centiment', image: 'cent026', alt: 'Centiment home page: a headline that changes with the audience, and an email form.' },
  { key: 'finsweet', image: 'fins014', alt: 'Finsweet Scrollbar page: the parts of a scrollbar you can style.' },
  { key: 'ebertech', image: 'eber031', alt: 'Ebertech software development page.' },
];

/** Same construction as "How I work with AI": the titles alone tell the story, each with something to check. */
export const ways = [
  {
    title: 'I own the site end to end.',
    text: 'Visual direction, design, build, QA and launch. And the conversation with the client along the way.',
    proof: { label: 'Finsweet', text: 'Every client project, from stylescape to launch.' },
  },
  {
    title: 'I hand over a system, not pages.',
    text: 'Components and a CMS the marketing team can use alone. The site grows and still looks like the brand.',
    proof: {
      label: 'Appical',
      text: 'A component library and 18 CMS collections, in three languages.',
      link: { label: 'Read the case', href: '/case-studies/appical' },
    },
  },
  {
    title: 'Motion is part of the design.',
    text: 'I published 100 Webflow interactions, one by one, for anyone to clone.',
    proof: {
      label: 'Webflow community',
      text: 'My work there has been reused 19,000+ times.',
      link: { label: 'See the interactions', href: 'https://webflow.com/@masterflowmaker', external: true },
    },
  },
  {
    title: 'When Webflow isn’t enough, I use code.',
    text: 'I write HTML, CSS and JavaScript. For React and Next.js, I direct AI agents and review what they build.',
    proof: {
      label: 'This website',
      text: 'Designed in Figma. Built with Astro, Tailwind and Claude Code.',
      link: { label: 'See the repo', href: 'https://github.com/mpittersb/mpitters.com', external: true },
    },
  },
  {
    title: 'I ask before I decide.',
    text: 'I asked dancers what decides where they go. Music style and distance came first. That told me what to design for.',
    proof: {
      label: 'Social Radar, my own product',
      text: '80+ dancers surveyed.',
      link: { label: 'Read the case', href: '/case-studies/social-radar' },
    },
  },
];

export const experience = [
  {
    dates: 'Nov 2025 – now',
    company: 'Social Radar',
    logo: 'company-social-radar',
    role: 'End-to-end product designer',
    text: 'My own product. A mobile-first web app on Next.js, designed and built with AI agents. 3,500+ monthly visitors.',
  },
  {
    dates: 'Nov 2023 – Aug 2025',
    company: 'Centiment',
    logo: 'company-centiment',
    role: 'Product design lead',
    text: 'B2B SaaS for surveys. I built its design system from zero in Figma: 2 libraries and 500+ tokens.',
  },
  {
    dates: 'May 2021 – Oct 2023',
    company: 'Masterflowmaker',
    logo: 'company-masterflowmaker',
    role: 'Design systems & Webflow lead',
    text: 'Enterprise Webflow builds for agencies such as Edgar Allan and their clients. Creator of The System. Led the team behind Appical’s site. Webflow Certified Partner, 2019 to 2026.',
  },
  {
    dates: 'Feb 2019 – May 2021',
    company: 'Finsweet',
    logo: 'company-finsweet',
    role: 'UI designer, Webflow dev & project lead',
    text: 'Client sites from visual direction to launch, such as SurveyHoney, Sofar Ocean and Centiment. Centiment’s CEO then hired me to lead product design.',
  },
  { dates: '2017 – 2019', company: 'Toptal', logo: 'company-toptal', role: 'Freelance UI/UX designer, accepted into the top 3%' },
  { dates: '2016 – 2017', company: 'Upwork', logo: 'company-upwork', role: 'Freelance UI/UX and web designer' },
  { dates: '2014 – 2015', company: 'NV Interactive', logo: 'company-nv-interactive', role: 'UX/UI and motion designer, New Zealand' },
  { dates: '2011 – 2012', company: 'jobandtalent', logo: 'company-jobandtalent', role: 'UI, motion and front-end designer, Spain' },
];
