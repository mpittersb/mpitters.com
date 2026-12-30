/**
 * Social Radar case study (/case-studies/social-radar). One subject: user research that changed the product, and what was measured after.
 * Subject set by Matías (2026-12-30: "hablar del user research"), instead of the AI pipeline, which stays as one paragraph.
 * In his tracker, 37 of the 87 Dream and OK offers with text ask for user research and 40 mention measuring. No other case covers it.
 * Sources: his notes "Social Radar: historias" (B, C, D, E), his doc "mpitters.com — contenido" and his CV figures (Dec 2026).
 * Session time was measured before and after, no A/B test (Matías, 2026-12-30). PENDIENTE (Matías): the dates compared, the exact question of the survey, the arrow's real place in the row.
 * Version 1 (cards with too much information, very deep filters) and why it was dropped: told by Matías, 2026-12-30. PENDIENTE: a screenshot of version 1.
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
    subtitle: 'Social Radar lists Latin dance events across Spain. My first listing showed too much. I asked the people who use it what matters, removed the rest and measured what changed.',
    facts: [
      { label: 'Role', value: 'Founder and product designer. End to end' },
      { label: 'Timeline', value: 'Nov 2025 – today' },
      { label: 'Research', value: '100 dancers surveyed, 10 to 12 organisers interviewed' },
    ],
  },
  listing: { label: 'Event listing', alt: 'Social Radar listing on a phone. Each event shows its music style as a shape and its distance.' },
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
      'It felt generous. In practice, all it did was overload the list and make it hard to move around.',
      'It had to be much simpler. But I could not tell what to remove. I was one dancer, and everything looked useful to me. So before designing the second version, I asked.',
    ],
  },
  survey: {
    headline: 'Two things decide where people go to dance.',
    text: [
      'What really matters when choosing where to go? I asked it in a survey made with Tally. I shared it on Instagram, because that is where dancers already look. About 100 answered.',
      'Two answers stood out. Music style. And distance from home.',
      'That gave me a rule for the list. If it doesn’t help you choose, it doesn’t go on the card.',
    ],
  },
  design: {
    headline: 'So I kept those two and removed the rest.',
    text: [
      'I dropped the idea of having everything in the list. Each event shows its music as a shape. A circle is salsa, a triangle is bachata, a square is kizomba. Next to it, how far away it is. The rest waits inside the event.',
      'The deep filters became a few simple ones.',
      'Each event also has an avatar, like on Instagram, that links it to its account. Nine out of ten visits come from a phone, so it all had to work on a small screen first.',
    ],
    alt: 'Two events of the listing, enlarged. The shapes show the music style and the number shows the distance.',
  },
  result: {
    headline: 'People stayed twice as long.',
    text: [
      'Session time doubled. Bounce rate fell by more than half. Page views per visitor went up.',
      'I compared before and after the new listing. It was not an A/B test, and several things changed at once. I can say the redesign worked. I can’t say how much each part did.',
    ],
  },
  arrow: {
    headline: 'Then I looked at what people actually did.',
    text: [
      'A survey tells you what people say. PostHog showed me what they do. Few people opened an event from the list.',
      'My guess was that the rows didn’t look clickable. I tried the smallest change I could think of, an arrow on each one.',
      'Events opened per person went from 1.37 to 1.66. That is 21% more.',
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
