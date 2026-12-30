/**
 * The three Centiment deep dives (/case-studies/centiment-*). Each one takes a single achievement and tells it as a story in chapters.
 * Sources: Matías's Linear documents (Jan–Aug 2025), the summary Centiment prepared from its Linear, and his own notes.
 * One subject per case, chosen by what the job offers ask for (Matías, 2026-12-30): permissions · depth for expert users · running a design system.
 * Every case answers three questions (Matías, 2026-12-30): what I decided, how I worked with others, what changed after.
 * PENDIENTE (Matías): results after launch. Collaboration is live (Matías, 2026-12-30), without usage data; the builder became a new subscription line (Matías, 2026-12-30), without figures yet.
 * Headlines use *asterisks* around the italic accent fragment (brief §11.1.2); \n = line break.
 */
export interface CaseLink {
  key: string;
  title: string;
  text: string;
  href: string;
}

export const caseLinks: CaseLink[] = [
  {
    key: 'overview',
    title: 'Centiment, the full picture',
    text: 'Hired for a facelift. Built the foundations.',
    href: '/case-studies/centiment',
  },
  {
    key: 'collaboration',
    title: 'Teams and roles',
    text: 'Organisations, workspaces and roles, written as sentences before they were screens.',
    href: '/case-studies/centiment-collaboration',
  },
  {
    key: 'survey-builder',
    title: 'Survey builder',
    text: 'A free add-on that became a subscription revenue line.',
    href: '/case-studies/centiment-survey-builder',
  },
  {
    key: 'design-system',
    title: 'Design system',
    text: 'A design system from zero, and the rules that let a team run it.',
    href: '/case-studies/centiment-design-system',
  },
];

export const collaboration = {
  meta: {
    title: 'Centiment: the collaboration model · Matías Pitters',
    description:
      'How Centiment went from sharing surveys one by one to organisations, workspaces and roles. A case study on permissions and information architecture.',
  },
  intro: {
    headline: 'From shared surveys\nto *shared workspaces*',
    subtitle: 'Access was granted survey by survey. I led the design of the model that replaced it. We designed it in four months, and it is live today.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Feb – Jun 2025' },
      { label: 'Worked with', value: 'CEO, engineering leads and the design team' },
    ],
  },
  problem: {
    headline: 'The product knew surveys. It didn’t know teams.',
    text: [
      'You could share a survey with someone, and that was it. There was no place for a team, and no way to say who could do what.',
      'It also closed a door for growth. Inviting people is how a product like this spreads.',
    ],
  },
  statements: {
    headline: 'I wrote sentences before I drew screens.',
    text: [
      'A screen hides its assumptions. A sentence doesn’t. I wrote the model as plain statements anyone on the team could reject.',
      'A teammate then drew each one as a diagram.',
    ],
    list: [
      { text: 'Workspaces belong to an organisation.' },
      { text: 'Any user can create a workspace.' },
      { text: 'The creator can invite others to it.' },
      { text: 'Collaborators can be editors or viewers.' },
      { text: 'A collaborator can be inside the organisation or outside it.' },
      { text: 'A workspace is visible only to its collaborators.' },
    ],
  },
  model: {
    headline: 'The hierarchy was easy. The people were not.',
    text: [
      'An organisation holds workspaces, and workspaces hold surveys. That part took little time.',
      'The work was in how each person relates to each layer. And in what happens when someone from outside joins just one workspace.',
    ],
  },
  roles: {
    headline: 'I gave each role one plain rule per action.',
    text: [
      'First I defined the verbs. What “edit a theme” means. Why duplicating counts as creating.',
      'Then I wrote what each of the four roles can do with them. Pick a role to see its rules.',
    ],
  },
  others: {
    headline: 'The hard part was not design.',
    text: [
      'The product already had its own access logic, and the new model had to replace it. The structure was a shared call with the engineering leads.',
      'I drove those conversations. I pushed back when a new feature request bent the model, and brought clear decisions so nobody had to guess what a role meant.',
    ],
  },
  outcome: {
    headline: 'Six sentences became a live product.',
    text: [
      'We completed the design in June 2025. It was in staging when I left in August. Today organisations and workspaces are live.',
      'I wasn’t there to measure the launch. I left one written model for product, design and engineering, and the design built on top of it.',
    ],
  },
};

export type Permission = 'yes' | 'limited' | 'no';
export const roleActions = ['Use themes', 'Create themes', 'Edit themes', 'Add, manage and remove contacts', 'Use contacts', 'Work with email collectors'];
export const roles: { name: string; rules: { access: Permission; note: string }[] }[] = [
  { name: 'Owner', rules: roleActions.map(() => ({ access: 'yes', note: 'Yes' })) },
  { name: 'Admin', rules: roleActions.map(() => ({ access: 'yes', note: 'Yes' })) },
  {
    name: 'Member',
    rules: [
      { access: 'yes', note: 'Yes' },
      { access: 'yes', note: 'Yes' },
      { access: 'limited', note: 'Only their own' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
    ],
  },
  {
    name: 'External',
    rules: [
      { access: 'limited', note: 'In workspaces they share' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
      { access: 'no', note: 'No' },
    ],
  },
];

export const surveyBuilder = {
  meta: {
    title: 'Centiment: the survey builder · Matías Pitters',
    description:
      'How Centiment’s survey builder went from free add-on to a new subscription-based revenue line. A case study on designing depth for expert users.',
  },
  /**
   * Reading format, as in every case: the chapter headlines alone tell the story, in order. One sentence each, no accent.
   * Paragraphs are short, one idea each.
   */
  intro: {
    headline: 'Once free.\nNow *a revenue line*',
    subtitle:
      'Centiment gave its survey builder away. I led the redesign, and it became a new subscription-based revenue line.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Nov 2023 – Aug 2025' },
      { label: 'Worked with', value: 'CEO, project managers, engineering and the design team' },
    ],
  },
  problem: {
    headline: 'Clients bought the audience and built the survey somewhere else.',
    text: [
      'Centiment made its money finding people to answer surveys. The builder came free with it, and many clients used another platform instead.',
      'The goal was a builder good enough to charge for, so each side of the business would feed the other.',
    ],
  },
  levels: {
    headline: 'I gave every setting one of three homes.',
    text: [
      'Logic, quotas, randomising, minimum times. Researchers use all of it, so hiding it was not an option.',
      'I sorted control by what it affects. Once you know the level, you know where to look.',
    ],
    list: [
      { title: 'Survey', text: 'What applies to everyone who answers. Quotas and survey settings.' },
      { title: 'Question', text: 'What applies to one question. Its type, its options, its logic.' },
      { title: 'Item', text: 'What applies to a single answer inside a question.' },
    ],
  },
  types: {
    headline: 'I designed 15 question types on 5 bodies.',
    text: [
      'Designing 15 types one by one gives you 15 things to learn. I looked for what they share.',
      'New types now come from existing ones, and the side panel adapts to whichever is selected.',
    ],
  },
  logic: {
    headline: 'I wrote every logic rule as the same sentence.',
    text: [
      'Logic is where survey tools get hard. I described all of it with one structure: if this is met, then that happens.',
      'Change the parts below. The sentence keeps its shape.',
    ],
  },
  others: {
    headline: 'The people closest to clients set the priorities.',
    text: [
      'I did not run user research myself. Project managers talked to clients every day. Twice a week, they and the CEO brought me what they heard, and I turned it into design priorities.',
      'When backend and design ran at different speeds, I sat between the two and helped the CEO decide what went first.',
    ],
  },
  outcome: {
    headline: 'The free add-on became a subscription.',
    text: [
      'It took the redesign and the dev team that built it.',
      'Having builder and audience in one place pulls in clients from competitors. For researchers, it no longer means two platforms.',
    ],
  },
};

/** Logic sets: parts from "Anatomy of logic sets" (Feb 2025). Values are samples. */
export const logicSources = [
  { source: 'Question', subject: 'How often do you shop?', operator: 'is any of', value: 'Every week' },
  { source: 'Variable', subject: 'Customer type', operator: 'is equal to', value: 'Returning' },
  { source: 'Language', subject: 'Survey language', operator: 'is equal to', value: 'Spanish' },
  { source: 'Collector', subject: 'Collector', operator: 'is any of', value: 'QR code' },
];
export const logicActions = [
  { action: 'Display a message', result: 'display a message' },
  { action: 'Calculate', result: 'calculate a score' },
];

export const designSystem = {
  meta: {
    title: 'Centiment: a design system a team can run · Matías Pitters',
    description:
      'A design system built from zero at Centiment, and the approval checks, file structure and workflow that let a team run it.',
  },
  intro: {
    headline: 'A design system\n*a team can run*',
    subtitle: 'I built the library from zero. Then I wrote the rules that keep it standing without me. The product is still built on it.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Nov 2023 – Aug 2025' },
      { label: 'Worked with', value: '2 designers I helped hire, and the engineering team' },
    ],
  },
  problem: {
    headline: 'They asked for a UI refresh.',
    text: [
      'The product had been built by its developers, with contract design now and then. Nobody had written down how its parts related.',
      'A new coat of paint would have lasted until the next feature.',
    ],
  },
  library: {
    headline: 'I built two related systems, not one.',
    text: [
      'A researcher builds the survey. A respondent answers it, and that survey can wear someone else’s brand. One library could not serve both.',
      'They share foundations, and the respondent side has its own tokens for themes. In total, about 180 components, 1,500+ variants and 500 tokens.',
    ],
  },
  approval: {
    headline: 'Six checks decide, not opinions.',
    text: [
      'My first draft had eight open questions, and open questions get open answers. The final version has six short checks. Tick them to approve a component.',
      'I fought for one line. “Design system conventions” became “expected use cases and states”. The first checks a design against a document. The second checks it against real use.',
    ],
  },
  files: {
    headline: 'You know what a file is before you open it.',
    text: [
      'The name says where it belongs. The cover colour says what it is for.',
      'Inside, every file follows the same page order, from research to finished flows.',
    ],
    alt: 'Figma file structure: foundations, component libraries, a handoff kit and the feature files that use them.',
  },
  process: {
    headline: 'We agreed on the direction before polishing it.',
    text: [
      'Rough designs go to the whole team first. Components and final screens come after the direction is approved.',
      'I put it in writing in August 2025, before handing over to the next design lead.',
    ],
  },
  outcome: {
    headline: 'Other people picked it up.',
    text: [
      'That is the test for a system. I started alone. I left a team working with it and a new design lead.',
      'Engineering adopted Storybook to check the UI against the designs. Design, product and dev moved from Jira to Linear. Every component has named owners.',
    ],
  },
};

export const approvalChecks = [
  {
    team: 'Development',
    checks: [
      { name: 'Feasibility', question: 'Can we build it as designed?' },
      { name: 'Completeness', question: 'Does it cover all expected use cases and states?' },
      { name: 'Maintainability', question: 'Can we support it at scale?' },
    ],
  },
  {
    team: 'Product',
    checks: [
      { name: 'Purpose', question: 'Do you fully understand what it is for?' },
      { name: 'Product cohesion', question: 'Does it fit our design system and behaviour patterns?' },
      { name: 'Accessibility', question: 'Does it meet WCAG requirements?' },
    ],
  },
];
