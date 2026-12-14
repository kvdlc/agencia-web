import fs from 'node:fs'

const dom = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/dom.json', 'utf8'))
const assets = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/assets.json', 'utf8'))
const media = JSON.parse(fs.readFileSync('/tmp/media.json', 'utf8'))
const shortcodes = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/shortcodes-full.json', 'utf8'))
const mapa = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/assets-map.json', 'utf8'))

const localPorUrl = new Map()
for (const [name, url] of Object.entries(mapa.direct)) {
  localPorUrl.set(url.split('?')[0], name + '.webp')
}
for (const g of mapa.galleries) localPorUrl.set(g.url.split('?')[0], g.out + '.webp')

const byId = new Map(media.map((m) => [String(m.id), m]))
const marcaGaleria = ['Paz Soldán FC', 'PetVerso', 'Prisma Motors', 'Cultivo Vivo']

const roles = [
  ['Inicio (hero)', 'Hero de dos columnas: antetítulo, titular con notación dibujada, párrafo, CTA «Iniciemos» e ilustración 3D. Fondo #EDF8FF y onda inferior blanca.'],
  ['servicios', 'Titular de sección + 6 tarjetas de servicios (2 filas × 3 columnas) con ilustración 3D, título y descripción.'],
  ['Nivel', 'Tarjeta redondeada #EDF8FF con nube decorativa, titular «¿Listo para ir al siguiente nivel?», CTA «¡Vamos!» e ilustración de crecimiento.'],
  ['Ventas', 'Bloque de dos columnas: «Nos involucramos con tus ventas», párrafo, CTA morado y collage de móviles con gráficas.'],
  ['Logos', 'Franja blanca con sombra: «Impulsando marcas.» y 5 logotipos de clientes.'],
  ['aportar', 'Sección #EDF8FF con onda superior e inferior: titular «Trabajamos para aportar a tu éxito», ilustración central y dos tarjetas flotantes (Paleta de color / Imágenes de calidad).'],
  ['nosotros', 'Bloque «Sobre nosotros»: titular «Hacemos que tu negocio genere ingresos en línea», CTA «Quiero Vender» y collage de wireframes.'],
  ['Pasos', 'Sección #EDF8FF: antetítulo «Destaca entre la multitud», titular con efecto typing, 3 pasos con iconos, CTA «¡INICIEMOS AHORA!» y cohete 3D.'],
  ['portafolio', 'Portafolio: titular glitch «Logotipos» y 4 filas (tarjeta 3D de la marca + carrusel de piezas).'],
  ['Testimonios', 'Titular «Lo que dicen nuestros clientes» y 6 tarjetas: 4 moradas + 2 verdes con foto, nombre y empresa.'],
  ['precios', 'Titular, selector Branding / Página web y 4 tarjetas por pestaña (1 promocional verde + 3 paquetes).'],
  ['CTA ventas', 'Bloque de cierre #EDF8FF con fondo ilustrado de dos personas, titular degradado «Empecemos a generar ventas!» y CTA «Iniciemos»; onda negra inferior.'],
  ['Herramientas', 'Sección negra: «Herramientas poderosas» en menta y 8 tarjetas #2B2B2B con iconos 3D.'],
  ['blog', 'Blog: titular «Nuestros artículos más recientes», carrusel coverflow de artículos (2/3) y listado lateral de 4 posts (1/3).'],
]

const L = []
const p = (s = '') => L.push(s)

p('# ESTRUCTURA ORIGINAL — agencia.blis-corp.com')
p()
p('Inventario del DOM real (navegador CDP, viewport 1440 px) y del builder de WordPress')
p('(página `94017`, leída por `/wp-json/wp/v2/pages/94017`). El sitio original usa **WordPress +')
p('Divi 4.27.4** (tema hijo `kali-divi-child-theme`), **Divi Supreme** y **Swiper**.')
p()
p('> Hallazgo clave: en producción los módulos de Divi Supreme **no se ejecutan**. Los shortcodes')
p('> `[dsm_image_carousel …]`, `[dsm_glitch_text …]`, `[dsm_typing_effect …]`, `[dsm_text_notation …]` y')
p('> `[dsm_blog_carousel …]` aparecen como **texto crudo** dentro de las columnas. Por eso el HTML')
p('> servido no tiene ni un elemento con clase `dsm_*`: solo queda el CSS. Este inventario levanta')
p('> la estructura del builder y los atributos de cada shortcode para reconstruir la intención real.')
p()
p('## Resumen')
p()
p('| # | Rol | id / ancla | Fondo | Carrusel | Efectos |')
p('|---|-----|-----------|-------|----------|---------|')
const anclas = ['inicio', 'servicios', '', '', '', 'aportar', 'nosotros', '', 'portafolio', '', 'precios', '', '', 'blog']
const carruseles = ['', '', '', '', 'Logos (Swiper, 5 marcas → 10 slides en bucle)', '', '', '', '4 carruseles de imágenes (31+20+25+9 = 85 piezas)', '', '—', '', '', 'Blog coverflow (6 artículos)']
const efectos = ['dsm_text_notation (hero)', '—', '—', '—', '—', '—', '—', 'dsm_typing_effect (3 palabras)', 'dsm_glitch_text «Logotipos» + 4 flipboxes 3D', '—', 'dsm_glitch_text «🚀 ¡Transforma tu negocio 🤑 Hoy!» ×2', '—', '—', '—']
dom.sections.forEach((s, i) => {
  p(`| ${i} | ${roles[i][0]} | ${anclas[i] ? '`' + anclas[i] + '`' : '—'} | ${s.bgColor}${s.bgImage ? ' + imagen' : ''} | ${carruseles[i] || '—'} | ${efectos[i]} |`)
})
p('| — | Header fijo | — | #FFFFFF | — | — |')
p('| — | Footer (template) | `contacto` | #EDF8FF → #5956E9 | Blog del pie (12 posts en 3 columnas) | — |')
p()

// Secciones
let galIdx = 0
dom.sections.forEach((s, i) => {
  p(`---`)
  p()
  p(`## Sección ${i} · ${roles[i][0]}`)
  p()
  p(`- Clase: \`${s.cls}\``)
  p(`- Geometría a 1440 px: y=${s.top}, alto=${s.height} px, fondo \`${s.bgColor}\`${s.bgImage ? `, imagen de fondo \`${s.bgImage}\`` : ''}`)
  p(`- ${roles[i][1]}`)
  p()
  p('### Textos literales')
  p()
  const textos = []
  for (const r of s.rows) {
    for (const c of r.cols) {
      for (const m of c.modules) {
        const t = m.text.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim()
        if (t) textos.push({ cls: m.cls.split(' ').slice(0, 3).join('.'), t: t.slice(0, 600) })
      }
    }
  }
  textos.forEach((t) => p(`- \`${t.cls}\` — ${t.t}`))
  p()

  // botones
  const botones = []
  for (const r of s.rows)
    for (const c of r.cols)
      for (const m of c.modules) for (const a of m.links) if (a.text) botones.push(a)
  if (botones.length) {
    p('### Botones y enlaces')
    p()
    botones.forEach((b) => p(`- «${b.text}» → \`${b.href}\``))
    p()
  }

  // imágenes
  const urls = []
  for (const r of s.rows)
    for (const c of r.cols)
      for (const m of c.modules) {
        for (const im of m.imgs) if (im.src.startsWith('http')) urls.push(im.src.split('?')[0])
        for (const b of m.bgs) if (b.startsWith('http')) urls.push(b.split('?')[0])
      }
  const unicas = [...new Set(urls)]
  if (unicas.length) {
    p('### Imágenes (en orden)')
    p()
    unicas.forEach((u) => p(`- ${u} → \`${localPorUrl.get(u) ?? '(no usada)'}\``))
    p()
  }

  // carrusel de portafolio
  if (i === 8) {
    p('### Carruseles de portafolio (dsm_image_carousel)')
    p()
    p('| # | Marca | Slides | IDs de la galería |')
    p('|---|-------|--------|-------------------|')
    assets.galleries.forEach((g, gi) => {
      p(`| ${gi + 1} | ${marcaGaleria[gi]} | ${g.ids.length} | ${g.ids[0]}…${g.ids[g.ids.length - 1]} |`)
    })
    p()
    p('Atributos comunes: `centered_slides=on`, `speed=2000`, `autoplay_speed=0` (**sin autoplay**),')
    p('`space_between=5`, `infinite_smooth_scrolling=on`, `arrow_position=inside`,')
    p('`arrow_color=#FFFFFF`, `arrow_background_color=#5956E9`, `dots_inactive_color=#5956E9`,')
    p('radios de flechas 30 px y de miniaturas 20 px.')
    p()
    p('Listado completo de las 85 piezas:')
    p()
    assets.galleries.forEach((g, gi) => {
      p(`**${marcaGaleria[gi]}** (${g.ids.length})`)
      p()
      g.ids.forEach((id, k) => {
        const m = byId.get(String(id))
        if (!m) return
        const out = `portafolio-${['paz-soldan', 'petverso', 'prisma-motors', 'cultivo-vivo'][gi]}-${String(k + 1).padStart(2, '0')}.webp`
        p(`- ${m.source_url} → \`${out}\``)
      })
      p()
    })
  }
})

// Shortcodes / efectos
p('---')
p()
p('## Shortcodes de Divi Supreme encontrados (10) y su tratamiento')
p()
p('| # | Sección | Shortcode | Atributos relevantes | Componente en la réplica |')
p('|---|---------|-----------|----------------------|--------------------------|')
const trat = [
  ['0', 'dsm_text_notation', 'before_text=«TU VISIÓN, ES NUESTRA», notation_text=«PASIÓN», notation_type=box, notation_color=#209F89, notation_width=6, header 79 px #5956E9', 'Titular del hero con caja trazada (SVG animado)'],
  ['7', 'dsm_typing_effect', 'before=«Haz que tu marca sea la », typing=« PRIMERA | MEJOR | ÚNICA», after=« opción para tus clientes», cursor blanco, fondo #209F89', 'Typing con píldora verde en la sección de pasos'],
  ['8', 'dsm_glitch_text', 'glitch_text=«Logotipos», effect=three, colores #209F89, 89 px, #5956E9', 'Titular glitch del portafolio'],
  ['8', 'dsm_image_carousel ×4', '31 / 20 / 25 / 9 imágenes', '4 carruseles Swiper de portafolio'],
  ['10', 'dsm_glitch_text ×2', 'glitch_text=«🚀 ¡Transforma tu negocio 🤑 Hoy!», 28 px, blanco sobre tarjeta verde', 'Titular glitch de la tarjeta promocional de precios'],
  ['13', 'dsm_blog_carousel', 'include_categories=all, thumbnail_height=400px, excerpt=40, readmore=«Leer más», slider_effect=coverflow, columns=1, progressbar, flechas #209F89', 'Carrusel coverflow de blog'],
]
trat.forEach((t) => p(`| ${t[0]} | ${t[1]} | ${t[2]} | ${t[3]} |`))
p()
p('Ninguno de estos shortcodes se copia como texto: se sustituyen por los componentes reales.')
p()

// Header/footer
p('---')
p()
p('## Header y footer (plantillas del Theme Builder)')
p()
p('### Header')
p()
p('- Barra blanca fija de 100 px con el logo (`Logo-blis-creative-1.png`) a la izquierda y el icono')
p('  de menú (`menu-circular.png`) a la derecha.')
p('- Existe una barra superior (redes, banderas de idioma, +507 6798 3563, hola@blis-corp.com y botón')
p('  «COTIZACIÓN») que **no se muestra** en la home a 1440 px; el botón sí está en el menú lateral.')
p('- Menú lateral deslizante: «¿Cómo te ayudamos hoy?» con 6 entradas (Inicio, Nuestros Servicios,')
p('  ¿Por qué nosotros?, Nuestro Portafolio, Precios, Blog y Noticias), cada una con descripción e')
p('  icono (`slide-in-icon-*.png`), y el enlace «Contáctanos» → https://bliscorp.link/agencia-central-280702.')
p()
p('### Footer')
p()
p('1. **Artículos del pie**: 3 columnas («Web design», «Marketing», «Branding») × 4 posts = 12 tarjetas')
p('   con miniatura, título y categorías.')
p('2. **Conversemos**: tarjeta blanca con titular degradado, intro y 3 beneficios (`team-network-60.png`,')
p('   `chart-60.png`, `experience-60.png`).')
p('3. **Formulario de contacto**: «Juntos lograremos que tu visión se convierta en resultados reales.»')
p('   con campos Tu nombre, Correo electrónico, Celular, Asunto, Tu mensaje (opcional) y botón «Enviar».')
p('4. **Bloque morado #5956E9**: logo blanco (`Logo-blis-agencia-positivo.png`), párrafo institucional,')
p('   países «PERÚ | ECUADOR | PANAMÁ | ESTADOS UNIDOS», redes y línea legal «© Blis Corp 2025 |')
p('   Todos los derechos reservaos | Política de privacidad | Términos y condiciones».')
p()
p('Formulario original: no hay endpoint propio en el HTML; en la réplica se envía al CRM de Blis Corp')
p('(`POST /api/leads`, `proyecto: "agencia"`).')
p()

// Screenshots
p('---')
p()
p('## Capturas de referencia (1440 px)')
p()
p('En `referencia/`:')
p()
const shots = fs.readdirSync('/workspace/agencia-web/referencia').filter((f) => f.endsWith('.jpg')).sort()
shots.forEach((f) => p(`- \`referencia/${f}\``))
p()
p('Las capturas muestran el estado **real** del original: los shortcodes sin ejecutar aparecen como')
p('texto (por ejemplo, el bloque del carrusel de blog ocupa una tarjeta vacía). Ese texto es el bug que')
p('la réplica no reproduce.')
p()

fs.writeFileSync('/workspace/agencia-web/ESTRUCTURA-ORIGINAL.md', L.join('\n'))
console.log('líneas', L.length, 'bytes', L.join('\n').length)
