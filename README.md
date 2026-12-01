# Web Tolén — Gijón

Sitio estático (Astro) publicado en GitHub Pages.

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

## Puesta en marcha (una vez)

1. GitHub → repo → Settings → Pages → Source: **GitHub Actions**.
3. Dominio propio: en `astro.config.mjs` poner `site` con el dominio y quitar `base`; añadir `public/CNAME`.
