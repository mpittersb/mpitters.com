/**
 * Appical case study (/case-studies/appical). One subject: a system the client's marketing team runs without developers.
 * Subject chosen by what the job offers ask for (Matías, 2026-12-30). In his tracker, 69 of the 87 Dream and OK offers with text mention design systems.
 * Source: Matías's own text in "mpitters.com — contenido", tab "Case study · Appical" (2026-11-24, narrative version).
 * Duration, handover and ownership today: Matías's answers (MPI-50, 2027-01-01).
 * PENDIENTE (Matías): figures after launch (pages published since, traffic, leads) and a quote from the client.
 * Reading format: the headlines alone tell the story, in order. Only the H1 uses *asterisks* for the italic accent.
 */
import { figmaLinks } from './figma-links';

export const appical = {
  meta: {
    title: 'Appical: a marketing site built like a product · Matías Pitters',
    description:
      'How Matías Pitters led a component library and CMS that let Appical’s marketing team build 10+ pages on their own before launch, without a developer.',
  },
  intro: {
    headline: 'A marketing site,\n*built like a product*',
    subtitle: 'Our main user wasn’t the visitor. It was Appical’s marketing team. They built 10+ pages on their own before launch.',
    figma: figmaLinks.appical,
    facts: [
      { label: 'Role', value: 'Team lead, Webflow lead and developer' },
      { label: 'Timeline', value: '5 months. Launched in 2023, still live today' },
      { label: 'Client', value: 'Appical, an employee journey platform' },
    ],
  },
  cover: { alt: 'A page made of simplified blocks: hero, logos, features and a quote.' },
  problem: {
    headline: 'On paper, it was just a migration.',
    text: [
      'Appical’s site lived on HubSpot. It was complex to manage, left little room to customise and didn’t speak the brand. They wanted a site that felt like theirs, with room to grow.',
      'Moving it to Webflow was the easy sentence. Behind it there were 18 CMS collections, 200+ blog posts, forms and three languages.',
    ],
  },
  user: {
    headline: 'The real user was the marketing team.',
    text: [
      'A visitor spends a few minutes on a page. The marketing team lives with the site every week.',
      'So the question that led the project wasn’t how it would look on launch day. It was who would run it the day we left.',
    ],
  },
  library: {
    headline: 'We delivered a system, not pages.',
    text: [
      'If we handed over pages, every new one would need us. So we handed over the pieces.',
      'A custom component library built on The System, the Webflow framework I created. Modular, so the team can combine it. Coherent, so whatever they build still looks like Appical. White space does most of the work for readability.',
      'Build a page yourself. The blocks are a simplified version.',
    ],
  },
  forms: {
    headline: 'We took the developer out of the forms.',
    text: [
      'The site left HubSpot, but the forms stayed there. We just took the developer out of the middle.',
      'Appical’s team creates the form in HubSpot, pastes its ID in Webflow, and it’s done.',
      'The pages around a form work the same way. Lead magnets and success pages run from the CMS.',
    ],
  },
  tools: {
    headline: 'I asked before making the two big calls.',
    text: [
      'Three languages and 200+ posts could turn into work that never ends.',
      'I talked to the partners behind each tool before choosing.',
    ],
    list: [
      { title: 'Three languages', text: 'Weglot, with a language switcher we built. English, Dutch and German.' },
      { title: '200+ posts', text: 'Whalesync, through Airtable. An import, not a copy and paste.' },
    ],
  },
  team: {
    headline: 'I put the team together and led it.',
    text: [
      'A project like this needs more than one pair of hands. A project manager, two designers, a Webflow developer, a coder and me, as team lead and Webflow lead.',
      'On the other side, four people from Appical. Project owner, designer, content marketing and marketing ops. They were the ones who would run the site.',
    ],
  },
  handover: {
    headline: 'They built 10+ pages before launch, without us.',
    text: [
      'We set the site up from the start so that ownership could move to Appical’s marketing team. We built it and launched it with them, not for them.',
      'We ran training sessions so they could work on their own. The pages they built before launch, with no dev help, were the proof that they could.',
    ],
  },
  outcome: {
    headline: 'Years later, the site is still theirs.',
    text: [
      'The project took five months and launched in 2023. Today the same team still has full ownership of the site.',
      'What I keep most isn’t the number of pages. It’s building something with so many people, on both sides.',
    ],
  },
};

/** Blocks of the "Pick your blocks" interaction, in page order. Simplified: not Appical's real components. */
export const pageBlocks = [
  { name: 'Hero', type: 'hero', on: true },
  { name: 'Logos', type: 'logos', on: false },
  { name: 'Features', type: 'features', on: true },
  { name: 'Quote', type: 'quote', on: false },
  { name: 'Form', type: 'form', on: true },
  { name: 'Call to action', type: 'cta', on: false },
] as const;
