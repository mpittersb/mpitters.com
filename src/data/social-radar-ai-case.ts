/**
 * Social Radar case study (/case-studies/social-radar-ai). One subject: the AI pipeline and when it asks a person.
 * Separate from the user research case (/case-studies/social-radar). PENDIENTE (Matías): whether it gets published.
 * Subject chosen by Matías's request (2026-12-30: one point, the one that best answers the job offers). In his tracker, 87 Dream and OK offers
 * have text: 51 mention automation or workflows and 35 AI in the product.
 * Sources: Matías's docs "Case study Social Radar" (2026-12-11, flow checked against the product's repo) and "mpitters.com — contenido",
 * his "Grid focus" artboards and his CV figures (Dec 2026).
 * PENDIENTE (Matías): time saved per week, a real screenshot of the inbox to compare the drawing with.
 * Reading format: the headlines alone tell the story, in order. Only the H1 uses *asterisks* for the italic accent.
 */
import { figmaLinks } from './figma-links';

export const socialRadarAi = {
  meta: {
    title: 'Social Radar: when the AI asks · Matías Pitters',
    description:
      'How Matías Pitters designed the AI pipeline behind Social Radar: what it decides alone, when it asks a person and how it learns from the answer.',
  },
  intro: {
    headline: 'The AI decides.\n*Or it asks me*',
    subtitle: 'Social Radar lists Latin dance events across Spain. An AI finds them on Instagram, and 70% go in with no human touch. I designed what it can do alone and when it needs a person.',
    figma: figmaLinks.socialRadarAi,
    facts: [
      { label: 'Role', value: 'Founder and product designer. End to end' },
      { label: 'Timeline', value: 'Nov 2025 – today' },
      { label: 'Built with', value: 'Claude Code, Claude Haiku, Apify and Convex' },
    ],
  },
  posts: { alt: 'A wall of Instagram posts. A few stand out.' },
  problem: {
    headline: 'Someone had to read hundreds of accounts every day.',
    text: [
      'Latin dance events don’t live in a database. They live in posters and stories, across more than 300 Instagram accounts. I dance, and I kept finding the perfect event the day after.',
      'One agenda solves it. But only if someone reads all those accounts, and only if what it says is right.',
    ],
  },
  questions: {
    headline: 'I split one big question into three small ones.',
    text: [
      'I didn’t ask the AI to “find events”. Each step has one clear answer.',
      'The cheap question goes first. Three out of four posts stop there and never pay for a full reading.',
      'I chose Claude Haiku for both readings. It gives the quality I need at the lowest cost.',
    ],
    list: [
      { title: 'Is it a poster?', text: 'It looks at the image and the caption.' },
      { title: 'What is it?', text: 'A social, a class or a memory of last night.' },
      { title: 'Is everything clear?', text: 'Date, time, venue and which event it belongs to.' },
    ],
  },
  timing: {
    headline: 'It only looks when a poster is likely.',
    text: [
      'Reading 300 accounts all day is expensive, and most of the time there is nothing new.',
      'So the system learns each account. When it posts, in which format and how long before the event. Every morning it plans who to check.',
      'If an event is close and there is still no poster, it looks wider. That is how it catches the last-minute ones.',
    ],
  },
  day: {
    headline: 'This is what it does every day.',
    text: [
      'The day has an order. Plan first, then posts, then stories, because stories are where last-minute events show up.',
    ],
    list: [
      { title: '04:45', text: 'It plans. For each recurring event, the next expected date and who usually posts the poster.' },
      { title: '05:00 and 14:00', text: 'It checks posts, only from accounts with a poster expected.' },
      { title: '15:00', text: 'It checks stories, and looks for the events that should be on today and have no poster yet.' },
      { title: '16:00', text: 'It sends me a summary by email.' },
    ],
  },
  ask: {
    headline: 'When in doubt, it asks me.',
    text: [
      'A wrong event sends people to a closed door. That is the mistake I designed against.',
      'So the pipeline has three exits, not two. It publishes, it discards or it asks.',
      'Try it yourself. The posts are samples, the steps are real.',
    ],
  },
  inbox: {
    headline: 'Every correction teaches it something.',
    text: [
      'What the AI isn’t sure about lands in an inbox. I see the poster next to what it understood, with the doubt marked. I approve, correct or discard it in a few taps.',
      'The correction is saved with that recurring event. The next time it reads one of its posters, it takes it into account.',
    ],
    alt: 'Review inbox, simplified: a poster next to the data the AI read. The venue is missing and highlighted, with buttons to approve or discard.',
    label: 'Review inbox',
  },
  trust: {
    headline: 'It tells me when to worry.',
    text: ['I can’t check every event, so the system has to show me when something is off. I rely on four signals.'],
    list: [
      { title: 'It explains itself', text: 'Each decision quotes the words behind it.' },
      { title: 'It stops itself', text: 'If accuracy drops, auto-publishing turns off and tells me.' },
      { title: 'It notices silence', text: 'Two expected dates without a poster, and it flags the event.' },
      { title: 'It shows its bill', text: 'Every AI and scan call is logged with its cost.' },
    ],
  },
  build: {
    headline: 'I design it, and coding agents build it.',
    text: [
      'I am a designer, not a developer. Every feature starts with a written spec. Then agents write the code, and I check the result in the product.',
      'It runs as a real web app, with its own admin and its own design system. Agents make it faster to build. Deciding what to build is still my job.',
    ],
  },
  outcome: {
    headline: 'Now the agenda fills itself.',
    text: [
      'At the start, 57% of events went in without me. Then 65%. Now 70%, and it keeps growing. The rest still goes through me.',
      'Dancers get one place to look, in more than 20 cities. 3,500+ people visit it every month. Figures from December 2026.',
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
