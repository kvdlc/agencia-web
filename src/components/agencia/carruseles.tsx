import { useEffect, useRef, useState } from 'react'
import type Swiper from 'swiper'
import type { SwiperModule, SwiperOptions } from 'swiper/types'

import { useMovimientoReducido } from './tech'

const flechaDerecha = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const iconoPausa = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
    <rect x="7" y="5" width="3.4" height="14" rx="1.2" />
    <rect x="13.6" y="5" width="3.4" height="14" rx="1.2" />
  </svg>
)

const iconoPlay = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
    <path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10-6.8c.6-.4.6-1.4 0-1.8l-10-6.8c-.7-.4-1.6.1-1.6.9Z" />
  </svg>
)

type ModuloSwiper = 'Navigation' | 'Pagination' | 'Keyboard' | 'A11y' | 'Autoplay' | 'EffectCoverflow'

/**
 * Swiper se carga en cliente, después de la hidratación. Así el bundle inicial
 * no arrastra la librería de carruseles y el primer pintado llega antes.
 */
function useSwiper(
  opciones: SwiperOptions,
  modulos: ModuloSwiper[],
  deps: unknown[],
  activo = true,
) {
  const ref = useRef<HTMLDivElement | null>(null)
  const instancia = useRef<Swiper | null>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo || !activo) return

    let cancelado = false
    let swiper: Swiper | null = null

    Promise.all([import('swiper'), import('swiper/modules')])
      .then(([paquete, catalogo]) => {
        if (cancelado) return
        const mapa = catalogo as unknown as Record<string, SwiperModule>
        const activos = modulos.map((nombre) => mapa[nombre]).filter(Boolean)
        swiper = new paquete.default(nodo, { ...opciones, modules: activos })
        instancia.current = swiper
      })
      .catch((error) => {
        console.error('[carruseles] no se pudo iniciar Swiper', error)
      })

    return () => {
      cancelado = true
      instancia.current = null
      swiper?.destroy(true, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, activo])

  return { ref, instancia }
}

/* ------------------------------------------------------------------ */
/* Botón de pausa de autoplay                                         */
/* ------------------------------------------------------------------ */

function BotonPausa({
  pausado,
  onAlternar,
  etiqueta,
}: {
  pausado: boolean
  onAlternar: () => void
  etiqueta: string
}) {
  return (
    <button
      type="button"
      onClick={onAlternar}
      aria-label={pausado ? `Reanudar ${etiqueta}` : `Pausar ${etiqueta}`}
      aria-pressed={pausado}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-current/60 transition hover:text-current"
    >
      {pausado ? iconoPlay : iconoPausa}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Carrusel de imágenes de portafolio (dsm_image_carousel)             */
/* ------------------------------------------------------------------ */

export function CarruselGaleria({
  imagenes,
  nombre,
  id,
  activo = true,
  onAbrir,
}: {
  imagenes: string[]
  nombre: string
  id: string
  activo?: boolean
  onAbrir?: (indice: number, rect: DOMRect) => void
}) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)
  const reducido = useMovimientoReducido()

  const { ref, instancia } = useSwiper(
    {
      slidesPerView: 1,
      spaceBetween: 10,
      loop: imagenes.length > 5,
      loopAdditionalSlides: 1,
      speed: 650,
      grabCursor: true,
      keyboard: { enabled: true, onlyInViewport: true },
      autoplay: reducido
        ? false
        : { delay: 4600, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: {
        el: `.carrusel-galeria-${id} .swiper-pagination`,
        type: 'progressbar',
      },
      navigation: {
        nextEl: `.carrusel-galeria-${id} .swiper-button-next`,
        prevEl: `.carrusel-galeria-${id} .swiper-button-prev`,
      },
      a11y: { enabled: true },
      on: {
        init: (s) => setIndice(s.realIndex),
        slideChange: (s) => setIndice(s.realIndex),
      },
      breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 0 },
        640: { slidesPerView: 2.1, spaceBetween: 12 },
        1024: { slidesPerView: 2.7, spaceBetween: 14 },
        1360: { slidesPerView: 3.1, spaceBetween: 16 },
      },
    },
    ['Navigation', 'Pagination', 'Keyboard', 'A11y', 'Autoplay'],
    [id, imagenes.length, reducido],
    activo,
  )

  function alternarPausa() {
    const s = instancia.current
    if (!s) return
    if (s.autoplay.running) {
      s.autoplay.pause()
      setPausado(true)
    } else {
      s.autoplay.start()
      setPausado(false)
    }
  }

  return (
    <div className={`carrusel-galeria carrusel-galeria-${id} relative min-w-0`}>
      <div ref={ref} className="swiper">
        <div className="swiper-wrapper">
          {imagenes.map((src, i) => (
            <div className="swiper-slide" key={src}>
              <button
                type="button"
                className="block w-full cursor-zoom-in overflow-hidden rounded-2xl"
                onClick={(evento) => onAbrir?.(i, evento.currentTarget.getBoundingClientRect())}
                aria-label={`Ampliar ${nombre}, pieza ${i + 1} de ${imagenes.length}`}
                tabIndex={-1}
              >
                <img
                  src={src}
                  alt={`${nombre} · pieza ${i + 1} de ${imagenes.length}`}
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={480}
                />
              </button>
            </div>
          ))}
        </div>
        <div className="swiper-pagination" />
      </div>

      <button
        type="button"
        className="swiper-button-prev"
        aria-label={`Anterior en ${nombre}`}
        tabIndex={-1}
      >
        <span className="[&>svg]:rotate-180">{flechaDerecha}</span>
      </button>
      <button
        type="button"
        className="swiper-button-next"
        aria-label={`Siguiente en ${nombre}`}
        tabIndex={-1}
      >
        {flechaDerecha}
      </button>

      <div className="carrusel-galeria__pie">
        <span className="carrusel-galeria__contador" aria-live="polite">
          <strong className="text-[var(--ink)]">
            {String(indice + 1).padStart(2, '0')}
          </strong>{' '}
          / {String(imagenes.length).padStart(2, '0')} · {nombre}
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--slate-2)] sm:inline">
            Clic para ampliar
          </span>
          <BotonPausa
            pausado={pausado}
            onAlternar={alternarPausa}
            etiqueta={`el carrusel de ${nombre}`}
          />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carrusel de blog (dsm_blog_carousel, efecto coverflow)              */
/* ------------------------------------------------------------------ */

export interface PostCarrusel {
  slug: string
  titulo: string
  href: string
  categorias: string[]
  imagen: string
}

export function CarruselBlog({ posts, leerMas }: { posts: PostCarrusel[]; leerMas: string }) {
  const [pausado, setPausado] = useState(false)
  const reducido = useMovimientoReducido()

  const { ref, instancia } = useSwiper(
    {
      effect: 'coverflow',
      slidesPerView: 1,
      centeredSlides: true,
      loop: posts.length > 3,
      speed: 850,
      grabCursor: true,
      autoplay: reducido
        ? false
        : { delay: 6200, disableOnInteraction: false, pauseOnMouseEnter: true },
      coverflowEffect: { rotate: 0, stretch: 0, depth: 140, modifier: 1.8, slideShadows: false },
      pagination: { el: '.carrusel-blog .swiper-pagination', type: 'progressbar' },
      navigation: {
        nextEl: '.carrusel-blog .swiper-button-next',
        prevEl: '.carrusel-blog .swiper-button-prev',
      },
      keyboard: { enabled: true, onlyInViewport: true },
    },
    ['Navigation', 'Pagination', 'EffectCoverflow', 'Autoplay', 'Keyboard', 'A11y'],
    [posts.length, reducido],
  )

  function alternarPausa() {
    const s = instancia.current
    if (!s) return
    if (s.autoplay.running) {
      s.autoplay.pause()
      setPausado(true)
    } else {
      s.autoplay.start()
      setPausado(false)
    }
  }

  return (
    <div className="carrusel-blog relative min-w-0">
      <div ref={ref} className="swiper">
        <div className="swiper-wrapper">
          {posts.map((post) => (
            <div className="swiper-slide" key={post.slug}>
              <article className="blog-card">
                <a href={post.href} className="blog-card__figura block" tabIndex={-1}>
                  <img
                    src={post.imagen}
                    alt={post.titulo}
                    width={980}
                    height={552}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="blog-card__cuerpo">
                  <ul className="blog-card__cats">
                    {post.categorias.map((categoria) => (
                      <li key={categoria} className="blog-card__cat">
                        {categoria}
                      </li>
                    ))}
                  </ul>
                  <h3 className="blog-card__titulo">
                    <a href={post.href}>{post.titulo}</a>
                  </h3>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="enlace-flecha mt-1 w-fit"
                  >
                    {leerMas} {flechaDerecha}
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="swiper-pagination" />
      </div>

      <button
        type="button"
        className="swiper-button-prev"
        aria-label="Artículo anterior"
        tabIndex={-1}
      >
        <span className="[&>svg]:rotate-180">{flechaDerecha}</span>
      </button>
      <button type="button" className="swiper-button-next" aria-label="Artículo siguiente" tabIndex={-1}>
        {flechaDerecha}
      </button>

      <div className="mt-2 flex items-center justify-end">
        <BotonPausa pausado={pausado} onAlternar={alternarPausa} etiqueta="el carrusel del blog" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carrusel de logos de marcas (marquesina continua)                   */
/* ------------------------------------------------------------------ */

export function CarruselLogos({
  items,
}: {
  items: readonly { src: string; alt: string; ancho: number; alto: number }[]
}) {
  const reducido = useMovimientoReducido()
  const { ref } = useSwiper(
    {
      slidesPerView: 2.2,
      spaceBetween: 12,
      loop: true,
      loopAdditionalSlides: 2,
      speed: 3200,
      allowTouchMove: true,
      grabCursor: true,
      autoplay: reducido
        ? false
        : { delay: 1, disableOnInteraction: false, pauseOnMouseEnter: true },
      a11y: { enabled: true },
      breakpoints: {
        0: { slidesPerView: 2.2, spaceBetween: 10 },
        640: { slidesPerView: 3.4, spaceBetween: 12 },
        1024: { slidesPerView: 5, spaceBetween: 14 },
      },
    },
    ['Autoplay', 'A11y'],
    [reducido],
  )

  const lista = [...items, ...items]

  return (
    <div className="carrusel-logos min-w-0">
      <div ref={ref} className="swiper">
        <div className="swiper-wrapper items-center">
          {lista.map((logo, i) => (
            <div className="swiper-slide" key={`${logo.alt}-${i}`}>
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.ancho}
                height={logo.alto}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
