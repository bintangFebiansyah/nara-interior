import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// NARA is intentionally static for the MVP: no server adapter is required.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
