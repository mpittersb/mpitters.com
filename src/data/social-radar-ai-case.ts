/**
 * Social Radar case study (/case-studies/social-radar-ai). One subject: the AI pipeline and when it asks a person.
 * Separate from the user research case (/case-studies/social-radar). PENDIENTE (Matías): whether it gets published.
 * Subject chosen by Matías's request (2026-12-30: one point, the one that best answers the job offers). In his tracker, 87 Dream and OK offers
 * have text: 51 mention automation or workflows and 35 AI in the product.
 * Sources: Matías's docs "Case study Social Radar" (2026-12-11, flow checked against the product's repo) and "mpitters.com — contenido",
 * his "Grid focus" artboards and his CV figures (Dec 2026).
 * PENDIENTE (Matías): time saved per week, a real screenshot of the inbox to compare the drawing with.
 * Headlines use *asterisks* around the italic accent fragment; \n = line break.
 */
export const socialRadarAi = {
  meta: {
    title: 'Social Radar: when the AI asks · Matías Pitters',
    description:
      'How Matías Pitters designed the AI pipeline behind Social Radar: what it decides alone, when it asks a person and how it learns from the answer.',
  },
  intro: {
    eyebrow: 'Case study · Social Radar · AI pipeline',
    headline: 'The AI decides.\n*Or it asks me*',
    subtitle: 'Social Radar lists Latin dance events across Spain. An AI finds them on Instagram. I designed what it can do alone and when it needs a person.',
    facts: [
      { label: 'Result', value: '70% of events go in with no human touch' },
      { label: 'Role', value: 'Founder and product designer. End to end' },
      { label: 'Timeline', value: 'Nov 2025 – today' },
      { label: 'Built with', value: 'Claude Code, Claude Haiku, Apify and Convex' },
    ],
  },
  problem: {
    header: {
      eyebrow: '01 · The problem',
      headline: 'Latin dance events scattered across hundreds of *Instagram accounts.*',
      description:
        'I dance, and I lived these three problems. One agenda solves them, but only if someone reads hundreds of accounts every day. And only if what it says is right.',
    },
    list: [
      'Spending too much time looking for the right event.',
      'Finding the perfect event, only to realise it was yesterday.',
      'Missing details, or accounts sharing unreliable information.',
    ],
  },
  questions: {
    header: {
      eyebrow: '02 · Decision one',
      headline: 'One big question *became three small ones.*',
      description:
        'I didn’t ask the AI to “find events”. I split the job into small steps, each with one clear answer. The cheap question goes first, so three out of four posts stop there and never pay for a full reading.',
    },
    list: [
      { label: 'Question 1', value: 'Is it a poster?', after: 'It looks at the image and the caption.' },
      { label: 'Question 2', value: 'What is it?', after: 'A social, a class or a memory of last night.' },
      { label: 'Question 3', value: 'Is everything clear?', after: 'Date, time, venue and which event it belongs to.' },
    ],
  },
  ask: {
    header: {
      eyebrow: '03 · Decision two',
      headline: 'When in doubt, *it asks.*',
      description:
        'A wrong event sends people to a closed door. So the pipeline has three exits, not two. It publishes, it discards or it asks me. Try it yourself. The posts are samples, the steps are real.',
    },
  },
  inbox: {
    header: {
      eyebrow: '04 · Decision three',
      headline: 'Every correction *is a lesson.*',
      description:
        'What the AI isn’t sure about lands in an inbox. I see the poster next to what it understood, and I approve, correct or discard it in a few taps. The correction is saved with that recurring event. The next time it reads one of its posters, it takes it into account.',
    },
    alt: 'Review inbox, simplified: a poster next to the data the AI read. The venue is missing and highlighted, with buttons to approve or discard.',
    label: 'Review inbox',
  },
  trust: {
    header: {
      eyebrow: '05 · Decision four',
      headline: 'Trust *has an off switch.*',
      description: 'I can’t check every event, so the system has to show me when to worry. These are the four signals I rely on.',
    },
    list: [
      { label: 'It explains itself', value: 'Each decision quotes the words behind it' },
      { label: 'It stops itself', value: 'If accuracy drops, auto-publishing turns off and tells me' },
      { label: 'It notices silence', value: 'Two expected dates without a poster, and it flags the event' },
      { label: 'It shows its bill', value: 'Every AI and scan call is logged with its cost' },
    ],
  },
  organisers: {
    header: {
      eyebrow: '06 · Working with others',
      headline: 'Behind every poster *there is a person.*',
      description:
        'I design and build this alone, with coding agents. But organisers write what the AI reads. I met 10 to 12 of them in Madrid and Barcelona to learn what makes their work hard. I went from a logo in their DMs to a person they trust.',
    },
    list: [
      { label: 'Promotion comes last', after: 'It takes time, and it arrives after all the work of organising the night.' },
      { label: 'Promoters don’t deliver', after: 'They ask for a lot and share little. Organisers have to chase them.' },
      { label: 'Fierce competition', after: 'In big cities they always have to find new ways to bring people in.' },
    ],
  },
  outcome: {
    header: {
      eyebrow: '07 · What changed',
      headline: 'The agenda *fills itself.*',
      description:
        'At the start, 57% of events went in without me. Then 65%. Now 70%, and it keeps growing. Dancers get one place to look, in more than 20 cities. Figures from December 2026.',
    },
    metrics: [
      { label: 'No human touch, at the start', value: '57%' },
      { label: 'No human touch, today', value: '70%' },
      { label: 'Unique visitors a month', value: '3,500+' },
      { label: 'Visits from mobile', value: '90%' },
    ],
  },
};

export interface SamplePostData {
  name: string;
  alt: string;
  title?: string;
  lines: string[];
  steps: { question: string; answer: string }[];
  result: 'published' | 'inbox' | 'discarded';
  outcome: string;
  why: string;
}

/** Sample posts for "Run the pipeline". Invented events; the steps and outcomes are those of the real pipeline. */
export const samplePosts: SamplePostData[] = [
  {
    name: 'Clear poster',
    alt: 'Sample poster: Bachata Social, Saturday 22:00, Sala Norte, 10 euros.',
    title: 'Bachata Social',
    lines: ['Sat 22:00', 'Sala Norte', '10 €'],
    steps: [
      { question: 'Is it a poster?', answer: 'Yes' },
      { question: 'What is it?', answer: 'A social' },
      { question: 'Is everything clear?', answer: 'Yes' },
    ],
    result: 'published',
    outcome: 'Published. Nobody touched it.',
    why: 'Seven out of ten events go in like this one.',
  },
  {
    name: 'No venue',
    alt: 'Sample poster: Salsa Night, Friday 23:00, venue to be announced.',
    title: 'Salsa Night',
    lines: ['Fri 23:00', 'Venue soon'],
    steps: [
      { question: 'Is it a poster?', answer: 'Yes' },
      { question: 'What is it?', answer: 'A social' },
      { question: 'Is everything clear?', answer: 'No. The venue is missing' },
    ],
    result: 'inbox',
    outcome: 'Sent to my inbox.',
    why: 'I complete it in a few taps, and the event goes live.',
  },
  {
    name: 'Dance class',
    alt: 'Sample poster: Kizomba Basics, Tuesdays 19:30, level one.',
    title: 'Kizomba Basics',
    lines: ['Tuesdays 19:30', 'Level 1'],
    steps: [
      { question: 'Is it a poster?', answer: 'Yes' },
      { question: 'What is it?', answer: 'A class' },
    ],
    result: 'discarded',
    outcome: 'Discarded. It’s not a social.',
    why: 'The model has to quote the words that made it decide, so I can check why.',
  },
  {
    name: 'Party photo',
    alt: 'Sample photo of three people at a party, without text.',
    lines: [],
    steps: [{ question: 'Is it a poster?', answer: 'No' }],
    result: 'discarded',
    outcome: 'Discarded at the first step.',
    why: 'Three out of four posts stop here. I never pay for a full reading of them.',
  },
];
