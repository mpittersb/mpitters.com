import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies (tech-brief §8). Teasers on the home and case-study pages read from here,
 * so adding Social Radar / Appical is filling data, not touching components.
 *
 * Headlines use *asterisks* around the italic accent fragment (brief §11.1.2).
 */
const tool = z.object({ name: z.string(), logo: z.string(), bg: z.string() });

const work = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/work' }),
  schema: z.object({
    order: z.number(),
    /** Work name (upcoming cards show it in the meta row). */
    name: z.string().optional(),
    /** `hidden`: kept as data, not shown on the home. */
    status: z.enum(['published', 'upcoming', 'hidden']),
    /** PENDIENTE (brief §3): final slugs. */
    href: z.string().optional(),
    releaseLabel: z.string().optional(),
    headline: z.string(),
    summary: z.string(),
    tools: z.array(tool),
    moreTools: z.number().optional(),
    artLabel: z.string().optional(),
    /** Card on the home: `large` with art, `compact` text only. */
    size: z.enum(['large', 'compact']).default('large'),
    /** Illustration of the published card (WorkCardFeatured). */
    art: z.enum(['builder', 'collaboration', 'levels', 'tokens', 'listing', 'inbox']).default('builder'),
  }),
});

export const collections = { work };
