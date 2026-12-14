import { useEffect, useRef } from 'react'
import Swiper from 'swiper'
import { A11y, Autoplay, EffectCoverflow, Keyboard, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

function useSwiper(
  opciones: ConstructorParameters<typeof Swiper>[1],
  deps: unknown[] = [],
): React.RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    const instancia = new Swiper(nodo, opciones)
    return () => {
      instancia.destroy(true, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

/* ------------------------------------------------------------------ */
/* Carrusel de imágenes de portafolio (dsm_image_carousel)             */
/* ------------------------------------------------------------------ */

export function CarruselGaleria({
  imagenes,
  nombre,
  id,
}: {
  imagenes: string[]
  nombre: string
  id: string
}) {
  const ref = useSwiper(
    {
      modules: [Navigation, Keyboard, A11y],
      slidesPerView: 2,
      spaceBetween: 5,
      centeredSlides: true,
      loop: imagenes.length > 4,
      speed: 2000,
      grabCursor: true,
      keyboard: { enabled: true },
      navigation: {
        nextEl: `.carrusel-galeria-${id} .swiper-button-next`,
        prevEl: `.carrusel-galeria-${id} .swiper-button-prev`,
      },
      a11y: { enabled: true },
      breakpoints: {
        0: { slidesPerView: 1.4, centeredSlides: true },
        640: { slidesPerView: 2.2, centeredSlides: true },
        1024: { slidesPerView: 3.2, centeredSlides: true },
      },
    },
    [id, imagenes.length],
  )

  return (
    <div className={`carrusel-galeria carrusel-galeria-${id} relative min-w-0`}>
      <div ref={ref} className="swiper">
        <div className="swiper-wrapper">
          {imagenes.map((src, i) => (
            <div className="swiper-slide" key={src}>
              <img
                src={src}
                alt={`${nombre} · pieza ${i + 1} de ${imagenes.length}`}
                decoding="async"
                width={480}
                height={210}
              />
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="swiper-button-prev"
        aria-label={`Anterior en ${nombre}`}
        tabIndex={-1}
      />
      <button
        type="button"
        className="swiper-button-next"
        aria-label={`Siguiente en ${nombre}`}
        tabIndex={-1}
      />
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
  const ref = useSwiper({
    modules: [Navigation, Pagination, EffectCoverflow, Autoplay, Keyboard, A11y],
    effect: 'coverflow',
    slidesPerView: 1,
    centeredSlides: true,
    loop: posts.length > 3,
    speed: 900,
    grabCursor: true,
    autoplay: { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
    coverflowEffect: { rotate: 0, stretch: 0, depth: 120, modifier: 1.6, slideShadows: true },
    pagination: { el: '.carrusel-blog .swiper-pagination', type: 'progressbar' },
    navigation: {
      nextEl: '.carrusel-blog .swiper-button-next',
      prevEl: '.carrusel-blog .swiper-button-prev',
    },
    keyboard: { enabled: true },
  })

  return (
    <div className="carrusel-blog relative min-w-0 pb-8">
      <div ref={ref} className="swiper">
        <div className="swiper-wrapper">
          {posts.map((post) => (
            <div className="swiper-slide" key={post.slug}>
              <article className="overflow-hidden rounded-[26px] bg-white shadow-[0_2px_50px_rgba(0,0,0,0.1)]">
                <a href={post.href} className="block">
                  <img
                    src={post.imagen}
                    alt={post.titulo}
                    width={980}
                    height={400}
                    decoding="async"
                    className="h-[400px] w-full object-cover"
                  />
                </a>
                <div className="flex flex-col gap-3 p-6">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-ag-verde">
                    {post.categorias.map((categoria) => (
                      <li key={categoria}>{categoria}</li>
                    ))}
                  </ul>
                  <h3 className="text-[22px] font-bold leading-tight text-ag-morado">
                    <a href={post.href} className="transition hover:opacity-80">
                      {post.titulo}
                    </a>
                  </h3>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit rounded-lg bg-ag-verde px-5 py-2 text-sm font-semibold text-white transition hover:bg-ag-morado"
                  >
                    {leerMas}
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="swiper-pagination" />
      </div>
      <button type="button" className="swiper-button-prev" aria-label="Artículo anterior" tabIndex={-1} />
      <button type="button" className="swiper-button-next" aria-label="Artículo siguiente" tabIndex={-1} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Carrusel de logos de marcas                                         */
/* ------------------------------------------------------------------ */

export function CarruselLogos({
  items,
}: {
  items: readonly { src: string; alt: string; ancho: number; alto: number }[]
}) {
  const ref = useSwiper({
    modules: [Autoplay, A11y],
    slidesPerView: 3,
    spaceBetween: 24,
    loop: true,
    speed: 700,
    autoplay: { delay: 3200, disableOnInteraction: false },
    breakpoints: {
      0: { slidesPerView: 2.2, spaceBetween: 18 },
      640: { slidesPerView: 3, spaceBetween: 20 },
      1024: { slidesPerView: 5, spaceBetween: 24 },
    },
  })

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
                decoding="async"
                className="h-auto max-h-[46px] w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
