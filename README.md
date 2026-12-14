# Blis Agencia Creativa — réplica del WordPress

Réplica fiel de `https://agencia.blis-corp.com/` (WordPress + Divi 4.27.4 + Divi Supreme + Swiper)
construida con **TanStack Start + React 19 + Tailwind v4 + Swiper 14**.

## Documentos

- [`ESTRUCTURA-ORIGINAL.md`](./ESTRUCTURA-ORIGINAL.md): inventario exacto del original
  (secciones en orden, textos literales, botones y destinos, imágenes de `wp-content/uploads`,
  carruseles con número de ítems y efectos).
- [`COMPARACION.md`](./COMPARACION.md): comparación sección por sección, faltantes y decisiones.
- `referencia/`: capturas del original a 1440 px.
- `capturas/`: capturas de esta réplica (1440, 1024 y 390 px).

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # vite build + tsc --noEmit
npm test           # vitest (secciones, carruseles, textos, cero shortcodes)
```

## Estructura

```
src/
  data/contenido.ts     # textos, imágenes y precios literales del original
  data/blog.ts          # posts reales del blog (título, enlace, categorías)
  components/agencia/
    AgenciaHome.tsx     # orden de las 14 secciones
    Header.tsx          # barra fija + menú lateral deslizante
    Footer.tsx          # blog del pie, «Conversemos», formulario y bloque morado
    secciones-1..4.tsx  # hero, servicios, nivel, ventas, logos, aportar, nosotros,
                        # pasos, portafolio, testimonios, precios, CTA, herramientas, blog
    carruseles.tsx      # Swiper: galerías 3D, blog coverflow y logos
    efectos.tsx         # glitch, typing y notación dibujada
    comunes.tsx         # botones, ondas, formas, aparición al scroll
  server/lead.ts        # server function → POST https://blis-corp.com/api/leads
public/img/agencia/     # 149 imágenes WebP del original (≤ 104 KB c/u)
```

## Diseño

Paleta tomada del CSS real del original:

| Token | Hex |
|-------|-----|
| Morado | `#5956E9` |
| Morado oscuro (degradado) | `#5A1AAF` |
| Verde | `#209F89` |
| Menta | `#A9F1FC` |
| Amarillo | `#FBE771` |
| Naranja | `#F38704` |
| Fondo cielo | `#EDF8FF` |
| Gris de texto | `#6B6B6B` |
| Carbón | `#2B2B2B` |

Tipografía: **Montserrat** (100–900) servida localmente desde `public/fonts`.

## Formulario de contacto

Envía nombre, correo, celular, asunto y mensaje al CRM central de Blis Corp:

- `POST https://blis-corp.com/api/leads`
- `proyecto: "agencia"`
- Variables opcionales: `LEADS_API_URL`, `LEADS_INTERNAL_TOKEN`.

El envío se hace desde el servidor (server function) para evitar CORS; si falla, el formulario
muestra el error sin perder los datos.

## Despliegue (Coolify)

Vive en **https://agencia2.blis-corp.com** para comparar con el original antes de mover el dominio
principal (`agencia.blis-corp.com`, que sigue en el WordPress).

| Dato | Valor |
|------|-------|
| App | `agencia-web` |
| uuid | `brnfiktqqa1d9evyjqtgsy3d` |
| Proyecto / entorno | `Proyectos` / `production` |
| Build | `build_pack=dockerfile`, `dockerfile_location=/Dockerfile`, `ports_exposes=3000` |
| Repo | `kvdlc/agencia-web` rama `main` |
| Healthcheck | desactivado |
| Variables | `VITE_PROYECTO=agencia` (buildtime+runtime), `LEADS_INTERNAL_TOKEN` (runtime) |

`public/robots.txt` y `public/sitemap.xml` apuntan a `agencia2.blis-corp.com`. Al mover el dominio
principal hay que cambiarlos a `https://agencia.blis-corp.com` (el `canonical` de `src/data/contenido.ts`
ya apunta ahí), además de actualizar el dominio de la app en Coolify.

La app vieja (`busy-bison-ozznykmqvcl8r7htmxyiakdx`, uuid `ozznykmqvcl8r7htmxyiakdx`) quedó detenida
y sin dominio, sin borrar, para poder volver atrás.

## Notas de fidelidad

El sitio original **no ejecuta Divi Supreme**: los shortcodes `[dsm_image_carousel]`,
`[dsm_glitch_text]`, `[dsm_typing_effect]`, `[dsm_text_notation]` y `[dsm_blog_carousel]` aparecen
como texto crudo. Esta réplica reconstruye esos módulos (carruseles, glitch, typing y notación) a
partir de los atributos del builder y **omite** los fragmentos filtrados. Detalle completo en
`COMPARACION.md`.
