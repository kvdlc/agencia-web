import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AgenciaHome } from '~/components/agencia/AgenciaHome'
import { galeriasPortafolio, portafolio, testimonios, precios, servicios, herramientas } from '~/data/contenido'

const html = renderToStaticMarkup(createElement(AgenciaHome))
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const css = readFileSync(resolve(raiz, 'src/styles.css'), 'utf8')

const imagenesHtml = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])
const fuentesHtml = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1])

/** Texto plano sin etiquetas, para comparar titulares. */
const texto = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

describe('orden de secciones', () => {
  it('reproduce el orden del WordPress original', () => {
    const anclas = ['inicio', 'servicios', 'aportar', 'nosotros', 'portafolio', 'precios', 'blog', 'contacto']
    const posiciones = anclas.map((id) => html.indexOf(`id="${id}"`))
    expect(posiciones.every((p) => p > -1)).toBe(true)
    expect([...posiciones].sort((a, b) => a - b)).toEqual(posiciones)
  })

  it('mantiene el orden de los titulares de cada sección', () => {
    const titulares = [
      'Conecta con tus clientes.',
      'Expertos en estrategia creativa',
      '¿Listo para ir',
      'Nos involucramos con tus ventas',
      'Impulsando marcas.',
      'Trabajamos para aportar a tu éxito',
      'Hacemos que tu negocio genere ingresos en línea',
      'Haz que tu marca sea la',
      'Logotipos',
      'Lo que dicen nuestros clientes',
      'Soluciones accesibles para impulsar tu marca.',
      'Empecemos a generar ventas!',
      'Herramientas poderosas',
      'Nuestros artículos más recientes',
      'Conversemos',
    ]
    const posiciones = titulares.map((t) => texto.indexOf(t))
    expect(posiciones.every((p) => p > -1)).toBe(true)
    expect([...posiciones].sort((a, b) => a - b)).toEqual(posiciones)
  })
})

describe('carruseles', () => {
  it('monta 6 carruseles Swiper (4 portafolio + blog + logos)', () => {
    const wrappers = html.match(/class="swiper-wrapper/g) ?? []
    expect(wrappers).toHaveLength(6)
    expect((html.match(/carrusel-galeria-/g) ?? []).length).toBeGreaterThanOrEqual(4)
    expect(html).toContain('carrusel-blog')
    expect(html).toContain('carrusel-logos')
  })

  it('incluye las 85 piezas reales de los carruseles de portafolio', () => {
    const diapositivas = html.match(/class="swiper-slide"/g) ?? []
    expect(diapositivas.length).toBeGreaterThanOrEqual(85)
    for (const galeria of galeriasPortafolio) {
      const primera = galeria.imagenes[0]
      const ultima = galeria.imagenes[galeria.imagenes.length - 1]
      expect(html).toContain(primera)
      expect(html).toContain(ultima)
    }
    expect(galeriasPortafolio.map((g) => g.imagenes.length)).toEqual([31, 20, 25, 9])
  })

  it('el carrusel de blog usa artículos reales', () => {
    expect(html).toContain('/img/agencia/blog-destacar-marca.webp')
    expect(html).toContain('Leer más')
  })
})

describe('efectos del original', () => {
  it('conserva la notación del hero', () => {
    expect(texto).toContain('TU VISIÓN, ES NUESTRA')
    expect(texto).toContain('PASIÓN')
    expect(html).toContain('notacion')
  })

  it('conserva el glitch en Logotipos y en la tarjeta de precios', () => {
    expect(html.match(/glitch__capa/g)?.length ?? 0).toBeGreaterThanOrEqual(4)
    expect(texto).toContain('Logotipos')
    expect(texto).toContain('Transforma tu negocio')
  })

  it('conserva el typing de la sección de pasos', () => {
    expect(html).toContain('typing-palabra')
    expect(texto).toContain('opción para tus clientes')
  })
})

describe('textos clave', () => {
  it('incluye los textos de servicios, testimonios y precios', () => {
    for (const servicio of servicios.items) expect(texto).toContain(servicio.texto)
    for (const testimonio of testimonios.items) {
      expect(texto).toContain(testimonio.nombre)
      expect(texto).toContain(testimonio.empresa)
    }
    for (const paquete of precios.tabs[0].paquetes) expect(texto).toContain(paquete.nombre)
  })

  it('incluye las 8 herramientas y los 4 casos de portafolio', () => {
    for (const herramienta of herramientas.items) expect(texto).toContain(herramienta.titulo)
    for (const marca of portafolio.marcas) expect(texto).toContain(marca.descripcion)
  })

  it('incluye el formulario de contacto con sus campos', () => {
    expect(texto).toContain('Tu nombre:')
    expect(texto).toContain('Correo electrónico:')
    expect(texto).toContain('Celular:')
    expect(texto).toContain('Asunto:')
    expect(texto).toContain('Tu mensaje: (opcional)')
    expect(texto).toContain('Enviar')
    expect(html).toContain('name="nombre"')
    expect(html).toContain('name="celular"')
  })
})

describe('estructura y assets', () => {
  it('mantiene las 14 secciones dentro de main', () => {
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? ''
    expect((main.match(/<section/g) ?? []).length).toBe(14)
    for (const seccion of main.match(/<section[^>]*>/g) ?? []) {
      expect(seccion).toContain('seccion')
    }
  })

  it('conserva las 189 imágenes y todas existen en public/', () => {
    expect(fuentesHtml).toHaveLength(189)
    const unicas = [...new Set(fuentesHtml)]
    const faltantes = unicas.filter((f) => !existsSync(resolve(raiz, 'public', f.slice(1))))
    expect(faltantes).toEqual([])
  })

  it('todas las imágenes declaran ancho y alto (sin CLS)', () => {
    const sinDimensiones = imagenesHtml.filter(
      (tag) => !/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag),
    )
    expect(sinDimensiones).toEqual([])
  })

  it('blinda el layout contra desbordes horizontales', () => {
    expect(css).toMatch(/html\s*\{[^}]*overflow-x:\s*clip/s)
    expect(css).toMatch(/body\s*\{[^}]*overflow-x:\s*clip/s)
    expect(css).toMatch(/\.seccion\s*\{[^}]*overflow:\s*hidden/s)
    expect(css).not.toContain('100vw')
    expect(html).not.toContain('w-screen')
  })
})

describe('shortcodes filtrados', () => {
  it('no deja rastros de shortcodes Divi ni de Divi Supreme', () => {
    expect(html).not.toContain('[dsm_')
    expect(html).not.toContain('[et_pb_')
    expect(html).not.toContain('header_font=')
    expect(html).not.toContain('notation_text=')
    expect(html).not.toContain('before_text=')
    expect(html).not.toContain('glitch_text=')
    expect(html).not.toContain('gallery_ids=')
    expect(html).not.toMatch(/\[(dsm_|et_pb_|\/dsm_|\/et_pb_)/)
    expect(html).not.toContain('custom_margin=')
    expect(html).not.toContain('_builder_version=')
  })

  it('todas las imágenes salen de /img/agencia', () => {
    const fuentes = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1])
    expect(fuentes.length).toBeGreaterThan(100)
    for (const fuente of fuentes) expect(fuente.startsWith('/img/agencia/')).toBe(true)
  })
})
