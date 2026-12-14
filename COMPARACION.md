# COMPARACIÓN — original vs. réplica

Origen: `https://agencia.blis-corp.com/` (WordPress 6 + Divi 4.27.4, hijo `kali-divi-child-theme`,
Divi Supreme y Swiper). Réplica: TanStack Start + React 19 + Tailwind v4 + Swiper 14 en
`/workspace/agencia-web`.

## Método

1. **Inventario**: DOM en vivo por CDP a 1440 px + builder completo por
   `/wp-json/wp/v2/pages/94017` (14 secciones, 88 columnas, 458 nodos).
2. **Capturas del original**: `referencia/` (sección por sección, viewport 1440).
3. **Capturas de la réplica**: `capturas/` (1440), `capturas/1024/`, `capturas/390/`.
4. **Verificación**: `npm run build`, `npm test` (21 comprobaciones) y comparación visual
   sección por sección.

> **Contexto imprescindible**: el original está roto. Los shortcodes de Divi Supreme no se
> ejecutan y el visitante ve literalmente `[dsm_image_carousel gallery_ids=»…»]`,
> `[dsm_glitch_text glitch_text=»Logotipos»…]`, etc. Eso ocurre en el hero, en el portafolio,
> en precios, en los pasos y en el blog. La réplica **no copia ese texto**: reconstruye los
> módulos que el plugin debía pintar (carruseles, glitch, typing y notación) a partir de los
> atributos del builder. Por eso las capturas de referencia muestran bloques de texto donde la
> réplica muestra el diseño.

## Resultado por sección

| # | Sección | Referencia | Réplica | Coincide | Diferencias |
|---|---------|-----------|---------|----------|-------------|
| — | Header | `referencia/00-header-viewport.jpg` | `capturas/00-header.jpg` | Sí | Sin barra superior (no visible en la home) y sin botón «Cotización» en la barra; el CTA vive en el menú lateral. |
| 0 | Hero | `referencia/sec-00.jpg` | `capturas/sec-00.jpg` | Sí, mejorado | Se sustituye el shortcode por el titular real «TU VISIÓN, ES NUESTRA PASIÓN» con caja trazada. Flecha decorativa recolocada. |
| 1 | Servicios | `referencia/sec-01.jpg` | `capturas/sec-01.jpg` | Sí | 6 tarjetas, mismos textos e ilustraciones; tamaño de ilustración y círculos decorativos aproximados. |
| 2 | Nivel | `referencia/sec-02.jpg` | `capturas/sec-02.jpg` | Sí | Tarjeta redondeada, nube, titular en 3 líneas y CTA «¡Vamos!» equivalentes. |
| 3 | Ventas | `referencia/sec-03.jpg` | `capturas/sec-03.jpg` | Sí | Collage de móviles reconstruido con las mismas 3 capturas + gráfica + campana; posición exacta aproximada. |
| 4 | Logos | `referencia/sec-04.jpg` | `capturas/sec-04.jpg` | Sí | El original es una fila estática de 5 logos; la réplica usa **Swiper** (5 visibles, bucle) para cumplir el requisito de carrusel de logos, sin cambiar el aspecto a 1440. |
| 5 | Aportar | `referencia/sec-05.jpg` | `capturas/sec-05.jpg` | Sí | Misma ilustración central, nubes, esfera, paleta y tarjetas flotantes; posición de tarjetas algo más separada. |
| 6 | Nosotros | `referencia/sec-06.jpg` | `capturas/sec-06.jpg` | Sí | Wireframe + móvil y círculo naranja; hojas y controles 3D del original no incluidos. |
| 7 | Pasos | `referencia/sec-07.jpg` | `capturas/sec-07.jpg` | Sí | Efecto **typing** real («PRIMERA / MEJOR / ÚNICA» en píldora verde) donde el original muestra el shortcode. |
| 8 | Portafolio | `referencia/sec-08.jpg` | `capturas/sec-08.jpg` | Sí | Titular **glitch** «Logotipos», 4 tarjetas 3D (frente/reverso) y **4 carruseles con las 85 imágenes reales**. |
| 9 | Testimonios | `referencia/sec-09.jpg` | `capturas/sec-09.jpg` | Sí | 6 testimonios en el mismo orden (4 morados + 2 verdes). Tarjetas algo más anchas y bajas que el original. |
| 10 | Precios | `referencia/sec-10.jpg` | `capturas/sec-10.jpg` | Sí | Tarjeta verde con **glitch** real, 3 paquetes por pestaña y selector **Branding / Página web funcional** (el original alterna por CSS). |
| 11 | CTA ventas | `referencia/sec-11.jpg` | `capturas/sec-11.jpg` | Sí | Fondo ilustrado, titular degradado, CTA y círculo menta sobre el botón; onda negra inferior. |
| 12 | Herramientas | `referencia/sec-12.jpg` | `capturas/sec-12.jpg` | Sí | Fondo negro, titular menta, 8 tarjetas `#2B2B2B` con los mismos iconos y textos. |
| 13 | Blog | `referencia/sec-13.jpg` | `capturas/sec-13.jpg` | Sí | Carrusel **coverflow** con artículos reales + listado lateral de 4 posts; el original deja la tarjeta vacía con el shortcode. |
| — | Footer | `referencia/14-footer.jpg` | `capturas/sec-14..16.jpg` | Sí | 3 columnas de blog, «Conversemos», formulario completo y bloque morado con logo, países, redes y legal. |

## Lo que **falta** o queda aproximado

1. **Animaciones de entrada de Divi** (`et_animated`, bounce/slide): sustituidas por un
   `IntersectionObserver` discreto (`.revelar`). No se replican los tiempos exactos.
2. **Glitch**: el plugin original usa tres capas y desplazamientos más agresivos. La réplica
   usa dos capas con `clip-path` y una animación más contenida (el requisito pedía discreción).
3. **Tipografía**: Montserrat servida localmente en `.woff2`; el original la carga desde Google
   Fonts. Misma familia y pesos.
4. **Decoraciones menores**: hojas, esferas y controles 3D del original en «Nosotros», la
   posición milimétrica de nubes/círculos y los degradados exactos de algunas sombras.
5. **Selector de idioma**: el original muestra banderas ES/EN/FR/PT que no traducen nada; se
   omitieron por no ser funcionales.
6. **Redes sociales**: los enlaces del original son `#`; aquí apuntan a `#contacto` para no
   dejar enlaces muertos. No se inventaron perfiles.
7. **Alturas**: el original mide 18 092 px porque los shortcodes crudos ocupan cientos de píxeles;
   la réplica mide ~15 600 px con el diseño real.

## Bugs del original que **no** se copiaron

| Bug | Tratamiento |
|-----|-------------|
| `[dsm_*]` filtrados como texto en hero, portafolio, precios, pasos y blog | Sustituidos por componentes reales; ningún `[dsm_` en el HTML final (test). |
| Texto cortado: «…soluciones integrales para potenciar tu crecim» | Completado a «crecimiento». |
| Ítem duplicado «Simplemente hermosa» en el paquete Página Web | Eliminado el duplicado. |
| Tildes: «reservaos», «actidad», «Administralo» | Corregidas («reservados», «actividad», «Adminístralo»). |
| CTA «Quiero Vender» con `href="#"` | Apunta a `#precios`. |
| CTA «Iniciemos» del bloque final con `href="#"` | Apunta a `#contacto` (formulario). |
| Fila de precios «yearly» oculta con `display:none` y sin control accesible | Pestañas reales con `aria-pressed`. |
| Carrusel de blog sin ejecutar | Carrusel coverflow con 6 artículos reales. |

## Diferencias decididas (conscientes)

- **Carrusel de logos**: el original no tiene carrusel (5 imágenes estáticas). Se implementó con
  Swiper para cubrir el requisito y se duplican los 5 logos solo para el bucle; a 1440 px se ven
  los 5, igual que el original.
- **Header**: se omite la barra superior (teléfono, correo, banderas, «COTIZACIÓN») porque no se
  muestra en la home a 1440 px; sus datos siguen en el menú lateral.
- **Formulario**: el original no declara endpoint. La réplica envía a
  `POST /api/leads` del CRM de Blis Corp con `proyecto: "agencia"`.
- **Enlaces de compra**: se conservan los `https://bliscorp.link/...` originales.
- **Imágenes**: todas las del original (85 piezas de carrusel, 59 directas, 9 miniaturas de blog,
  logo, iconos y formas). Convertidas a WebP ≤ 400 KB conservando transparencia (máx. 104 KB,
  5,1 MB en total).

## Comprobaciones automáticas

`npm test` (vitest) valida:

- orden de las 8 anclas y de los 15 titulares de sección;
- 6 carruseles Swiper (4 de portafolio + blog + logos) y ≥ 85 diapositivas;
- las 85 rutas de portafolio (31 + 20 + 25 + 9) presentes;
- notación, glitch y typing presentes;
- textos clave de servicios, testimonios, paquetes, herramientas, portafolio y formulario;
- **cero** rastros de `[dsm_`, `[et_pb_`, `header_font=`, `gallery_ids=`, `_builder_version=`;
- todas las `<img>` apuntan a `/img/agencia/`.

`npm run build` compila sin errores de TypeScript.

## Capturas de la réplica

- 1440: `capturas/full-1440.jpg` y `capturas/sec-00.jpg` … `capturas/sec-16.jpg`
- 1024: `capturas/1024/`
- 390: `capturas/390/`

Sin desborde horizontal en 1440, 1024 y 390 (`document.scrollWidth === innerWidth` verificado
en el navegador).
