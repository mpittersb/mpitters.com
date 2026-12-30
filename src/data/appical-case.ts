/**
 * Appical case study (/case-studies/appical). One subject: a system the client's marketing team runs without developers.
 * Subject chosen by what the job offers ask for (Matías, 2026-12-30). In his tracker, 69 of the 87 Dream and OK offers with text mention design systems.
 * Source: Matías's own text in "mpitters.com — contenido", tab "Case study · Appical" (2026-11-24, narrative version).
 * PENDIENTE (Matías): what changed after launch (pages published since, traffic, leads), project duration, a quote from the client.
 * Headlines use *asterisks* around the italic accent fragment; \n = line break.
 */
export const appical = {
  meta: {
    title: 'Appical: a marketing site built like a product · Matías Pitters',
    description:
      'How Matías Pitters led a component library and CMS that let Appical’s marketing team build 10+ pages on their own before launch, without a developer.',
  },
  intro: {
    eyebrow: 'Case study · Appical',
    headline: 'A marketing site,\n*built like a product*',
    subtitle: 'Our main user wasn’t the visitor. It was Appical’s marketing team. They built 10+ pages on their own before launch.',
    facts: [
      { label: 'Result', value: '10+ pages built by the client, no developer' },
      { label: 'Role', value: 'Team lead, Webflow lead and developer' },
      { label: 'Timeline', value: 'Launched in 2023. Still live today' },
      { label: 'Client', value: 'Appical, an employee journey platform' },
    ],
  },
  problem: {
    header: {
      eyebrow: '01 · The problem',
      headline: 'On paper, *just a migration.*',
      description:
        'Appical’s site lived on HubSpot. It was complex to manage, left little room to customise and didn’t speak the brand. Moving it to Webflow was the easy sentence. The real question was who would run it the day we left.',
    },
    metrics: [
      { label: 'CMS collections', value: '18' },
      { label: 'Blog posts', value: '200+' },
      { label: 'Languages', value: '3' },
    ],
  },
  library: {
    header: {
      eyebrow: '02 · Decision one',
      headline: 'Deliver a system. *Not pages.*',
      description:
        'If we handed over pages, every new one would need us. So we handed over the pieces. A custom component library built on The System, the Webflow framework I created. Modular, and coherent across many pages. Build one yourself. The blocks are a simplified version.',
    },
  },
  forms: {
    header: {
      eyebrow: '03 · Decision two',
      headline: 'A new form *without a developer.*',
      description:
        'Forms had to scale. We kept HubSpot behind them and took the developer out of the middle. Lead magnet and success pages run from the CMS too.',
    },
    steps: [
      { label: 'Step 1', value: 'Create the form in HubSpot' },
      { label: 'Step 2', value: 'Paste its ID in Webflow' },
      { label: 'Step 3', value: 'Done' },
    ],
  },
  tools: {
    header: {
      eyebrow: '04 · Decision three',
      headline: 'Two big calls. *Ask first, then choose.*',
      description: 'Three languages and 200+ posts could turn into work that never ends. I talked to the partners behind each tool before choosing the path.',
    },
    list: [
      { label: 'Three languages', value: 'Weglot, with a language switcher we built', after: 'English, Dutch and German.' },
      { label: '200+ posts', value: 'Whalesync through Airtable', after: 'An import, not a copy and paste.' },
    ],
  },
  team: {
    header: {
      eyebrow: '05 · Working with others',
      headline: 'More than *one pair of hands.*',
      description:
        'I put the team together and led it. On the other side we had four people from Appical, and they were the ones who would run the site.',
    },
    groups: [
      { label: 'The team I built', list: ['Project manager', 'Two designers', 'Webflow developer', 'Coder', 'Me, team and Webflow lead'] },
      { label: 'Appical’s team', list: ['Project owner', 'Designer', 'Content marketing', 'Marketing ops'] },
    ],
  },
  outcome: {
    eyebrow: '06 · What changed',
    headline: 'The moment *they didn’t need us.*',
    description:
      'Before launch, Appical’s team had already built 10+ pages on their own. No dev help. What I keep most isn’t the number. It’s building something with so many people, on both sides. Those pages were the result. The site launched in 2023 and is still live today.',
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
