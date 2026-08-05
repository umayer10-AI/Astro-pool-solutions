import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.aquapoolsolutions.com.sg',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
