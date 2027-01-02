/**
 * The three Centiment deep dives (/case-studies/centiment-*). Each one takes a single achievement and tells it as a story in chapters.
 * Sources: Matías's Linear documents (Jan–Aug 2025), the summary Centiment prepared from its Linear, and his own notes.
 * One subject per case, chosen by what the job offers ask for (Matías, 2026-12-30): permissions · depth for expert users · running a design system.
 * Every case answers three questions (Matías, 2026-12-30): what I decided, how I worked with others, what changed after.
 * PENDIENTE (Matías): results after launch. Collaboration is live (Matías, 2026-12-30), without usage data; the builder became a new subscription line (Matías, 2026-12-30), without figures yet.
 * Admin+, pricing and where logic lives: Matías's answers (MPI-50, 2027-01-01) and the alternatives on his FigJam boards.
 * Headlines use *asterisks* around the italic accent fragment (brief §11.1.2); \n = line break.
 */
import { figmaLinks } from './figma-links';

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
    figma: figmaLinks.centimentCollaboration,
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
      'Behind it there were two layers, kept in sync by hand. Access lived on each survey. Team roles sat on top. If you invited someone who already paid, they stayed in their own account. If they didn’t, your team absorbed them.',
      'It also closed a door for growth. Inviting people is how a product like this spreads.',
    ],
  },
  approach: {
    headline: 'I ordered the problem before proposing an answer.',
    text: [
      'A model like this touches everything. Nobody could hold it all in their head, me included. So I used the same five steps for every big call.',
      'I was the one who had gathered the information and made it simple, so my proposals carried weight. The decision was still made by everyone at the table.',
    ],
    list: [
      { title: 'Absorb', text: 'What the team already knew, and how the product worked.' },
      { title: 'Structure', text: 'The things in it, and how they relate.' },
      { title: 'Assume', text: 'My assumptions, written where anyone could see them.' },
      { title: 'Propose', text: 'Ideas, and ways to study what we didn’t know.' },
      { title: 'Decide', text: 'Together, with every stakeholder.' },
    ],
  },
  statements: {
    headline: 'I wrote sentences before I drew screens.',
    text: [
      'A screen hides its assumptions. A sentence doesn’t. I wrote the model as plain statements anyone on the team could reject. These were the first six.',
      'A teammate then drew each one as a diagram. We ended up with around 50 of them in FigJam. One rule each, a sentence and a picture. Each could be discussed and settled on its own.',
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
      'An organisation holds workspaces, and workspaces hold surveys. That part took little time. The work was in how each person relates to each layer.',
      'One rule unlocked it. Your role in the organisation doesn’t set your role in a workspace. An owner can be a viewer. A member can run a workspace of their own.',
      'People from outside only see the workspace they were invited to.',
    ],
  },
  levels: {
    headline: 'So roles live on two levels.',
    text: [
      'One level answers who is in, who pays and who invites. The other answers who builds and who only looks.',
      'If you mix them, being an admin of the company makes you an editor of every project. Even the ones you only want to follow.',
    ],
    list: [
      { title: 'Organisation', text: 'One owner, always. Then admins and members. It decides billing and who can join.' },
      { title: 'Workspace', text: 'A creator, co-creators, editors and viewers. It decides who builds surveys and who only sees them.' },
    ],
  },
  roles: {
    headline: 'I gave each role one plain rule per action.',
    text: [
      'First I defined the verbs. What “edit a theme” means. Why duplicating counts as creating. Without that, two people can agree on a rule and build different things.',
      'Then I wrote what each of the four roles can do. Members can create themes and edit their own. Contacts are closed to everyone below admin, and so are the email collectors that use them.',
      'Pick a role to see its rules.',
    ],
  },
  removed: {
    headline: 'We removed a role to keep the model easy to learn.',
    text: [
      'The first model had one more role in the organisation, Admin+. It let the owner hand full control of the organisation to someone else, billing and contacts included.',
      'The need was real. But people already had to tell owner, admin and member apart, and a fourth role was too much to hold in your head.',
      'So we kept the need and dropped the role. An admin can also be given billing, contacts or both. Inside the organisation there are still only three roles to learn.',
    ],
  },
  edges: {
    headline: 'The edge cases were the real design.',
    text: [
      'A clean diagram survives until someone asks “and what if”. I collected those questions and gave each one a rule.',
    ],
    list: [
      { title: 'What if I just want to try something?', text: 'Everyone has a private workspace. It can’t be deleted, and its surveys can’t be published until you move them to a shared one.' },
      { title: 'What if the creator needs help running it?', text: 'They name co-creators. A co-creator can do the same, except name others or delete the workspace.' },
      { title: 'What if a client needs to edit?', text: 'You invite them as an external editor. They can create surveys in that workspace, and it is the only one they see.' },
      { title: 'What if I work with two companies?', text: 'One person can belong to several organisations.' },
    ],
  },
  pricing: {
    headline: 'The price follows the value, and the value is in the answers.',
    text: [
      'A new model for teams changes what you can charge for. That took a lot of debate. We looked at charging per account and per workspace, using the same case, a consultant who works with several clients.',
      'The better question was where the value is. Nobody runs a survey to have a workspace. They run it for the results.',
      'So the price follows use, counted in the responses an organisation collects. The more a team builds, the more it collects, and that is where Centiment grows too.',
    ],
    list: [
      { title: 'Responses', text: 'The main measure. You pay for the results you get.' },
      { title: 'Seats', text: 'They count too, but less.' },
      { title: 'Surveys and workspaces', text: 'No limit. A team creates as many as it needs.' },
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
      'It started in February 2025 with written statements. A month later I split the model into flows and components, 22 issues in one day. From April to June we refined naming, sorting, icons and permissions with the team.',
      'We completed the design in June. It was in staging when I left in August. Today organisations and workspaces are live.',
      'I wasn’t there to measure the launch. I left one written model for product, design and engineering, and the design built on top of it.',
    ],
  },
};

export type Permission = 'yes' | 'limited' | 'no';
export const roleActions = ['Use themes', 'Create themes', 'Edit themes', 'Add, manage and remove contacts', 'Use contacts', 'Work with email collectors'];
export const roles: { name: string; rules: { access: Permission; note: string }[] }[] = [
  { name: 'Owner', rules: roleActions.map(() => ({ access: 'yes', note: 'Yes' })) },
  {
    name: 'Admin',
    // Managing contacts is a permission added to an admin. Without it, they can still use their own contacts (Matías, 2027-01-01).
    rules: [
      { access: 'yes', note: 'Yes' },
      { access: 'yes', note: 'Yes' },
      { access: 'yes', note: 'Yes' },
      { access: 'limited', note: 'If given access' },
      { access: 'limited', note: 'Their own' },
      { access: 'yes', note: 'Yes' },
    ],
  },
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
    figma: figmaLinks.centimentSurveyBuilder,
    facts: [
      { label: 'Role', value: 'Product Design Lead' },
      { label: 'Duration', value: 'Nov 2023 – Aug 2025' },
      { label: 'Worked with', value: 'CEO, project managers, engineering and the design team' },
    ],
  },
  problem: {
    headline: 'Clients bought the audience and built the survey somewhere else.',
    text: [
      'Centiment was a service business at heart. Researchers came to find people who would answer their surveys. The builder came free with it, and many clients used another platform instead.',
      'The goal was a builder good enough to charge for. Then each side of the business would feed the other. Builder users would buy audiences, and audience clients would build their surveys here.',
    ],
  },
  users: {
    headline: 'Two people use it, and they want opposite things.',
    text: [
      'A researcher builds the survey. They want depth and control. A respondent answers it. They want to finish.',
      'The promise was to be as powerful as Qualtrics and as friendly as Typeform. Most of the complexity lives with the researcher, so that is where I spent most of the time.',
    ],
  },
  entities: {
    headline: 'We agreed on the parts before drawing the screens.',
    text: [
      'The product’s data model wasn’t fully defined. I took what existed and proposed how to solve the gaps. With the team, we settled what the product is made of and how each part relates to the others.',
      'It took a lot of conversation. Once the parts were clear, I led their translation into the interface.',
    ],
  },
  levels: {
    headline: 'I gave every setting one of three homes.',
    text: [
      'Logic, quotas, randomising, minimum times. Researchers use all of it, so hiding it was not an option. Showing it all at once was not one either.',
      'I sorted control by what it affects. Once you know the level, you know where to look.',
      'Each pattern had to pass two tests. First, a researcher understands it. Then, it works the same way across the whole app.',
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
      'Designing 15 types one by one gives you 15 things to learn, and 15 things to build. I looked for what they share.',
      'A matrix and an NPS look nothing alike, but they build on the same base. New types now come from existing ones, and the side panel adapts to whichever is selected.',
    ],
  },
  logic: {
    headline: 'I wrote every logic rule as the same sentence.',
    text: [
      'Logic is where survey tools get hard. I described all of it with one structure. If this is met, then that happens.',
      'The first half has a source, an operator and a value. The second has an action. Questions, variables, quotas, languages and collectors all fit in it. I wrote it down as a document, so design and engineering used the same words.',
      'Change the parts below. The sentence keeps its shape.',
    ],
  },
  cases: {
    headline: 'One sentence had to hold all of this.',
    text: [
      'Logic is not one feature. It is many. These are some of the ones a researcher uses in a single survey.',
      'Conditions can also be combined. All of them must be true, at least one must be true, or one rule follows another.',
    ],
    list: [
      { title: 'Skip logic', text: 'Jump to another question depending on the answer.' },
      { title: 'Display logic', text: 'Show a question, or a single option, only to some people.' },
      { title: 'Carry forward', text: 'Reuse the options someone picked in a later question.' },
      { title: 'Quotas', text: 'Stop when a group has enough answers.' },
    ],
  },
  logicPlace: {
    headline: 'All that logic needed one place to live.',
    text: [
      'Some rules belong to one question. Others run across the whole survey. We sketched four places to put them.',
      'Two things told them apart. Can you reach a question’s logic from the question? And can you check every rule in one place?',
      'Only the fourth did both, so that is the one we built. Logic is a heavy task, and it gets a full screen of its own.',
    ],
    list: [
      { title: '1. Everything in the left panel', text: 'Dropped. One place for all of it, but the panel was overloaded and a question’s own logic stayed hidden.' },
      { title: '2. Split between the left and right panels', text: 'Dropped. A question’s logic was easy to reach, but there were two places to check.' },
      { title: '3. A full-screen modal', text: 'Dropped. Space to think and one place to check, but a question’s own logic stayed hidden.' },
      { title: '4. The same modal, also opened from the question', text: 'Built. The right panel of each question takes you to its logic, in the same place as the rest.' },
    ],
  },
  others: {
    headline: 'The people closest to clients set the priorities.',
    text: [
      'I did not run user research myself. Project managers talked to clients every day. Twice a week, they and the CEO brought me what they heard, and I turned it into design priorities.',
      'Requests often arrived as features. I looked for the need behind each one, and pushed back when it didn’t fit the structure we had agreed on.',
      'When backend and design ran at different speeds, I sat between the two and helped the CEO decide what went first.',
    ],
  },
  release: {
    headline: 'It went out step by step.',
    text: [
      'A team of 8 to 9 developers built it. We released it in parts, not in one big launch.',
      'Design QA and a handoff kit in Figma kept what shipped true to what we designed.',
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
    figma: figmaLinks.centimentDesignSystem,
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
      'A new coat of paint would have lasted until the next feature. When I started asking questions, it was clear the product needed more. A shared understanding of what it was made of, and one visual direction.',
    ],
  },
  library: {
    headline: 'I built two related systems, not one.',
    text: [
      'A researcher builds the survey. A respondent answers it, and that survey can wear someone else’s brand. One library could not serve both.',
      'They share foundations, and the respondent side has its own tokens for themes. In total, about 180 components, 1,500+ variants and 500 tokens.',
      'The tokens come in three tiers. The raw value, what it means and which component uses it.',
    ],
  },
  tokens: {
    headline: 'A colour has three names, and each has a job.',
    text: [
      'With one layer of tokens, changing a colour means finding every place that uses it. With three, you change the decision, not the places.',
    ],
    list: [
      { title: 'color/neutral/900', text: 'The raw value. It says what the colour is.' },
      { title: 'color/surface/brand', text: 'The meaning. It says what the colour is for.' },
      { title: 'input/default/bg/default', text: 'The component. It says exactly where it goes.' },
    ],
  },
  requests: {
    headline: 'Every request had to go through the system.',
    text: [
      'Requests came in fast, and the easy answer is always a new component.',
      'I dug into the need behind each one, then looked at what the system already had. New work was built on the foundations, not around them.',
    ],
  },
  approval: {
    headline: 'Six checks decide, not opinions.',
    text: [
      'My first draft had eight open questions, and open questions get open answers. The final version has six short checks. Development signs off three and product the other three.',
      'I fought for one line. “Design system conventions” became “expected use cases and states”. The first checks a design against a document. The second makes a developer think of the loading, the error and the empty state.',
      'Tick them to approve a component.',
    ],
  },
  files: {
    headline: 'You know what a file is before you open it.',
    text: [
      'The name says where it belongs. Four letters for the area of the product, then what the file covers.',
      'The cover colour says what it is for. Black is a library, blue is current work, light blue is the future. Old files go to an archive. Nothing gets deleted.',
      'Inside, every file follows the same page order. Research stays apart from the finished flows, so a developer never builds from a draft.',
    ],
    alt: 'Figma file structure: foundations, component libraries, a handoff kit and the feature files that use them.',
  },
  ready: {
    headline: '“Ready for dev” means one thing.',
    text: [
      'I defined what a design needs before a developer picks it up. From then on, every handoff met the same bar.',
      'Each component names its three owners in the Figma header. Product, design and dev. If you have a question, you know who to ask.',
      'I also built an internal kit to document states, flows and notes next to the screens.',
    ],
  },
  process: {
    headline: 'We agreed on the direction before polishing it.',
    text: [
      'Nobody should polish a design the team hasn’t agreed to. So the direction gets approved first, with rough designs.',
      'The design system comes in after that approval, not before. If a flow needs a new component, we build it once we know the flow is right.',
      'Small asks can skip steps. I put it in writing in August 2025, before handing over to the next design lead.',
    ],
    list: [
      { title: 'Ask and alignment', text: 'Everyone reads the request the same way.' },
      { title: 'Research and rough designs', text: 'Quick versions, repeated until the doubts are gone.' },
      { title: 'First approval', text: 'The team confirms the direction.' },
      { title: 'System and final design', text: 'New components, then every screen a developer needs.' },
      { title: 'Second approval', text: 'The wider team says yes to building it.' },
    ],
  },
  team: {
    headline: 'I started alone. Then we were three.',
    text: [
      'We hired a part-time designer, and later a full-time one. What I had in my head had to work for them too.',
      'I drove the move from Jira to Linear, so design, product and dev worked in one place. We agreed on one rule. No status changes without a comment saying why.',
    ],
  },
  outcome: {
    headline: 'Other people picked it up.',
    text: [
      'That is the test for a system. When I left, I handed over to a new design lead. The team still builds on the same components and the same visual language.',
      'Engineering adopted Storybook to check the UI against the designs.',
      'What I took away is simple. When design and dev share the same language, everything else gets easier.',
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
