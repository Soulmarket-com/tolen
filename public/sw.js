// Service worker de Tolén: la web se puede instalar y abre sin conexión.
// Al publicar cambios grandes, subir VERSION para limpiar la caché antigua.
const VERSION = 'v1';
const CACHE = `tolen-${VERSION}`;
const BASE = new URL('./', self.location).pathname; // "/" con dominio propio
const PAGINAS = ['', 'psicomotricidad/', 'jugar-y-crear/', 'sabados/', 'cumpleanos/'].map((p) => BASE + p);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGINAS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('tolen-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // Solo lo nuestro; WhatsApp, Instagram y mapas van directos a la red.
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  if (req.mode === 'navigate') {
    // Páginas: primero la red (contenido al día) y, sin conexión, la copia guardada.
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copia = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copia));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match(BASE))),
    );
    return;
  }

  // CSS, fuentes, iconos y fotos: se sirve lo guardado al instante y se actualiza por detrás,
  // así una foto sustituida con el mismo nombre aparece en la siguiente visita.
  const red = fetch(req).then((res) => {
    if (res.ok) {
      const copia = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copia));
    }
    return res;
  });
  e.waitUntil(red.catch(() => {}));
  e.respondWith(caches.match(req).then((r) => r || red));
});
