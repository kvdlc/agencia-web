# ESTRUCTURA ORIGINAL — agencia.blis-corp.com

Inventario del DOM real (navegador CDP, viewport 1440 px) y del builder de WordPress
(página `94017`, leída por `/wp-json/wp/v2/pages/94017`). El sitio original usa **WordPress +
Divi 4.27.4** (tema hijo `kali-divi-child-theme`), **Divi Supreme** y **Swiper**.

> Hallazgo clave: en producción los módulos de Divi Supreme **no se ejecutan**. Los shortcodes
> `[dsm_image_carousel …]`, `[dsm_glitch_text …]`, `[dsm_typing_effect …]`, `[dsm_text_notation …]` y
> `[dsm_blog_carousel …]` aparecen como **texto crudo** dentro de las columnas. Por eso el HTML
> servido no tiene ni un elemento con clase `dsm_*`: solo queda el CSS. Este inventario levanta
> la estructura del builder y los atributos de cada shortcode para reconstruir la intención real.

## Resumen

| # | Rol | id / ancla | Fondo | Carrusel | Efectos |
|---|-----|-----------|-------|----------|---------|
| 0 | Inicio (hero) | `inicio` | rgb(237, 248, 255) | — | dsm_text_notation (hero) |
| 1 | servicios | `servicios` | rgb(255, 255, 255) | — | — |
| 2 | Nivel | — | rgb(255, 255, 255) | — | — |
| 3 | Ventas | — | rgb(255, 255, 255) | — | — |
| 4 | Logos | — | rgba(255, 255, 255, 0) | Logos (Swiper, 5 marcas → 10 slides en bucle) | — |
| 5 | aportar | `aportar` | rgb(237, 248, 255) | — | — |
| 6 | nosotros | `nosotros` | rgb(255, 255, 255) | — | — |
| 7 | Pasos | — | rgb(237, 248, 255) | — | dsm_typing_effect (3 palabras) |
| 8 | portafolio | `portafolio` | rgb(255, 255, 255) | 4 carruseles de imágenes (31+20+25+9 = 85 piezas) | dsm_glitch_text «Logotipos» + 4 flipboxes 3D |
| 9 | Testimonios | — | rgb(255, 255, 255) | — | — |
| 10 | precios | `precios` | rgb(255, 255, 255) | — | dsm_glitch_text «🚀 ¡Transforma tu negocio 🤑 Hoy!» ×2 |
| 11 | CTA ventas | — | rgb(237, 248, 255) + imagen | — | — |
| 12 | Herramientas | — | rgb(0, 0, 0) | — | — |
| 13 | blog | `blog` | rgb(255, 255, 255) | Blog coverflow (6 artículos) | — |
| — | Header fijo | — | #FFFFFF | — | — |
| — | Footer (template) | `contacto` | #EDF8FF → #5956E9 | Blog del pie (12 posts en 3 columnas) | — |

---

## Sección 0 · Inicio (hero)

- Clase: `et_pb_section et_pb_section_0 et_pb_with_background et_section_regular section_has_divider et_pb_bottom_divider`
- Geometría a 1440 px: y=92, alto=955 px, fondo `rgb(237, 248, 255)`
- Hero de dos columnas: antetítulo, titular con notación dibujada, párrafo, CTA «Iniciemos» e ilustración 3D. Fondo #EDF8FF y onda inferior blanca.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_0` — Conecta con tus clientes.
- `et_pb_module.et_pb_text.et_pb_text_1` — Tu startup necesita una web que inspire confianza. ¡Confía en Blis Corp!
- `et_pb_button_module_wrapper.et_pb_button_0_wrapper.` — Iniciemos

### Botones y enlaces

- «Iniciemos» → `https://agencia.blis-corp.com/#servicios`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/IMAGEN-PORTADA-3-1.png → `hero-ilustracion-3d.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/arrow.png → `hero-flecha.webp`

---

## Sección 1 · servicios

- Clase: `et_pb_section et_pb_section_1 et_section_regular`
- Geometría a 1440 px: y=1047, alto=1472 px, fondo `rgb(255, 255, 255)`
- Titular de sección + 6 tarjetas de servicios (2 filas × 3 columnas) con ilustración 3D, título y descripción.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_2` — Transforma tu marca, destaca en el mercado
- `et_pb_module.et_pb_text.et_pb_text_3` — Expertos en estrategia creativa
- `et_pb_module.et_pb_text.et_pb_text_4` — Crea logos únicos, videos impactantes y webs funcionales con Blis Corp
- `et_pb_module.et_pb_text.et_pb_text_5` — Creación de logo
- `et_pb_module.et_pb_text.et_pb_text_6` — Diseñamos y entregamos logos únicos que reflejan la esencia de tu marca.
- `et_pb_module.et_pb_text.et_pb_text_7` — Manual de marca
- `et_pb_module.et_pb_text.et_pb_text_8` — Organizamos, estructuramos y documentamos las pautas para que tu identidad visual VENDA!
- `et_pb_module.et_pb_text.et_pb_text_9` — Edición de video
- `et_pb_module.et_pb_text.et_pb_text_10` — Planificamos, editamos y producimos videos que transmiten tu mensaje con impacto
- `et_pb_module.et_pb_text.et_pb_text_11` — Generación de contenido
- `et_pb_module.et_pb_text.et_pb_text_12` — Analizamos, creamos y publicamos contenido estratégico para mantener tu marca relevante y activa.
- `et_pb_module.et_pb_text.et_pb_text_13` — Mini webs
- `et_pb_module.et_pb_text.et_pb_text_14` — Diseñamos, desarrollamos y optimizamos webs rápidas y efectivas, ideales para emprendedores o profesionales que quieren estar en internet
- `et_pb_module.et_pb_text.et_pb_text_15` — Página web
- `et_pb_module.et_pb_text.et_pb_text_16` — Planificamos, maquetamos y entregamos páginas completas que combinan diseño y funcionalidad para conectar con tus clientes.

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Creacion-de-logo.png → `servicio-logo.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Manual-de-marca.png → `servicio-manual-marca.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Editor-de-video.png → `servicio-video.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/generacion-de-contenido.png → `servicio-contenido.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/mini-web.png → `servicio-miniweb.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/pagina-web.png → `servicio-pagina-web.webp`

---

## Sección 2 · Nivel

- Clase: `et_pb_section et_pb_section_2 et_section_regular`
- Geometría a 1440 px: y=2645, alto=601 px, fondo `rgb(255, 255, 255)`
- Tarjeta redondeada #EDF8FF con nube decorativa, titular «¿Listo para ir al siguiente nivel?», CTA «¡Vamos!» e ilustración de crecimiento.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_17` — Haz que tu marca sea inolvidable
- `et_pb_module.et_pb_text.et_pb_text_18` — ¿Listo para ir al siguiente nivel?
- `et_pb_button_module_wrapper.et_pb_button_1_wrapper.` — ¡Vamos!

### Botones y enlaces

- «¡Vamos!» → `https://agencia.blis-corp.com/#nosotros`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/cloud.png → `nube.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidadgthjdkfa.png → `nivel-ilustracion.webp`

---

## Sección 3 · Ventas

- Clase: `et_pb_section et_pb_section_3 et_section_regular`
- Geometría a 1440 px: y=3245, alto=851 px, fondo `rgb(255, 255, 255)`
- Bloque de dos columnas: «Nos involucramos con tus ventas», párrafo, CTA morado y collage de móviles con gráficas.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_19` — Dale vida a tu marca.
- `et_pb_module.et_pb_text.et_pb_text_20` — Nos involucramos con tus ventas
- `et_pb_module.et_pb_text.et_pb_text_21` — Te brindamos soluciones que se involucran directamente con que tu negocio pueda generar más ingresos día con día.
- `et_pb_button_module_wrapper.et_pb_button_2_wrapper.` — ¿Iniciamos?

### Botones y enlaces

- «¿Iniciamos?» → `https://agencia.blis-corp.com/#aportar`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/mobile-app-2-480x890-1.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/mobile-app-3-1-480x892-1.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/chart-icon-1.png → `grafico-crecimiento.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/bell.png → `campana.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/mobile-app-2-480x890-2.png → `(no usada)`

---

## Sección 4 · Logos

- Clase: `et_pb_section et_pb_section_4 et_pb_with_background et_section_regular`
- Geometría a 1440 px: y=4096, alto=142 px, fondo `rgba(255, 255, 255, 0)`
- Franja blanca con sombra: «Impulsando marcas.» y 5 logotipos de clientes.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_22` — Impulsando marcas.

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/atlas-logo.png → `marca-atlas.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/dm-logo-2.png → `marca-dm.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/logo-avanti-business-2.png → `marca-avanti.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/divi-seo-logo.png → `marca-diviseo.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/vision-logo-1.png → `marca-vision.webp`

---

## Sección 5 · aportar

- Clase: `et_pb_section et_pb_section_5 et_pb_with_background et_section_regular section_has_divider et_pb_bottom_divider et_pb_top_divider`
- Geometría a 1440 px: y=4188, alto=1298 px, fondo `rgb(237, 248, 255)`
- Sección #EDF8FF con onda superior e inferior: titular «Trabajamos para aportar a tu éxito», ilustración central y dos tarjetas flotantes (Paleta de color / Imágenes de calidad).

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_23` — Creaciones que inspiran emociones y generan conexión.
- `et_pb_module.et_pb_text.et_pb_text_24` — Trabajamos para aportar a tu éxito
- `et_pb_module.et_pb_text.et_pb_text_25` — Paleta de color
- `et_pb_module.et_pb_text.et_pb_text_26` — Creamos combinaciones únicas que reflejan tu identidad.
- `et_pb_module.et_pb_text.et_pb_text_27` — Imágenes de calidad
- `et_pb_module.et_pb_text.et_pb_text_28` — Diseñamos imágenes que inspiran y conectan con tu audiencia.

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/color-palette.png → `ilustracion-paleta.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/marte.png → `esfera-marte.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/web-design-page.png → `ilustracion-web-design.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/picture-1.png → `ilustracion-imagenes.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/cloud.png → `nube.webp`

---

## Sección 6 · nosotros

- Clase: `et_pb_section et_pb_section_6 et_clickable et_section_regular`
- Geometría a 1440 px: y=5487, alto=652 px, fondo `rgb(255, 255, 255)`
- Bloque «Sobre nosotros»: titular «Hacemos que tu negocio genere ingresos en línea», CTA «Quiero Vender» y collage de wireframes.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_29` — Sobre nosotros
- `et_pb_module.et_pb_text.et_pb_text_30` — Hacemos que tu negocio genere ingresos en línea
- `et_pb_module.et_pb_text.et_pb_text_31` — Creamos soluciones digitales diseñadas para aumentar tus ventas y maximizar tus ganancias.
- `et_pb_button_module_wrapper.et_pb_button_3_wrapper.` — Quiero Vender

### Botones y enlaces

- «Quiero Vender» → `https://agencia.blis-corp.com/#`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/wireframe-1.jpg → `nosotros-wireframe.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/ui-wireframe-mobile.png → `nosotros-ui-movil.webp`

---

## Sección 7 · Pasos

- Clase: `et_pb_section et_pb_section_7 et_pb_with_background et_section_regular section_has_divider et_pb_bottom_divider et_pb_top_divider`
- Geometría a 1440 px: y=6139, alto=1451 px, fondo `rgb(237, 248, 255)`
- Sección #EDF8FF: antetítulo «Destaca entre la multitud», titular con efecto typing, 3 pasos con iconos, CTA «¡INICIEMOS AHORA!» y cohete 3D.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_32` — Destaca entre la multitud
- `et_pb_with_border.et_pb_module.et_pb_blurb` — 1. Cuéntanos tu idea Comparte los detalles de tu negocio y tus objetivos. y convertiremos tus ideas en una estrategia ganadora.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — 2. Diseñamos y creamos Desarrollamos el logo, contenido y página web que se ajuste a las necesidades de tu mercado.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — 3. Lanza y crece Con todo listo, empieza a atraer clientes, generar ingresos y posicionar tu marca en el mercado.
- `et_pb_button_module_wrapper.et_pb_button_4_wrapper.et_pb_button_alignment_center` — ¡INICIEMOS AHORA!

### Botones y enlaces

- «¡INICIEMOS AHORA!» → `https://agencia.blis-corp.com/#portafolio`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/cloud.png → `nube.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/step-1.png → `paso-1.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/arrow-steps.png → `paso-flecha.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/step-2.png → `paso-2.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/icon-3.png → `paso-3.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/rocket-383x700-1.png → `(no usada)`

---

## Sección 8 · portafolio

- Clase: `et_pb_section et_pb_section_8 et_pb_with_background et_section_regular`
- Geometría a 1440 px: y=7590, alto=2038 px, fondo `rgb(255, 255, 255)`
- Portafolio: titular glitch «Logotipos» y 4 filas (tarjeta 3D de la marca + carrusel de piezas).

### Textos literales

- `et_pb_module.dnxte_3d_flipbox.dnxte_3d_flipbox_0` — Una academia de futbol zonal con mucha historia,donde quisimos darle un aire completamente nuevo haciendo que sea mucho más vistosa y apetecible.
- `et_pb_module.dnxte_3d_flipbox.dnxte_3d_flipbox_1` — Una academia de futbol zonal con mucha historia,donde quisimos darle un aire completamente nuevo haciendo que sea mucho más vistosa y apetecible. Button Text
- `et_pb_module.dnxte_3d_flipbox.dnxte_3d_flipbox_2` — Esta es una tienda que vende accesorios para mascotas, no quisimos poner el típico gato o perro así que fuimos un poco más atrevidos integrando un travieso calamar.
- `et_pb_module.dnxte_3d_flipbox.dnxte_3d_flipbox_3` — Prisma Motors nos confió la actualización de su logotipo e identidad corporativa para su relanzamiento, quedarón muy satisfechos con el resultado
- `et_pb_module.dnxte_3d_flipbox.dnxte_3d_flipbox_4` — Cultivo vivo vende alimentos orgánicos, la idea es poder llevar los alimentos la casa del consumidor directamente a través de una app que está en desarrollo

### Botones y enlaces

- «Button Text» → `https://agencia.blis-corp.com/`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/1.png → `portafolio-paz-soldan-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Manual-de-marca-Paz-Soldan-FC.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/2.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/1-1.png → `portafolio-petverso-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Marca-PetVerso-Fondo-8.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/LOGO-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/LOGO-PARA-PERFIL-DE-RRSS-PRISMA-MOTORS-1.png → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/11-1.png → `portafolio-cultivo-vivo-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/21-1.png → `(no usada)`

### Carruseles de portafolio (dsm_image_carousel)

| # | Marca | Slides | IDs de la galería |
|---|-------|--------|-------------------|
| 1 | Paz Soldán FC | 31 | 23364619…23364651 |
| 2 | PetVerso | 20 | 23364656…23364675 |
| 3 | Prisma Motors | 25 | 23364691…23364709 |
| 4 | Cultivo Vivo | 9 | 23364774…23364776 |

Atributos comunes: `centered_slides=on`, `speed=2000`, `autoplay_speed=0` (**sin autoplay**),
`space_between=5`, `infinite_smooth_scrolling=on`, `arrow_position=inside`,
`arrow_color=#FFFFFF`, `arrow_background_color=#5956E9`, `dots_inactive_color=#5956E9`,
radios de flechas 30 px y de miniaturas 20 px.

Listado completo de las 85 piezas:

**Paz Soldán FC** (31)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/1.png → `portafolio-paz-soldan-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/3.png → `portafolio-paz-soldan-02.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/5.png → `portafolio-paz-soldan-03.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/6.png → `portafolio-paz-soldan-04.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/7.png → `portafolio-paz-soldan-05.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/8.png → `portafolio-paz-soldan-06.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/9.png → `portafolio-paz-soldan-07.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/10.png → `portafolio-paz-soldan-08.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/11.png → `portafolio-paz-soldan-09.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/12.png → `portafolio-paz-soldan-10.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/13.png → `portafolio-paz-soldan-11.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/14.png → `portafolio-paz-soldan-12.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/15.png → `portafolio-paz-soldan-13.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/16.png → `portafolio-paz-soldan-14.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/17.png → `portafolio-paz-soldan-15.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/18.png → `portafolio-paz-soldan-16.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/19.png → `portafolio-paz-soldan-17.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/20.png → `portafolio-paz-soldan-18.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/21.png → `portafolio-paz-soldan-19.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/22.png → `portafolio-paz-soldan-20.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/23.png → `portafolio-paz-soldan-21.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/24.png → `portafolio-paz-soldan-22.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/25-1.png → `portafolio-paz-soldan-23.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/26.png → `portafolio-paz-soldan-24.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/27.png → `portafolio-paz-soldan-25.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/28.png → `portafolio-paz-soldan-26.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/29.png → `portafolio-paz-soldan-27.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/30.png → `portafolio-paz-soldan-28.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/31.png → `portafolio-paz-soldan-29.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/32.png → `portafolio-paz-soldan-30.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/33.png → `portafolio-paz-soldan-31.webp`

**PetVerso** (20)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/1-1.png → `portafolio-petverso-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/2-1.png → `portafolio-petverso-02.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/3-1.png → `portafolio-petverso-03.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/4-1.png → `portafolio-petverso-04.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/5-1.png → `portafolio-petverso-05.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/6-1.png → `portafolio-petverso-06.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/7-1.png → `portafolio-petverso-07.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/8-1.png → `portafolio-petverso-08.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/9-1.png → `portafolio-petverso-09.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/106.png → `portafolio-petverso-10.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/107.png → `portafolio-petverso-11.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/108.png → `portafolio-petverso-12.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/109.png → `portafolio-petverso-13.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/110.png → `portafolio-petverso-14.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/111-1.png → `portafolio-petverso-15.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/112-1.png → `portafolio-petverso-16.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/113-1.png → `portafolio-petverso-17.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/114.png → `portafolio-petverso-18.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/115.png → `portafolio-petverso-19.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/116-1.png → `portafolio-petverso-20.webp`

**Prisma Motors** (25)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/LOGO-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/LOGO-2-PRISMA-MOTORS.png → `portafolio-prisma-motors-02.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/PALETA-DE-COLORES-PRISMA-MOTORS-2.png → `portafolio-prisma-motors-03.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/ICONOS-SOCIALES-PRISMA-MOTORS-2.png → `portafolio-prisma-motors-04.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/TIPOGRAFIA-PRISMA-MOTORS-2.png → `portafolio-prisma-motors-05.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/ENCUESTA-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-06.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/ENCUESTA-2-PRISMA-MOTORS.png → `portafolio-prisma-motors-07.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FIRMA-DE-CORREO-PRISMA-MOTORS-2.png → `portafolio-prisma-motors-08.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FLYER-VENTA-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-09.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FLYER-VENTA-2-PRISMA-MOTORS.png → `portafolio-prisma-motors-10.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FLYER-VENTA-3-PRISMA-MOTORS.png → `portafolio-prisma-motors-11.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FRASE-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-12.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/FRASE-2-PRISMA-MOTORS.png → `portafolio-prisma-motors-13.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/COMUNICADO-DIGITAL-PRISMA-MOTORS.png → `portafolio-prisma-motors-14.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/HOJA-MEMBRETADA-PRISMA-MOTORS.png → `portafolio-prisma-motors-15.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/LOGO-3-PRISMA-MOTORS.png → `portafolio-prisma-motors-16.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Mockup-1-PRISMA-MOTORS.png → `portafolio-prisma-motors-17.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/MOCKUP-2-PRISMA-MOTORS.png → `portafolio-prisma-motors-18.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/MOCKUP-3-PRISMA-MOTORS.png → `portafolio-prisma-motors-19.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/MOCKUP-4-PRISMA-MOTORS.png → `portafolio-prisma-motors-20.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/MOCKUP-5-PRISMA-MOTORS.png → `portafolio-prisma-motors-21.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/PORTADA-DE-FACEBOOK-PRISMA-MOTORS-2.png → `portafolio-prisma-motors-22.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/PORTADA-DE-FACEBOOK-PRISMA-MOTORS.png → `portafolio-prisma-motors-23.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/TARJETA-CON-FOTO-PRISMA-MOTORS.png → `portafolio-prisma-motors-24.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/TARJETA-SIN-FOTO-PRISMA-MOTORS.png → `portafolio-prisma-motors-25.webp`

**Cultivo Vivo** (9)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/11-1.png → `portafolio-cultivo-vivo-01.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/10-1.png → `portafolio-cultivo-vivo-02.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/9-2.png → `portafolio-cultivo-vivo-03.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/8-2.png → `portafolio-cultivo-vivo-04.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/7-2.png → `portafolio-cultivo-vivo-05.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/61.png → `portafolio-cultivo-vivo-06.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/51.png → `portafolio-cultivo-vivo-07.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/41.png → `portafolio-cultivo-vivo-08.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/31-1.png → `portafolio-cultivo-vivo-09.webp`

---

## Sección 9 · Testimonios

- Clase: `et_pb_section et_pb_section_9 et_section_regular section_has_divider et_pb_bottom_divider et_pb_top_divider`
- Geometría a 1440 px: y=9628, alto=1443 px, fondo `rgb(255, 255, 255)`
- Titular «Lo que dicen nuestros clientes» y 6 tarjetas: 4 moradas + 2 verdes con foto, nombre y empresa.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_33` — Testimonios
- `et_pb_module.et_pb_text.et_pb_text_34` — Lo que dicen nuestros clientes
- `et_pb_module.et_pb_text.et_pb_text_35` — «Necesitaba un logo que reflejara la esencia de mi tienda de artesanías. Blis Corp escuchó mis ideas y las transformó en un diseño profesional y atractivo. Desde que lo implementé, los clientes me reconocen más fácilmente. Fue el inicio de mi crecimiento.»
- `et_pb_module.et_pb_blurb.et_pb_blurb_3` — Irene de la Cruz Joyería Finexas
- `et_pb_module.et_pb_text.et_pb_text_36` — «Siempre tuve problemas para mantener una imagen coherente en mi negocio. Blis Corp creó un manual de marca que organizó todo: colores, tipografías y estilo visual. Ahora, mi presencia es más profesional, y he notado cómo los clientes confían más en mi marca.»
- `et_pb_module.et_pb_blurb.et_pb_blurb_4` — José García Prisma Motors
- `et_pb_module.et_pb_text.et_pb_text_37` — «Quería lanzar mi curso online, pero no sabía cómo crear un video promocional atractivo. Blis Corp editó el material con profesionalismo, logrando captar la atención de mis primeros estudiantes. ¡Fue clave para el lanzamiento!»
- `et_pb_module.et_pb_blurb.et_pb_blurb_5` — Juan Carlos Rodriguez Xpand Capital
- `et_pb_module.et_pb_text.et_pb_text_38` — «Soy emprendedora y necesitaba una página sencilla para mostrar mis productos. Blis Corp creó una mini web rápida y funcional, y gracias a eso mis clientes pueden contactarme directamente. Mis ventas mejoraron de inmediato.»
- `et_pb_module.et_pb_blurb.et_pb_blurb_6` — Valeria Jiménez Venus Centro Estético
- `et_pb_module.et_pb_text.et_pb_text_39` — «Mi cuenta de redes sociales estaba inactiva y apenas tenía interacción. Blis Corp comenzó a generar contenido estratégico para mi negocio, y en tres meses, mis ventas aumentaron un 25%. Ahora mis clientes siempre están al tanto de mis productos.»
- `et_pb_module.et_pb_blurb.et_pb_blurb_7` — Gabriela Ortiz Galu Inmobiliaria
- `et_pb_module.et_pb_text.et_pb_text_40` — «Mi negocio necesitaba crecer, pero no tenía presencia online. Blis Corp diseñó una página web completa con todo lo que necesitaba. Ahora recibo pedidos directamente desde el sitio y he duplicado mis ingresos en seis meses.»
- `et_pb_module.et_pb_blurb.et_pb_blurb_8` — Alejandro Vargas Founder of DiviSeo

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/customer-5.png → `testimonio-irene.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/customer.png → `testimonio-jose.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/customer-6.png → `testimonio-juan.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/customer-4.png → `testimonio-valeria.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/461083892_1507365616622199_8526680420156406999_n.jpg → `testimonio-gabriela.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Captura-de-pantalla-2024-12-16-125725.png → `testimonio-alejandro.webp`

---

## Sección 10 · precios

- Clase: `et_pb_section et_pb_section_10 et_section_regular`
- Geometría a 1440 px: y=11071, alto=1397 px, fondo `rgb(255, 255, 255)`
- Titular, selector Branding / Página web y 4 tarjetas por pestaña (1 promocional verde + 3 paquetes).

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_41` — Invierte en tu negocio, obtén resultados.
- `et_pb_module.et_pb_text.et_pb_text_42` — Soluciones accesibles para impulsar tu marca.
- `et_pb_module.et_pb_text.et_pb_text_43` — Elige el paquete que se ajuste a tus necesidades y empieza a generar ingresos hoy.
- `et_pb_button_module_wrapper.et_pb_button_5_wrapper.` — Branding
- `et_pb_button_module_wrapper.et_pb_button_6_wrapper.` — Página web
- `et_pb_module.et_pb_text.et_pb_text_44` — ¿Con qué iniciamos?
- `et_pb_module.et_pb_text.et_pb_text_45` — Invierte en el crecimiento de tu marca.
- `et_pb_button_module_wrapper.et_pb_button_7_wrapper.et_pb_button_alignment_center` — Cotización a medida
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Creación de logotipo Lo mejor para iniciar
- `et_pb_module.et_pb_text.et_pb_text_46` — $80/ entrega 3 días
- `et_pb_button_module_wrapper.et_pb_button_8_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_47` — El paquete incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_10` —  3 Propuestas de logo.
- `et_pb_module.et_pb_blurb.et_pb_blurb_11` —  Paleta de colores.
- `et_pb_module.et_pb_blurb.et_pb_blurb_12` —  Tipografía
- `et_pb_module.et_pb_blurb.et_pb_blurb_13` —  Imagen en 3D
- `et_pb_module.et_pb_blurb.et_pb_blurb_14` —  1 Post para Redes.
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Manual de marca Consolida tu imagen
- `et_pb_module.et_pb_text.et_pb_text_48` — $200/ entrega 7 días
- `et_pb_button_module_wrapper.et_pb_button_9_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_49` — El paquete incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_16` —  Todo del Paquete: "Creación de logotipo"
- `et_pb_module.et_pb_blurb.et_pb_blurb_17` —  10 Flyers para Redes: Post e Historia
- `et_pb_module.et_pb_blurb.et_pb_blurb_18` —  Diseño de hoja membretada
- `et_pb_module.et_pb_blurb.et_pb_blurb_19` —  Diseño de tarjetas de presentación
- `et_pb_module.et_pb_blurb.et_pb_blurb_20` —  Creación de portada de Facebook
- `et_pb_module.et_pb_blurb.et_pb_blurb_21` —  Diseño de 1 fondo para zoom
- `et_pb_module.et_pb_blurb.et_pb_blurb_22` —  Diseño de firma de E-mail
- `et_pb_module.et_pb_blurb.et_pb_blurb_23` —  Foto de perfil para Redes
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Contenido Mensual Gerencia Comercial
- `et_pb_module.et_pb_text.et_pb_text_50` — $250/ mensual
- `et_pb_button_module_wrapper.et_pb_button_10_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_51` — El paquete incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_25` —  12 Post (Imágenes personalizadas)
- `et_pb_module.et_pb_blurb.et_pb_blurb_26` —  10 Historias (Acondicionado del post)
- `et_pb_module.et_pb_blurb.et_pb_blurb_27` —  2 Tiktoks / Reels (Grabados o animados)
- `et_pb_module.et_pb_blurb.et_pb_blurb_28` —  1 Banner Personalizado (Facebook, whatsapp)
- `et_pb_module.et_pb_blurb.et_pb_blurb_29` —  Generación de textos persuasivos
- `et_pb_module.et_pb_text.et_pb_text_52` — No dejes que tu competencia se adelante.
- `et_pb_button_module_wrapper.et_pb_button_11_wrapper.et_pb_button_alignment_center` — Cotización a medida
- `et_pb_module.et_pb_image.et_pb_image_38` — <img decoding="async" width="200" height="200" src="https://agencia.blis-corp.com/wp-content/uploads/2024/12/website-launch-1-1.png?_t=1734480839" alt="website launch (1)" title="website launch (1)" srcset="https://agencia.blis-corp.com/wp-content/uploads/2024/12/website-launch-1-1.png 200w, https://agencia.blis-corp.com/wp-content/uploads/2024/12/website-launch-1-1-150x150.png 150w" sizes="(max-width: 200px) 100vw, 200px" class="wp-image-23364351" />
- `et_pb_module.et_pb_image.et_pb_image_39` — <img decoding="async" width="75" height="75" src="https://agencia.blis-corp.com/wp-content/uploads/2024/12/brush-tool-75.png?_t=1734480880" alt="brush tool 75" title="brush tool 75" class="wp-image-23364353" />
- `et_pb_module.et_pb_image.et_pb_image_40` — <img decoding="async" width="150" height="94" src="https://agencia.blis-corp.com/wp-content/uploads/2024/12/chart-icon.png?_t=1734480925" alt="chart icon" title="chart icon" class="wp-image-23364352" />
- `et_pb_module.et_pb_image.et_pb_image_41` — <img decoding="async" width="75" height="75" src="https://agencia.blis-corp.com/wp-content/uploads/2024/12/color-wheel-75.png?_t=1734481677" alt="color wheel 75" title="color wheel 75" class="wp-image-23364354" />
- `et_pb_module.et_pb_image.et_pb_image_42` — <img decoding="async" width="75" height="94" src="https://agencia.blis-corp.com/wp-content/uploads/2024/12/paint-bucket-75x94-1.png?_t=1734481030" alt="paint bucket 75x94 1" title="paint bucket 75x94 1" class="wp-image-23364355" />
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Mini web Bien para empezar
- `et_pb_module.et_pb_text.et_pb_text_53` — $100/ entrega 3 días
- `et_pb_button_module_wrapper.et_pb_button_12_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_54` — El servicio incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_31` —  Diseño Personalizado: Creación de un diseño único y exclusivo para tu mini web, alineado a la identidad visual de tu empresa.
- `et_pb_module.et_pb_blurb.et_pb_blurb_32` —  Enlaces a Redes y Contacto: Integración de enlaces a redes sociales, WhatsApp, correo, página web, y otras plataformas relevantes.
- `et_pb_module.et_pb_blurb.et_pb_blurb_33` —  Personalización de Colores Adaptación de los colores y la tipografía a la imagen corporativa de tu negocio para una experiencia coherente.
- `et_pb_module.et_pb_blurb.et_pb_blurb_34` —  Sección de Servicios o Productos: Breve descripción de tus servicios o productos más importantes.
- `et_pb_module.et_pb_blurb.et_pb_blurb_35` —  Adecuado para Móviles: Optimización para dispositivos móviles y fácil visualización desde cualquier navegador.
- `et_pb_module.et_pb_blurb.et_pb_blurb_36` —  Único pago Incluye Link Genérico y Hosting
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Página Web Para consolidados
- `et_pb_module.et_pb_text.et_pb_text_55` — $300/ entrega 7 días
- `et_pb_button_module_wrapper.et_pb_button_13_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_56` — El servicio incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_38` —  Todo lo que necesitas Página web de presentación con la información esencial de la empresa.
- `et_pb_module.et_pb_blurb.et_pb_blurb_39` —  Adaptabilidad móvil Diseño responsivo adaptable a móviles y tablets.
- `et_pb_module.et_pb_blurb.et_pb_blurb_40` —  No pierdas prospectos Sección de contacto con formulario y datos de contacto.
- `et_pb_module.et_pb_blurb.et_pb_blurb_41` —  Posicionate como autoridad Blog para publicaciones de contenido.
- `et_pb_module.et_pb_blurb.et_pb_blurb_42` —  Simplemente hermosa Creación de estructura visual y diseño de interfaz (UI/UX).
- `et_pb_module.et_pb_blurb.et_pb_blurb_43` —  Simplemente hermosa Creación de estructura visual y diseño de interfaz (UI/UX).
- `et_pb_module.et_pb_blurb.et_pb_blurb_44` —  No te preocupes de nada Configuración de dominio (.com) y hosting (almacenamiento web) por 1 año
- `et_pb_module.et_pb_blurb.et_pb_blurb_45` —  Primero tú, luego la competencia Optimización SEO básica para mejorar la visibilidad en motores de búsqueda.
- `et_pb_module.et_pb_blurb.et_pb_blurb_46` —  Revisa la actidad en tu Smartphone Integración de Google Analytics para monitoreo de visitas y rendimiento.
- `et_pb_module.et_pb_blurb.et_pb_blurb_47` —  Administralo tú mismo Capacitación básica para autogestión del contenido de la página.
- `et_pb_module.et_pb_blurb.et_pb_blurb_48` —  🎁 Obsequio Un mes de soporte técnico post-entrega.
- `et_pb_with_border.et_pb_module.et_pb_blurb` —  Tienda en línea Sólo si quieres facturar
- `et_pb_module.et_pb_text.et_pb_text_57` — $400/ entrega 10 días
- `et_pb_button_module_wrapper.et_pb_button_14_wrapper.et_pb_button_alignment_center` — Comprar ahora
- `et_pb_module.et_pb_text.et_pb_text_58` — El servicio incluye:
- `et_pb_module.et_pb_blurb.et_pb_blurb_50` —  Todo de: "Página web" más...
- `et_pb_module.et_pb_blurb.et_pb_blurb_51` —  Pasarela de pago segura Incrustamos opciones de pago flexibles para acelerar la venta.
- `et_pb_module.et_pb_blurb.et_pb_blurb_52` —  Control de ventas Desde el celular para gestionar los ingresos y el inventario en tiempo real.
- `et_pb_module.et_pb_blurb.et_pb_blurb_53` —  Cargamos tu inventario Hasta 20 productos (costo adicional de $2 por cada producto extra).

### Botones y enlaces

- «Branding» → `https://agencia.blis-corp.com/#monthly`
- «Página web» → `https://agencia.blis-corp.com/#yearly`
- «Cotización a medida» → `https://bliscorp.link/agencia-publicidad-personalizada-280694`
- «Comprar ahora» → `https://bliscorp.link/agencia-logo-280696`
- «Comprar ahora» → `https://bliscorp.link/agencia-manual-de-marca-280697`
- «Comprar ahora» → `https://bliscorp.link/agencia-contenido-mensual-280698`
- «Cotización a medida» → `https://bliscorp.link/agencia-web-personalizada-280695`
- «Comprar ahora» → `https://bliscorp.link/agencia-miniweb-280699`
- «Comprar ahora» → `https://bliscorp.link/agencia-paginaweb-280700`
- «Comprar ahora» → `https://bliscorp.link/agencia-tiendaonline-280701`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/arrow-1-3.png → `precios-flecha.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/IMAGEN-PORTADA-2.png → `precios-promo.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/brush-tool-75.png → `icono-pincel.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/chart-icon.png → `icono-grafico.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/color-wheel-75.png → `icono-rueda.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/paint-bucket-75x94-1.png → `(no usada)`

---

## Sección 11 · CTA ventas

- Clase: `et_pb_section et_pb_section_11 et_clickable et_pb_with_background et_section_regular section_has_divider et_pb_bottom_divider et_pb_top_divider two_bg lazy entered applied`
- Geometría a 1440 px: y=12468, alto=991 px, fondo `rgb(237, 248, 255)`, imagen de fondo `https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidaddfhgdsfh.png?_t=1734368456`
- Bloque de cierre #EDF8FF con fondo ilustrado de dos personas, titular degradado «Empecemos a generar ventas!» y CTA «Iniciemos»; onda negra inferior.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_59` — Sabemos que no se trata sólo de diseñitos
- `et_pb_module.et_pb_text.et_pb_text_60` — Empecemos a generar ventas!
- `et_pb_module.et_pb_text.et_pb_text_61` — Creamos estrategias que te permitan tener mayor volumen de clientes y obviamente de ventas, deja de perder dinero y empecemos ya!
- `et_pb_button_module_wrapper.et_pb_button_15_wrapper.` — Iniciemos

### Botones y enlaces

- «Iniciemos» → `https://agencia.blis-corp.com/#`

---

## Sección 12 · Herramientas

- Clase: `et_pb_section et_pb_section_12 et_pb_with_background et_section_regular section_has_divider et_pb_bottom_divider et_pb_top_divider`
- Geometría a 1440 px: y=13459, alto=1175 px, fondo `rgb(0, 0, 0)`
- Sección negra: «Herramientas poderosas» en menta y 8 tarjetas #2B2B2B con iconos 3D.

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_62` — Equipa tu negocio para el éxito.
- `et_pb_module.et_pb_text.et_pb_text_63` — Herramientas poderosas
- `et_pb_module.et_pb_text.et_pb_text_64` — Todo lo que necesitas para llevar tu marca al siguiente nivel. Desde diseño hasta contenido, ofrecemos soluciones integrales para potenciar tu crecim
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Creación de Logos Diseños únicos que definen la identidad de tu marca.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Manual de Marca Coherencia y profesionalismo para destacar en el mercado.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Edición de Video Contenido visual impactante que conecta con tu audiencia.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Generación de Contenido Publicaciones atractivas que generan interacción.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Publicidad Digital Estrategias que atraen y retienen a tu público objetivo.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Diseño Gráfico Creatividad visual que potencia el mensaje de tu marca.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Mini Webs Soluciones rápidas y efectivas para tu presencia online.
- `et_pb_with_border.et_pb_module.et_pb_blurb` — Páginas Web Sitios optimizados que convierten visitas en clientes.

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/pen-tool.png → `herramienta-logos.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/text-editor.png → `herramienta-manual.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidadasga-agf.png → `herramienta-video.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/notebook.png → `herramienta-contenido.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidadadfsadga.png → `herramienta-publicidad.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/color-combinations.png → `herramienta-diseno.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidadgfadgafg.png → `herramienta-miniwebs.webp`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/Brochure-Blis-Corp-Publicidaddhfghd.png → `herramienta-paginas-web.webp`

---

## Sección 13 · blog

- Clase: `et_pb_section et_pb_section_13 et_section_regular`
- Geometría a 1440 px: y=14635, alto=964 px, fondo `rgb(255, 255, 255)`
- Blog: titular «Nuestros artículos más recientes», carrusel coverflow de artículos (2/3) y listado lateral de 4 posts (1/3).

### Textos literales

- `et_pb_module.et_pb_text.et_pb_text_65` — Desde el blog
- `et_pb_module.et_pb_text.et_pb_text_66` — Nuestros artículos más recientes
- `et_pb_module.et_pb_blog_0.kali-blog-list` — 🌟 Cómo Destacar Tu Marca en un Mercado Saturado: Estrategias Efectivas para el Éxito 🌟 Branding, Publicidad 🚀 Mejora tu SEO: Cómo la Velocidad de Carga Web Impacta tu Posicionamiento en Google 🌐 Pagina Web, SEO 🎥 Cómo Crear Videos Atractivos que Captan la Atención de tu Audiencia 📈 Publicidad, Videos 🌈 Cómo Elegir la Paleta de Colores Perfecta para tu Marca y Aumentar tu Reconocimiento 🌟 Branding, Publicidad

### Botones y enlaces

- «🌟 Cómo Destacar Tu Marca en un Mercado Saturado: Estrategias Efectivas para el Éxito 🌟» → `https://agencia.blis-corp.com/%f0%9f%8c%9f-como-destacar-tu-marca-en-un-mercado-saturado-estrategias-efectivas-para-el-exito-%f0%9f%8c%9f/`
- «Branding» → `https://agencia.blis-corp.com/category/branding/`
- «Publicidad» → `https://agencia.blis-corp.com/category/publicidad/`
- «🚀 Mejora tu SEO: Cómo la Velocidad de Carga Web Impacta tu Posicionamiento en Google 🌐» → `https://agencia.blis-corp.com/%f0%9f%9a%80-mejora-tu-seo-como-la-velocidad-de-carga-web-impacta-tu-posicionamiento-en-google-%f0%9f%8c%90/`
- «Pagina Web» → `https://agencia.blis-corp.com/category/pagina-web/`
- «SEO» → `https://agencia.blis-corp.com/category/seo/`
- «🎥 Cómo Crear Videos Atractivos que Captan la Atención de tu Audiencia 📈» → `https://agencia.blis-corp.com/%f0%9f%8e%a5-como-crear-videos-atractivos-que-captan-la-atencion-de-tu-audiencia-%f0%9f%93%88/`
- «Publicidad» → `https://agencia.blis-corp.com/category/publicidad/`
- «Videos» → `https://agencia.blis-corp.com/category/videos/`
- «🌈 Cómo Elegir la Paleta de Colores Perfecta para tu Marca y Aumentar tu Reconocimiento 🌟» → `https://agencia.blis-corp.com/%f0%9f%8c%88-como-elegir-la-paleta-de-colores-perfecta-para-tu-marca-y-aumentar-tu-reconocimiento-%f0%9f%8c%9f/`
- «Branding» → `https://agencia.blis-corp.com/category/branding/`
- «Publicidad» → `https://agencia.blis-corp.com/category/publicidad/`

### Imágenes (en orden)

- https://agencia.blis-corp.com/wp-content/uploads/2024/12/prompt-to-image-7f3a6cd5-346a-4272-a0c9-a5e303099356-980x560.webp → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/prompt-to-image-0629ea9d-f85c-4e8b-91c1-179e470b8e4a-980x560.webp → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/prompt-to-image-05921aff-1bbd-4fe5-872b-b591c116b3b7-980x560.webp → `(no usada)`
- https://agencia.blis-corp.com/wp-content/uploads/2024/12/prompt-to-image-fe3d537b-0553-4792-b157-c53782d30304-980x560.webp → `(no usada)`

---

## Shortcodes de Divi Supreme encontrados (10) y su tratamiento

| # | Sección | Shortcode | Atributos relevantes | Componente en la réplica |
|---|---------|-----------|----------------------|--------------------------|
| 0 | dsm_text_notation | before_text=«TU VISIÓN, ES NUESTRA», notation_text=«PASIÓN», notation_type=box, notation_color=#209F89, notation_width=6, header 79 px #5956E9 | Titular del hero con caja trazada (SVG animado) |
| 7 | dsm_typing_effect | before=«Haz que tu marca sea la », typing=« PRIMERA | MEJOR | ÚNICA», after=« opción para tus clientes», cursor blanco, fondo #209F89 | Typing con píldora verde en la sección de pasos |
| 8 | dsm_glitch_text | glitch_text=«Logotipos», effect=three, colores #209F89, 89 px, #5956E9 | Titular glitch del portafolio |
| 8 | dsm_image_carousel ×4 | 31 / 20 / 25 / 9 imágenes | 4 carruseles Swiper de portafolio |
| 10 | dsm_glitch_text ×2 | glitch_text=«🚀 ¡Transforma tu negocio 🤑 Hoy!», 28 px, blanco sobre tarjeta verde | Titular glitch de la tarjeta promocional de precios |
| 13 | dsm_blog_carousel | include_categories=all, thumbnail_height=400px, excerpt=40, readmore=«Leer más», slider_effect=coverflow, columns=1, progressbar, flechas #209F89 | Carrusel coverflow de blog |

Ninguno de estos shortcodes se copia como texto: se sustituyen por los componentes reales.

---

## Header y footer (plantillas del Theme Builder)

### Header

- Barra blanca fija de 100 px con el logo (`Logo-blis-creative-1.png`) a la izquierda y el icono
  de menú (`menu-circular.png`) a la derecha.
- Existe una barra superior (redes, banderas de idioma, +507 6798 3563, hola@blis-corp.com y botón
  «COTIZACIÓN») que **no se muestra** en la home a 1440 px; el botón sí está en el menú lateral.
- Menú lateral deslizante: «¿Cómo te ayudamos hoy?» con 6 entradas (Inicio, Nuestros Servicios,
  ¿Por qué nosotros?, Nuestro Portafolio, Precios, Blog y Noticias), cada una con descripción e
  icono (`slide-in-icon-*.png`), y el enlace «Contáctanos» → https://bliscorp.link/agencia-central-280702.

### Footer

1. **Artículos del pie**: 3 columnas («Web design», «Marketing», «Branding») × 4 posts = 12 tarjetas
   con miniatura, título y categorías.
2. **Conversemos**: tarjeta blanca con titular degradado, intro y 3 beneficios (`team-network-60.png`,
   `chart-60.png`, `experience-60.png`).
3. **Formulario de contacto**: «Juntos lograremos que tu visión se convierta en resultados reales.»
   con campos Tu nombre, Correo electrónico, Celular, Asunto, Tu mensaje (opcional) y botón «Enviar».
4. **Bloque morado #5956E9**: logo blanco (`Logo-blis-agencia-positivo.png`), párrafo institucional,
   países «PERÚ | ECUADOR | PANAMÁ | ESTADOS UNIDOS», redes y línea legal «© Blis Corp 2025 |
   Todos los derechos reservaos | Política de privacidad | Términos y condiciones».

Formulario original: no hay endpoint propio en el HTML; en la réplica se envía al CRM de Blis Corp
(`POST /api/leads`, `proyecto: "agencia"`).

---

## Capturas de referencia (1440 px)

En `referencia/`:

- `referencia/00-header-viewport.jpg`
- `referencia/00-header.jpg`
- `referencia/14-footer.jpg`
- `referencia/sec-00.jpg`
- `referencia/sec-01.jpg`
- `referencia/sec-02.jpg`
- `referencia/sec-03.jpg`
- `referencia/sec-04.jpg`
- `referencia/sec-05.jpg`
- `referencia/sec-06.jpg`
- `referencia/sec-07.jpg`
- `referencia/sec-08.jpg`
- `referencia/sec-09.jpg`
- `referencia/sec-10.jpg`
- `referencia/sec-11.jpg`
- `referencia/sec-12.jpg`
- `referencia/sec-13.jpg`

Las capturas muestran el estado **real** del original: los shortcodes sin ejecutar aparecen como
texto (por ejemplo, el bloque del carrusel de blog ocupa una tarjeta vacía). Ese texto es el bug que
la réplica no reproduce.
