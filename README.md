# Web Tolén — Gijón

Sitio estático (Astro) publicado en GitHub Pages: https://soulmarket-com.github.io/tolen/ (dominio final: https://tolen.es, ver pendiente abajo).

## Estructura

```text
src/
├── pages/
└── site.config.ts    # Número de WhatsApp y helper de enlace
.github/workflows/deploy.yml  # Build + deploy en cada push a main
```

## Comandos

| Comando           | Acción                             |
| :---------------- | :--------------------------------- |
| `npm install`     | Instala dependencias               |
| `npm run dev`     | Servidor local en `localhost:4321` |
| `npm run build`   | Genera el sitio en `./dist/`       |
| `npm run preview` | Previsualiza el build              |

## Fotos

Exportar desde Figma en JPG (ancho ~1600 px) y guardar en `public/fotos/` con estos nombres.
Mientras falte una, la web muestra un bloque de color en su lugar.

- `cumple-celebracion.jpg`
- `cumple-galeria-1.jpg`
- `cumple-galeria-2.jpg`
- `cumple-galeria-3.jpg`
- `cumple-portada.jpg`
- `inicio-asi-se-vive.jpg`
- `inicio-cumpleanos.jpg`
- `inicio-jugar-y-crear.jpg`
- `inicio-portada.jpg`
- `inicio-psicomotricidad.jpg`
- `inicio-sabados.jpg`
- `jyc-materia-1.jpg`
- `jyc-materia-2.jpg`
- `jyc-materia-3.jpg`
- `jyc-pintar.jpg`
- `jyc-portada.jpg`
- `jyc-portada-detalle.jpg`
- `marlin.jpg`
- `pedro.jpg`
- `psico-grupos.jpg`
- `psico-grupos-detalle.jpg`
- `psico-portada.jpg`
- `sabados-luz-y-sombras.jpg`
- `sabados-manos-al-barro.jpg`
- `sabados-mundos-de-cajas.jpg`
- `sabados-mundos-de-estacion.jpg`
- `sabados-portada.jpg`
- `sabados-preparamos.jpg`
- `sabados-psico-en-familia.jpg`

## App instalable (PWA)

- **Android (Chrome):** menú ⋮ → *Instalar aplicación* (o el aviso que aparece solo).
- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.

Piezas: `public/manifest.webmanifest`, iconos `public/icon-*.png` y `apple-touch-icon.png`,
y `public/sw.js` (guarda las páginas para abrir sin conexión; solo se activa en producción).
Si un cambio no aparece en la app instalada, subir `VERSION` en `public/sw.js`.

## Pendiente: dominio tolen.es (al terminar la web)

Estado actual del dominio (comprobado el 01/12/2026): DNS en **Arsys** (`dns17/dns18.servidoresdns.net`),
web apuntando a `217.76.132.33` y correo en `mx.serviciodecorreo.es`.

Hacer en este orden:

1. **Arsys → Dominios → tolen.es → DNS**
   - Borrar los registros `A` de `@` y de `www` que apuntan a `217.76.132.33`.
   - Añadir:

     | Tipo  | Nombre | Valor                      |
     |-------|--------|----------------------------|
     | A     | @      | `185.199.108.153`          |
     | A     | @      | `185.199.109.153`          |
     | A     | @      | `185.199.110.153`          |
     | A     | @      | `185.199.111.153`          |
     | AAAA  | @      | `2606:50c0:8000::153`      |
     | AAAA  | @      | `2606:50c0:8001::153`      |
     | AAAA  | @      | `2606:50c0:8002::153`      |
     | AAAA  | @      | `2606:50c0:8003::153`      |
     | CNAME | www    | `soulmarket-com.github.io` |

   - **No tocar** el registro `MX` ni otros del correo.
   - Comprobar la propagación: `dig +short tolen.es` debe devolver las cuatro IP `185.199.x.153`.

2. **Recomendado:** verificar el dominio en GitHub → organización Soulmarket-com → Settings → Pages →
   *Add a domain*. Pide un registro `TXT` extra en Arsys. Impide que otra cuenta use `tolen.es` en GitHub.

3. **GitHub → repo → Settings → Pages → Custom domain:** `tolen.es` → Save.
   Cuando GitHub emita el certificado, marcar **Enforce HTTPS**.
   Con despliegue por Actions no hace falta archivo `CNAME`.

4. **Código** (solo después del paso 3, si no la web actual se queda sin estilos):
   en `astro.config.mjs` poner `site: 'https://tolen.es'` y borrar `base: '/tolen'`; commit y push.
   Canonical, Open Graph, sitemap y app se actualizan solos.

Resultado: en la barra se ve solo `tolen.es`; `www.tolen.es` y `soulmarket-com.github.io/tolen/` redirigen a `tolen.es`.

## Puesta en marcha (una vez)

1. GitHub → repo → Settings → Pages → Source: **GitHub Actions** (ya hecho).
