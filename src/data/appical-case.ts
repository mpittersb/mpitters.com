/**
 * Appical case study (/case-studies/appical). One subject: a system the client's marketing team runs without developers.
 * Subject chosen by what the job offers ask for (Matías, 2026-12-30). In his tracker, 69 of the 87 Dream and OK offers with text mention design systems.
 * Source: Matías's own text in "mpitters.com — contenido", tab "Case study · Appical" (2026-11-24, narrative version).
 * PENDIENTE (Matías): what changed after launch (pages published since, traffic, leads), project duration, a quote from the client.
 * Reading format: the headlines alone tell the story, in order. Only the H1 uses *asterisks* for the italic accent.
 */
export const appical = {
  meta: {
    title: 'Appical: a marketing site built like a product · Matías Pitters',
    description:
      'How Matías Pitters led a component library and CMS that let Appical’s marketing team build 10+ pages on their own before launch, without a developer.',
  },
  intro: {
    headline: 'A marketing site,\n*built like a product*',
    subtitle: 'Our main user wasn’t the visitor. It was Appical’s marketing team. They built 10+ pages on their own before launch.',
    facts: [
      { label: 'Role', value: 'Team lead, Webflow lead and developer' },
      { label: 'Timeline', value: 'Launched in 2023. Still live today' },
      { label: 'Client', value: 'Appical, an employee journey platform' },
    ],
  },
  cover: { alt: 'A page made of simplified blocks: hero, logos, features and a quote.' },
  problem: {
    headline: 'On paper, it was just a migration.',
    text: [
      'Appical’s site lived on HubSpot. It was complex to manage and didn’t speak the brand. It had 18 CMS collections, 200+ posts and 3 languages.',
      'Moving it to Webflow was the easy sentence. The real question was who would run it the day we left.',
    ],
  },
  library: {
    headline: 'We delivered a system, not pages.',
    text: [
      'If we handed over pages, every new one would need us. So we handed over the pieces.',
      'A component library built on The System, the Webflow framework I created. Build a page yourself. The blocks are a simplified version.',
    ],
  },
  forms: {
    headline: 'We took the developer out of the forms.',
    text: [
      'Appical’s team creates the form in HubSpot, pastes its ID in Webflow, and it’s done.',
      'Lead magnet and success pages run from the CMS too.',
    ],
  },
  tools: {
    headline: 'I asked before making the two big calls.',
    text: [
      'Three languages and 200+ posts could turn into work that never ends. I talked to the partners behind each tool before choosing.',
      'Weglot handles English, Dutch and German, with a language switcher we built. Whalesync moved the posts through Airtable. An import, not a copy and paste.',
    ],
  },
  team: {
    headline: 'I put the team together and led it.',
    text: [
      'A project manager, two designers, a Webflow developer, a coder and me.',
      'On the other side, four people from Appical: project owner, designer, content marketing and marketing ops. They were the ones who would run the site.',
    ],
  },
  outcome: {
    headline: 'They built 10+ pages without us.',
    text: [
      'Before launch, and with no dev help. The site launched in 2023 and is still live today.',
      'What I keep most isn’t the number. It’s building something with so many people, on both sides.',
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
