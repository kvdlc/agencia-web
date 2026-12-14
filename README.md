# Blis Agencia Creativa — rediseño «tech premium»

Sitio de **Blis Agencia Creativa** sobre **TanStack Start + React 19 + Tailwind v4 + Swiper 14**.
Conserva la estructura y los textos del WordPress original, con un lenguaje visual nuevo:
modo oscuro de impacto, glassmorphism, rejilla técnica, tipografía display grande y
microinteracciones (tilt 3D, botones magnéticos, lightbox, contadores y reveals).

## Documentos

- [`ESTRUCTURA-ORIGINAL.md`](./ESTRUCTURA-ORIGINAL.md): inventario del original (secciones,
  textos, botones, imágenes y carruseles).
- [`COMPARACION.md`](./COMPARACION.md): comparación sección por sección con el WordPress.
- `referencia/`: capturas del original a 1440 px.
- `capturas/`: capturas de esta versión en `1440/`, `1024/`, `390/` e `interacciones/`.

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # vite build + tsc --noEmit (genera assets con .gz/.br)
npm test           # vitest: secciones, textos, 6 carruseles, 189 imágenes, shortcodes, overflow
npm run lint
```

QA visual (usa el Chromium compartido vía CDP, sin instalar Playwright):

```bash
node scripts/qa.mjs http://10.0.1.25:3000/ capturas/1440 1440 1000
node scripts/interacciones.mjs http://10.0.1.25:3000/ capturas/interacciones
```

## Sistema visual

| Token | Valor |
|-------|-------|
| Fondo oscuro | `#0A0A12` (con glows morado `#5D4FE0` y menta `#00B388`) |
| Fondo claro | `#F4F5FA` / `#FFFFFF` |
| Menta | `#00B388` · claro `#5CF2C6` |
| Morado | `#5D4FE0` · claro `#9B8CFF` |
| Tinta / pizarra | `#0A0A12` / `#4E4E63` |

- **Tipografía**: Manrope variable (200–800) para display y texto; monoespaciada del sistema
  para etiquetas `01 — SERVICIOS`, numerales y datos. Escala display
  `clamp(2.75rem, 5.4vw + 1rem, 6rem)` con tracking cerrado (–0.045em).
- **Composición**: contenedor 1320 px, rejilla de 12 columnas visible en secciones técnicas,
  separadores de 1 px, textura de ruido al 2,8 %, mallas de gradiente animadas y partículas
  en canvas (34 nodos, pausa con `visibilitychange`).
- **Superficies**: tarjetas `glass` con `backdrop-filter`, borde degradado, glow al hover,
  sombras multicapa y *spotlight* que sigue al cursor.
- **Tema alternado**: oscuro en hero, servicios, marcas, pasos, precios, CTA, herramientas y
  pie; claro en nivel, ventas, aportar, nosotros, portafolio, testimonios y blog.

### Microinteracciones

- Header fijo con blur que se compacta al hacer scroll + barra de progreso de lectura.
- Botones magnéticos (siguen el cursor) con brillo tipo *shine*.
- Tarjetas con tilt 3D suave y spotlight; reveals escalonados con IntersectionObserver.
- Contadores animados (10+ años, 85 piezas, 4 países) que respetan `prefers-reduced-motion`.
- Marquee de logos continuo y marquee tipográfico en el pie, pausables al hover.
- Galería con lightbox: fondo con blur, navegación con flechas/Esc, foco atrapado y
  transición shared-element desde la miniatura (Web Animations API).
- Carruseles Swiper con paginación de progreso, autoplay pausable (hover y botón) y teclado.
- Cursor personalizado discreto solo en puntero fino (no oculta el cursor nativo).

## Estructura

```
src/
  data/contenido.ts         # textos, imágenes y precios literales del original
  data/blog.ts              # posts reales del blog
  components/agencia/
    AgenciaHome.tsx         # orden de las 14 secciones + cursor
    Header.tsx              # header fijo, progreso y menú a pantalla completa
    secciones-1..4.tsx      # las 14 secciones
    carruseles.tsx          # Swiper bajo demanda (galerías, blog coverflow, logos)
    lightbox.tsx            # lightbox con portal, teclado y shared-element
    comunes.tsx             # etiquetas, botones magnéticos, pills, reveals
    tech.tsx                # cursor, partículas, contadores, tilt y marquee
    Footer.tsx              # pie, marquee, formulario con floating labels
  server/lead.ts            # server function → CRM de Blis Corp
server/plugins/compresion.ts # Brotli/gzip para el HTML SSR
public/img/agencia/         # 171 archivos (189 <img> renderizadas)
public/fonts/               # Manrope (uso actual) + Inter/Montserrat de respaldo
```

## Rendimiento y accesibilidad

- `compressPublicAssets` (Brotli + gzip) para JS/CSS y plugin de compresión para el HTML:
  el documento pasa de ~140 KB a ~17 KB y el CSS de ~96 KB a ~17 KB.
- Swiper se importa en cliente **después** de la hidratación; el bundle inicial no lo incluye.
- Imágenes WebP locales, `loading="lazy"` salvo el hero (preload + `fetchPriority="high"`),
  `width`/`height` en las 189 imágenes (sin CLS) y hero reoptimizado a 600 px / 70 KB.
- **LCP medido**: ~2,4 s con red 4G simulada (200 KB/s, RTT 150 ms) y CPU 4× (5 mediciones:
  2,38–2,48 s) sobre el build de producción. FCP ~2,4 s.
- `prefers-reduced-motion` desactiva partículas, tilt, marquees, autoplay y reveals.
- Foco visible, contraste AA en textos y etiquetas, `aria-*` en menú, tabs, lightbox y formulario.

## Formulario de contacto

Envía nombre, correo, celular, asunto y mensaje al CRM central de Blis Corp:

- `POST https://blis-corp.com/api/leads`
- `proyecto: "agencia"`
- Variables opcionales: `LEADS_API_URL`, `LEADS_INTERNAL_TOKEN`.

El envío se hace desde el servidor (server function) para evitar CORS. El formulario valida
en línea (nombre, correo, celular), mantiene los datos si falla y muestra un estado de éxito
animado. Los textos de las etiquetas se conservan tal cual (`Tu nombre:`, `Correo electrónico:`…).

## Verificación

- `npm run build`: OK (vite + tsc).
- `npm test`: 25 pruebas OK (estructura de 14 secciones, textos literales, 6 Swiper, 85 piezas de
  portafolio, 189 imágenes existentes con dimensiones, cero shortcodes, guardas de overflow).
- Capturas 1440/1024/390 de cada sección + full page en `capturas/`.
- `document.documentElement.scrollWidth === innerWidth` en los tres anchos; 0 imágenes rotas;
  0 errores de consola en la carga final.

## Despliegue (Coolify)

Vive en **https://agencia2.blis-corp.com** para comparar con el original antes de mover el
dominio principal (`agencia.blis-corp.com`, que sigue en el WordPress).

| Dato | Valor |
|------|-------|
| App | `agencia-web` |
| uuid | `brnfiktqqa1d9evyjqtgsy3d` |
| Proyecto / entorno | `Proyectos` / `production` |
| Build | `build_pack=dockerfile`, `dockerfile_location=/Dockerfile`, `ports_exposes=3000` |
| Repo | `kvdlc/agencia-web` rama `main` |
| Healthcheck | desactivado |
| Variables | `VITE_PROYECTO=agencia` (buildtime+runtime), `LEADS_INTERNAL_TOKEN` (runtime) |

El `Dockerfile` ejecuta `npm run build` (con precompresión .gz/.br) y sirve
`.output/server/index.mjs`. `public/robots.txt` y `public/sitemap.xml` apuntan a
`agencia2.blis-corp.com`; al mover el dominio hay que actualizarlos junto con el `canonical`
de `src/data/contenido.ts` y el dominio en Coolify.

## Notas de fidelidad

El sitio original **no ejecuta Divi Supreme**: los shortcodes `[dsm_image_carousel]`,
`[dsm_glitch_text]`, `[dsm_typing_effect]`, `[dsm_text_notation]` y `[dsm_blog_carousel]`
aparecen como texto crudo. Esta versión reconstruye esos módulos a partir de los atributos
del builder y **omite** los fragmentos filtrados. Detalle en `COMPARACION.md`.
