/**
 * The three Centiment deep dives (/case-studies/centiment-*). Each one takes a single achievement and tells it as a story in chapters.
 * Sources: Matías's Linear documents (Jan–Aug 2025), the summary Centiment prepared from its Linear, and his own notes.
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
    title: 'Design system and process',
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
    eyebrow: 'Case study · Centiment · Collaboration',
    headline: 'From shared surveys\nto *shared workspaces*',
    subtitle: 'Access was granted survey by survey. I led the design of the model that replaced it.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Design phase', value: 'Feb – Jun 2025' },
      { label: 'Worked with', value: 'CEO, engineering leads and the design team' },
      { label: 'Result', value: 'Designed in 4 months. Live today' },
    ],
  },
  problem: {
    eyebrow: '01 · The problem',
    headline: 'The product knew surveys. *It didn’t know teams.*',
    description:
      'Collaboration was a thin layer on top of surveys. You could share one with someone, and that was it. There was no place for a team, and no way to say who could do what. It also closed a door for growth, because inviting people is how a product like this spreads.',
  },
  statements: {
    header: {
      eyebrow: '02 · Decision one',
      headline: 'I wrote sentences *before drawing screens.*',
      description:
        'A screen hides its assumptions. A sentence doesn’t. I wrote the model as plain statements anyone on the team could reject. A teammate then drew each one as a diagram.',
    },
    list: [
      'Workspaces belong to an organisation.',
      'Any user can create a workspace.',
      'The creator can invite others to it.',
      'Collaborators can be editors or viewers.',
      'A collaborator can be inside the organisation or outside it.',
      'A workspace is visible only to its collaborators.',
    ],
  },
  model: {
    header: {
      eyebrow: '03 · Decision two',
      headline: 'The hierarchy was easy. *The people were not.*',
      description:
        'An organisation holds workspaces, and workspaces hold surveys. That part took little time. The work was in how each person relates to each layer, and in what happens when someone from outside joins just one workspace.',
    },
  },
  roles: {
    header: {
      eyebrow: '04 · Decision three',
      headline: 'Four roles. *One plain rule for each action.*',
      description:
        'First I defined the verbs. What “edit a theme” means. Why duplicating counts as creating. Then I wrote what every role can do with them. Pick a role to see its rules for themes and contacts.',
    },
  },
  favourites: {
    header: {
      eyebrow: '05 · Decision four',
      headline: 'Favourites *lost their own group.*',
      description:
        'An early version listed favourites in a group of their own, away from the group each workspace belonged to. I removed it. A favourite now stays where it belongs and moves to the top.',
    },
    before: { label: 'Before', alt: 'Before: the sidebar lists a favourite workspace in its own group, apart from Shared and Private.' },
    after: { label: 'After', alt: 'After: the sidebar has only Shared and Private. The favourite stays in its group, first in the list.' },
  },
  others: {
    eyebrow: '06 · Working with others',
    headline: 'The hard part *was not design.*',
    description:
      'The product already had its own access logic, and the new model had to replace it. That was a technical problem more than a design one. The structure was a shared call with the engineering leads. I drove those conversations, pushed back when a new feature request bent the model, and brought clear decisions so nobody had to guess what a role meant.',
  },
  outcome: {
    header: {
      eyebrow: '07 · What changed',
      headline: 'From six sentences *to a live product.*',
      description:
        'I completed the design with the team in June 2025. It was in staging when I left in August, and today organisations and workspaces are live. I wasn’t there to measure the launch. What I left behind is one written model for product, design and engineering, and the design built on top of it.',
    },
    timeline: [
      { label: '19 Feb', value: 'Statements about users and workspaces' },
      { label: '19 Mar', value: '22 issues in one day split the model into flows and components' },
      { label: 'Apr – Jun', value: 'Naming, sorting, icons and permissions refined with the team' },
      { label: '26 Jun', value: 'Design completed. I wrote 59 of its issues' },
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
  intro: {
    eyebrow: 'Case study · Centiment · Survey builder',
    headline: 'Once free.\nNow *a revenue line*',
    subtitle: 'Researchers need depth. I redesigned the builder so they could reach all of it without getting lost.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Nov 2023 – Aug 2025' },
      { label: 'Worked with', value: 'CEO, project managers, engineering and the design team' },
      { label: 'Result', value: 'A new subscription-based revenue line' },
    ],
  },
  problem: {
    eyebrow: '01 · The problem',
    headline: 'A profitable service. *A product given away.*',
    description:
      'Centiment made its money finding people to answer surveys. The survey builder came free with it. Many clients bought the audience and built their survey on another platform. The goal was a builder good enough to charge for, so each side of the business would feed the other.',
  },
  levels: {
    header: {
      eyebrow: '02 · Decision one',
      headline: 'Every setting has *one of three homes.*',
      description:
        'Logic, quotas, randomising, minimum times. Researchers use all of it, so hiding it was not an option. I sorted control by what it affects. Once you know the level, you know where to look.',
    },
    cards: [
      { level: 'survey' as const, title: 'Survey', text: 'What applies to everyone who answers. Quotas and survey settings.', alt: 'Survey level highlighted: the whole survey.' },
      { level: 'question' as const, title: 'Question', text: 'What applies to one question. Its type, its options, its logic.', alt: 'Question level highlighted: one question inside the survey.' },
      { level: 'item' as const, title: 'Item', text: 'What applies to a single answer inside a question.', alt: 'Item level highlighted: one answer inside a question.' },
    ],
  },
  types: {
    header: {
      eyebrow: '03 · Decision two',
      headline: '15 question types *built on 5 bodies.*',
      description:
        'Designing 15 types one by one gives you 15 things to learn. I looked for what they share. New types now come from existing ones, and the side panel adapts to whichever is selected.',
    },
  },
  logic: {
    header: {
      eyebrow: '04 · Decision three',
      headline: 'Every rule has *the same two halves.*',
      description:
        'Logic is where survey tools get hard. I described all of it with one structure. An evaluation asks if a condition is met. A result says what happens then. Change the parts below. The sentence keeps its shape.',
    },
  },
  audience: {
    header: {
      eyebrow: '05 · Decision four',
      headline: 'Buying an audience *in the same place.*',
      description:
        'The survey can live in our builder, on another platform, or not exist yet. The flow had to work for all three, and inside the limits of the payment and contract tools we depended on. We settled on four phases.',
    },
    phases: [
      { label: 'Request', value: 'Define the audience', after: 'Responses, targeting, and where the survey lives.' },
      { label: 'Sign', value: 'Sign the proposal', after: 'Handled with PandaDoc.' },
      { label: 'Submit', value: 'Hand over the survey', after: 'Connect it from the builder, or share a link.' },
      { label: 'Collect', value: 'Follow the study', after: 'Who has answered, and when the data is ready.' },
    ],
  },
  others: {
    eyebrow: '06 · Working with others',
    headline: 'The people closest to clients *set the priorities.*',
    description:
      'I did not run user research myself. Project managers talked to clients every day, and twice a week they and the CEO brought me what they heard. I turned that into design priorities. When backend and design ran at different speeds, I sat between the two and helped the CEO decide what went first.',
  },
  outcome: {
    eyebrow: '07 · What changed',
    headline: 'What was free *is now the product.*',
    description:
      'The redesign, and the dev team that built it, turned a free add-on into a new subscription-based revenue line. Having builder and audience in one place pulls in clients from competitors. For researchers, building the survey and buying the audience no longer means two platforms.',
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
    title: 'Centiment: design system and process · Matías Pitters',
    description:
      'A design system built from zero at Centiment, and the approval checks, file structure and workflow that let a team run it.',
  },
  intro: {
    eyebrow: 'Case study · Centiment · Design system',
    headline: 'A design system\n*a team can run*',
    subtitle: 'I built the library from zero. Then I wrote the rules that keep it standing without me.',
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Nov 2023 – Aug 2025' },
      { label: 'Worked with', value: '2 designers I helped hire, and the engineering team' },
      { label: 'Result', value: 'Still the base the product is built on' },
    ],
  },
  problem: {
    eyebrow: '01 · The problem',
    headline: 'They asked for *a UI refresh.*',
    description:
      'The product had been built by its developers, with contract design now and then. It had no visual line and nobody had written down how its parts related. A new coat of paint would have lasted until the next feature.',
  },
  library: {
    header: {
      eyebrow: '02 · Decision one',
      headline: 'Two users. *Two related systems.*',
      description:
        'A researcher builds the survey. A respondent answers it, and that survey can wear someone else’s brand. I did not want one library trying to serve both. They share foundations, and the respondent side has its own token layer for themes.',
    },
    stats: [
      { label: 'Components', value: '~180' },
      { label: 'Variants', value: '1,500+' },
      { label: 'Tokens in three tiers', value: '~500' },
      { label: 'Designers I led', value: '2' },
    ],
  },
  approval: {
    header: {
      eyebrow: '03 · Decision two',
      headline: 'Six checks decide. *Not opinions.*',
      description:
        'Development and product each sign off on three things. My first draft had eight open questions, and open questions get open answers. The final version has six short checks. Tick them to approve a component.',
    },
    wording: {
      eyebrow: 'One line I fought for',
      before: 'Design system conventions',
      after: 'Expected use cases and states',
      text: 'This is what the completeness check asks about. The first wording checks the design against a document. The second makes a developer check it against everything they expect the component to do.',
    },
  },
  files: {
    header: {
      eyebrow: '04 · Decision three',
      headline: 'You know what a file is *before you open it.*',
      description:
        'The name says where it belongs. The cover colour says what it is for. Inside, every file follows the same page order, from research to finished flows.',
    },
    alt: 'Figma file structure: foundations, component libraries, a handoff kit and the feature files that use them.',
  },
  process: {
    header: {
      eyebrow: '05 · Working with others',
      headline: 'Agree on the direction *before polishing it.*',
      description:
        'Rough designs go to the whole team first. Components and final screens come after the direction is approved. Nobody polishes a design the team hasn’t agreed to. I put it in writing in August 2025, before handing over to the next design lead.',
    },
    steps: [
      { label: 'Step 1', value: 'Ask', after: 'Priority and people are already confirmed.' },
      { label: 'Step 2', value: 'Alignment', after: 'Everyone reads the ask the same way.' },
      { label: 'Step 3', value: 'Research', after: 'References set a base for the direction.' },
      { label: 'Step 4', value: 'Exploratory design', after: 'Rough designs, until the UX holds.' },
      { label: 'Milestone', value: 'Team approval', after: 'The direction is locked.' },
      { label: 'Step 6', value: 'Design system', after: 'New components are created or changed.' },
      { label: 'Step 7', value: 'Final design', after: 'Every flow a developer needs.' },
      { label: 'Milestone', value: 'Final blessing', after: 'Approved for development.' },
    ],
  },
  outcome: {
    header: {
      eyebrow: '06 · What changed',
      headline: 'Other people *picked it up.*',
      description:
        'That is the test for a system. I started alone and left a team working with it, a new design lead and a product still growing on the same base.',
    },
    cards: [
      { title: 'Engineering adopted Storybook.', text: 'Higher design standards made the team want a place to check the UI against them.', art: 'ready' as const, alt: 'A row of checked criteria.' },
      { title: 'Design, product and dev in Linear.', text: 'I drove the move from Jira. No status changes without a comment saying why.', art: 'tooling' as const, alt: 'From Jira to Linear.' },
      { title: 'Every component has owners.', text: 'Product, design and dev, named in its Figma header.', art: 'ownership' as const, alt: 'Product, design and dev owners linked to a component.' },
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
