import {defineConfig} from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'server',
  // The Cloudflare adapter is only used to build the deployable Worker output.
  // `astro dev` runs on plain Vite (no minixoygen/wrangler proxy) for a fast,
  // simple local experience.
  adapter: cloudflare(),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
