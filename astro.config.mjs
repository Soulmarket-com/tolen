// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages (proyecto): https://soulmarket-com.github.io/tolen/
// Con dominio propio: poner site = 'https://dominio' y quitar base.
export default defineConfig({
  site: 'https://soulmarket-com.github.io',
  base: '/tolen',
  vite: {
    plugins: [tailwindcss()],
  },
});
