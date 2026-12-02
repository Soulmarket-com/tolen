// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Ahora: GitHub Pages en https://soulmarket-com.github.io/tolen/
// Al pasar a tolen.es (ver README → "Pendiente: dominio tolen.es"):
//   site: 'https://tolen.es'  y borrar la línea base.
export default defineConfig({
  site: 'https://soulmarket-com.github.io',
  base: '/tolen',
  // CSS dentro del HTML: quita la petición que bloquea el renderizado (mejor LCP en móvil)
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
