// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import roundU from './scripts/postcss-round-u.mjs';

// https://astro.build/config
export default defineConfig({
  // PENDIENTE: dominio definitivo (tech-brief §11).
  site: 'https://mpitters.com',
  // Static by default; only routes with `export const prerender = false` run on Vercel (the contact form).
  output: 'static',
  // /work/centiment was the case study's first URL and is in job applications already sent: it must keep opening the case.
  // The Centiment marketing site (selected work) is /work/centiment-website.
  // /work was the index of the web work until the web design landing replaced it (2026-12-31).
  redirects: {
    '/work': '/web-design',
    '/work/centiment': '/case-studies/centiment',
    '/work/centiment-web': '/work/centiment-website',
  },
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
    // Non-token sizes rounded to whole px from Tablet up (D11).
    css: { postcss: { plugins: [roundU()] } },
  },
});
