/**
 * Social Radar case study (/case-studies/social-radar). One subject: user research that changed the product, and what was measured after.
 * Subject set by Matías (2026-12-30: "hablar del user research"), instead of the AI pipeline, which stays as one paragraph.
 * In his tracker, 37 of the 87 Dream and OK offers with text ask for user research and 40 mention measuring. No other case covers it.
 * Sources: his notes "Social Radar: historias" (B, C, D, E), his doc "mpitters.com — contenido" and his CV figures (Dec 2026).
 * Session time was measured before and after, no A/B test (Matías, 2026-12-30). PENDIENTE (Matías): the dates compared, the exact question of the survey, the arrow's real place in the row.
 * Reading format: the headlines alone tell the story, in order.
 */
export const socialRadar = {
  meta: {
    title: 'Social Radar: 100 dancers and a new listing · Matías Pitters',
    description:
      'How Matías Pitters surveyed 100 dancers, rebuilt the Social Radar listing around their answers and saw session time double. A case study on user research and measuring.',
  },
  intro: {
    headline: 'I asked 100 dancers.\n*Session time doubled*',
    subtitle: 'Social Radar lists Latin dance events across Spain. I surveyed the people who use it, built the listing around their answers and measured what changed.',
    facts: [
      { label: 'Role', value: 'Founder and product designer. End to end' },
      { label: 'Timeline', value: 'Nov 2025 – today' },
      { label: 'Research', value: '100 dancers surveyed, 10 to 12 organisers interviewed' },
    ],
  },
  listing: { label: 'Event listing', alt: 'Social Radar listing on a phone. Each event shows its music style as a shape and its distance.' },
  problem: {
    headline: 'I lived the problem. I still had to ask.',
    text: [
      'I dance. Finding where to dance was an endless search on Instagram, account by account. Only to find out the great event was yesterday.',
      'That is how Social Radar started. Before launching its second version, I wanted to hear from other dancers.',
    ],
    alt: 'A wall of Instagram posts. A few stand out.',
  },
  survey: {
    headline: 'Two things decide where people go to dance.',
    text: [
      'I ran a survey with Tally and shared it where dancers already are, on Instagram. About 100 answered. What really matters when choosing where to go?',
      'Music style. And distance from home.',
    ],
  },
  design: {
    headline: 'So I put both answers in the list.',
    text: [
      'Each event shows its music as a shape. A circle is salsa, a triangle is bachata, a square is kizomba. Next to it, how far away it is.',
      'You no longer open an event just to rule it out. I also made the filters much simpler.',
    ],
    alt: 'Two events of the listing, enlarged. The shapes show the music style and the number shows the distance.',
  },
  result: {
    headline: 'People stayed twice as long.',
    text: [
      'Session time doubled. Bounce rate fell by more than half. Page views per visitor went up.',
      'This compares before and after the new listing.',
    ],
  },
  arrow: {
    headline: 'Then I looked at what people actually did.',
    text: [
      'PostHog showed that few people opened an event from the list. My guess was that the rows didn’t look clickable.',
      'I added an arrow to each one. Events opened per person went from 1.37 to 1.66. That is 21% more.',
    ],
    alt: 'The same event twice, simplified. The second one has an arrow.',
  },
  organisers: {
    headline: 'I also went to meet the organisers.',
    text: [
      'I talked to 10 to 12 of them in Madrid and Barcelona. Promotion takes time, and it comes after all the work of setting up the night. Promoters ask for a lot and share little.',
      'Now I am a person they trust, not a logo in their DMs.',
    ],
  },
  today: {
    headline: 'Today it gets 3,500+ visitors a month.',
    text: [
      '90% of the visits come from a phone.',
      'An AI pipeline I designed reads the posters on Instagram. It adds 70% of the events with no human touch. When it isn’t sure, it asks me.',
    ],
  },
};
