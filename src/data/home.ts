/** Home sections that are not part of a case study. Facts come from the CV (v3.0, Dec 2026). */

/**
 * "How I work with AI": four ways of working, one card each (`art`: its artwork, see HowIWorkWithAI). Ideas by Matías (2026-12-30).
 * AI inside the product (Social Radar's pipeline) is not here: it has its own case study card on the same page.
 * 25 specs and 1,600+ commits: counted in the Social Radar repo on 2026-12-30 (1,629 on main).
 */
interface AiWay {
  art: 'explore' | 'sync' | 'spec' | 'ship';
  title: string;
  text: string;
}

export const aiWays: AiWay[] = [
  {
    art: 'explore',
    title: 'I explore wide before I choose.',
    text: 'I ask Claude for seven screens with the same brief. Side by side, the visual direction shows up early. Then I refine it in Figma.',
  },
  {
    art: 'sync',
    title: 'One design system, in Figma and in code.',
    text: 'Agents keep the two in sync. When the system changes, they sweep the Figma file and update every screen.',
  },
  {
    art: 'spec',
    title: 'Every feature starts with a spec.',
    text: 'It begins as a conversation about the problem. GitHub Spec Kit turns it into a spec, a plan and tasks. Agents build from there. Social Radar: 25 specs and 1,600+ commits.',
  },
  {
    art: 'ship',
    title: 'I take it to production.',
    text: 'Prototypes and real products, built with Claude Code on shadcn/ui components. I review them in the browser and in the code. I decide what ships. Social Radar: 3,500+ visitors a month.',
  },
];

export const experience = [
  {
    dates: 'Nov 2025 – now',
    company: 'Social Radar',
    logo: 'company-social-radar',
    role: 'End-to-end product designer',
    text: 'My own product. A mobile-first web app designed and built with AI agents. 3,500+ monthly visitors.',
  },
  {
    dates: 'Nov 2023 – Aug 2025',
    company: 'Centiment',
    logo: 'company-centiment',
    role: 'Product design lead',
    text: 'B2B SaaS for surveys. Survey builder, collaboration model and a design system from zero. Helped hire, onboard and lead 2 designers.',
  },
  {
    dates: 'May 2021 – Oct 2023',
    company: 'Masterflowmaker',
    logo: 'company-masterflowmaker',
    role: 'Design systems & Webflow lead',
    text: 'Enterprise Webflow builds for agencies and clients. Creator of The System. 2× Webflow Awards finalist.',
  },
  {
    dates: 'Feb 2019 – May 2021',
    company: 'Finsweet',
    logo: 'company-finsweet',
    role: 'UI designer, Webflow dev & project lead',
    text: 'Owned client projects end to end. Built Centiment’s marketing site, and its CEO then hired me to lead product design.',
  },
  { dates: '2017 – 2019', company: 'Toptal', logo: 'company-toptal', role: 'Freelance UI/UX designer, accepted into the top 3%' },
  { dates: '2016 – 2017', company: 'Upwork', logo: 'company-upwork', role: 'Freelance UI/UX and web designer' },
  { dates: '2014 – 2015', company: 'NV Interactive', logo: 'company-nv-interactive', role: 'UX/UI and motion designer, New Zealand' },
  { dates: '2011 – 2012', company: 'jobandtalent', logo: 'company-jobandtalent', role: 'UI, motion and front-end designer, Spain' },
];

/**
 * "Design engineer stack" (Figma 492:2490): the tools of each step, from idea to deploy.
 * Tools and logos: the product CV plus the ones left out of its final version (Figma Weave, Next.js, Astro, Supabase, Convex,
 *   Cloudflare), Matías 2027-01-01. Figma still shows the older set.
 * `logo`: key in src/assets/logos. `bg`: as in the CV, except white circles, which are bg/surface here (the cards are white).
 */
interface StackTool {
  name: string;
  text: string;
  bg: string;
  logo: string;
}

export const stackSteps: { title: string; tools: StackTool[] }[] = [
  {
    title: 'Idea',
    tools: [
      { name: 'Linear', text: 'From idea to ready for dev', logo: 'linear', bg: '#5e6ad2' },
      { name: 'PostHog', text: 'Insights from real usage', logo: 'posthog', bg: 'var(--color-bg-surface)' },
    ],
  },
  {
    title: 'Design',
    tools: [
      { name: 'Figma', text: 'Design system & exploration', logo: 'figma-16', bg: '#1e1e1e' },
      { name: 'Claude Design', text: 'Fast visual iterations', logo: 'claude-clay', bg: '#f3e5dc' },
      { name: 'Figma Weave', text: 'AI visual generation', logo: 'weavy', bg: '#000000' },
    ],
  },
  {
    title: 'Code',
    tools: [
      { name: 'Claude Code', text: 'From brief to code', logo: 'claude', bg: '#d97757' },
      { name: 'Next.js', text: 'Web apps', logo: 'nextjs', bg: '#000000' },
      { name: 'Astro', text: 'Content sites', logo: 'astro', bg: 'linear-gradient(135deg, #171361 0%, #241879 40%, #571fa2 100%)' },
      { name: 'Tailwind CSS', text: 'Design tokens in code', logo: 'tailwind', bg: 'var(--color-bg-surface)' },
      { name: 'shadcn/ui', text: 'Accessible components', logo: 'shadcn', bg: '#000000' },
    ],
  },
  {
    title: 'Deploy',
    tools: [
      { name: 'GitHub', text: 'Versioning & PRs', logo: 'github', bg: '#141414' },
      { name: 'Supabase', text: 'Database & auth', logo: 'supabase', bg: '#141414' },
      { name: 'Convex', text: 'Realtime backend', logo: 'convex-color', bg: '#eeece2' },
      { name: 'Vercel', text: 'Live in production', logo: 'vercel-15', bg: '#141414' },
      { name: 'Cloudflare', text: 'Workers, domain & DNS', logo: 'cloudflare', bg: '#f38020' },
    ],
  },
];
