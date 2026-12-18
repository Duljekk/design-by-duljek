// @ts-check

import { satteri } from '@astrojs/markdown-satteri';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { prosePlugin } from './src/lib/prose-plugin';

// https://astro.build/config
export default defineConfig({
	site: 'https://design-by-duljek.site',

	/* Markdown images get a srcset so the page loads a size that fits the
	 * column, while the largest entry stays available for the lightbox. Styling
	 * comes from .prose in global.css, so Astro's own responsive styles are off. */
	image: {
		layout: 'constrained',
		responsiveStyles: false,
	},

	markdown: {
		processor: satteri({ hastPlugins: [prosePlugin] }),
	},

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [react(), sitemap({ filter: (page) => !/\/v2(-alt(-2)?)?\/$/.test(page) })],

	adapter: vercel(),

	server: {
		host: true,
	},
});
