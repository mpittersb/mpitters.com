/**
 * Social Radar case study (/case-studies/social-radar). One subject: how user research decided what the event card shows, and what people did after.
 * Subject set by Matías (2026-12-30: "hablar del user research"), instead of the AI pipeline, which stays as one paragraph.
 * In his tracker, 37 of the 87 Dream and OK offers with text ask for user research and 40 mention measuring. No other case covers it.
 * Sources: his notes "Social Radar: historias" (B, C, D, E), his doc "mpitters.com — contenido" and his CV figures (Dec 2026).
 * Survey: 82 answers, Tally, 22-26 Sep 2026. 55 of 82 ranked music style or distance first. The redesign was already under way (Matías, 2027-01-01).
 * Usage: PostHog, 15 Oct (public opening) to 31 Dec 2026. Every full page load counts as a new visitor, so the copy says "visit", not "person".
 * Arrow: 3-16 Nov against 18 Nov-1 Dec 2026. Version 1 has no session time, so nothing compares the two versions.
 * PENDIENTE: the arrow's real place in the row.
 * Version 1 (cards with too much information, very deep filters) and why it was dropped: told by Matías, 2026-12-30. PENDIENTE: a screenshot of version 1.
 * Reading format: the headlines alone tell the story, in order.
 */
import { figmaLinks } from './figma-links';

export const socialRadar = {
  meta: {
    title: 'Social Radar: what goes on the card · Matías Pitters',
    description:
      'How Matías Pitters simplified the Social Radar listing and asked 80 dancers what each event card should show. A case study on user research.',
  },
  intro: {
    headline: 'One card, little space.\n*I asked 80 dancers what to keep*',
    subtitle: 'Social Radar lists Latin dance events across Spain. My first listing showed too much. I simplified it, and asked the people who use it what the card had to say first.',
    figma: figmaLinks.socialRadar,
    facts: [
      { label: 'Role', value: 'Founder and product designer. End to end' },
      { label: 'Timeline', value: 'Nov 2025 – today' },
      { label: 'Research', value: '80+ dancers surveyed, 10 to 12 organisers interviewed' },
    ],
  },
  listing: { label: 'Event listing, October 2026', alt: 'Social Radar listing on a phone. Each event shows its music style as a shape and its distance.' },
  problem: {
    headline: 'I built it because I needed it.',
    text: [
      'I dance. Finding where to dance was an endless search on Instagram, account by account. Only to find out the great event was yesterday.',
      'So I started a list of accounts in a note. The note became an Instagram account, and then a web app where dancers could search for themselves.',
    ],
    alt: 'A wall of Instagram posts. A few stand out.',
  },
  first: {
    headline: 'My first version showed everything.',
    text: [
      'I wanted dancers to have all the information. So I put a lot of it on every card of the list, and built very deep filters on top.',
      'All it did was overload the list and make it hard to move around.',
      'It had to be much simpler. I was already redesigning the list, and one question was still open: what deserves a place on the card? So I asked other dancers.',
    ],
  },
  survey: {
    headline: 'Two things decide where people go to dance.',
    text: [
      'I made a short survey in Tally and shared it on Instagram, because that is where dancers already look. It asked them to rank five things: music style, distance from home, price, people they know and whether there is a workshop.',
      '82 answered. Two in three put music style or distance first. Only 6 put price first.',
      'That told me what the card had to say first.',
    ],
  },
  design: {
    headline: 'So the card says those two first.',
    text: [
      'I dropped the idea of having everything in the list. Each event shows its music as a shape. A circle is salsa, a triangle is bachata, a square is kizomba. Next to it, the first release showed how far away it was.',
      'The deep filters became a few simple ones.',
      'Each event also has an avatar, like on Instagram, that links it to its account. Nine out of ten visits come from a phone, so it all had to work on a small screen first.',
    ],
    alt: 'Two events of the listing, enlarged. The shapes show the music style and the number shows the distance.',
  },
  distance: {
    headline: 'Then I took the distance out.',
    text: [
      'Dancers ranked it second, and I still removed it from the list in November. A number on every row made the list denser, and it isn’t an intuitive way to tell what is close. An easy list to scan was worth more.',
      'Distance still matters. It just belongs on a map, where you see it at a glance. The map is next on the roadmap.',
    ],
  },
  result: {
    headline: 'Six in ten visits reach an event.',
    text: [
      'That is the new version, from October to December 2026. An average visit lasts 2 min 12 s and covers 3.6 pages. The first version didn’t record session time, so there is no before to compare.',
    ],
  },
  arrow: {
    headline: 'Then I looked at what people actually did.',
    text: [
      'A survey tells you what people say. PostHog showed me what they do. Almost four in ten visits ended without opening an event.',
      'My guess was that the rows didn’t look clickable. I tried the smallest change I could think of, an arrow on each one.',
      'Events opened per visit went from 1.54 to 1.57. Too little to credit the arrow.',
    ],
    alt: 'The same event twice, simplified. The second one has an arrow.',
  },
  organisers: {
    headline: 'I also went to meet the organisers.',
    text: [
      'Dancers are half of the story. I talked to 10 to 12 organisers in Madrid and Barcelona, in person, to learn what makes their work hard.',
      'Now I am a person they trust, not a logo in their DMs. And I keep talking to them.',
    ],
    list: [
      { title: 'Promotion comes last', text: 'It takes time, and it arrives after all the work of setting up the night.' },
      { title: 'Promoters don’t deliver', text: 'They ask for a lot and share little. Organisers have to chase them.' },
      { title: 'Fierce competition', text: 'In big cities they always need new ways to bring people in.' },
      { title: 'Tight margins', text: 'Dancers don’t spend at the bar, so the ticket has to pay for the night. And everyone wants it cheap.' },
    ],
  },
  today: {
    headline: 'Today it gets 3,500+ visitors a month.',
    text: [
      'It covers more than 20 cities. In October 2026 I rebuilt it in code, with coding agents, and my own admin replaced the no-code tools behind it.',
      'An AI pipeline I designed reads the posters on Instagram. It adds 70% of the events with no human touch. When it isn’t sure, it asks me.',
    ],
  },
};
