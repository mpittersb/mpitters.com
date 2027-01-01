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
  { dates: '2016 – 2021', company: 'Upwork', logo: 'company-upwork', role: 'Freelance UI/UX and web designer' },
  { dates: '2017 – 2019', company: 'Toptal', logo: 'company-toptal', role: 'Freelance UI/UX designer, accepted into the top 3%' },
  { dates: '2014 – 2015', company: 'NV Interactive', logo: 'company-nv-interactive', role: 'UX/UI and motion designer, New Zealand' },
  { dates: '2011 – 2012', company: 'jobandtalent', logo: 'company-jobandtalent', role: 'UI, motion and front-end designer, Spain' },
];
