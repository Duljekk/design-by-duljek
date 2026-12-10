// @ts-check

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://design-by-duljek.site',

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [react(), sitemap({ filter: (page) => !/\/v2(-alt(-2)?)?\/$/.test(page) })],

	adapter: vercel(),

	server: {
		host: true,
	},
});
