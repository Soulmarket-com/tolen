// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Ahora: GitHub Pages en https://soulmarket-com.github.io/tolen/
// Al pasar a tolen.es (ver README → "Pendiente: dominio tolen.es"):
//   site: 'https://tolen.es'  y borrar la línea base.
export default defineConfig({
  site: 'https://soulmarket-com.github.io',
  base: '/tolen',
  vite: {
    plugins: [tailwindcss()],
  },
});
