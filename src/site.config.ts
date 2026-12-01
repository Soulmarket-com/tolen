export const WHATSAPP_NUMBER = '34676996934';
export const INSTAGRAM_USUARIO = 'tolen.juega';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`;
export const DIRECCION = 'C/ Corín Tellado, 11, bajo izq.';
export const MAPA_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Calle de Corín Tellado 11, Viesques, Gijón');

export function whatsappLink(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

/** Ruta interna respetando el `base` de GitHub Pages. */
export function url(ruta: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + ruta;
}
