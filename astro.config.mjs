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
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
    // Non-token sizes rounded to whole px from Tablet up (D11).
    css: { postcss: { plugins: [roundU()] } },
  },
});
