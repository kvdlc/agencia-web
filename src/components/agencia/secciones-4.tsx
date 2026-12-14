import { useState } from 'react'
import { blog, ctaVentas, herramientas, imagenes, precios } from '~/data/contenido'
import { postsCarrusel, postsLateral } from '~/data/blog'
import { CarruselBlog } from './carruseles'
import { Boton, Eyebrow, Forma, Ola, Revelar, cx } from './comunes'
import { TextoGlitch } from './efectos'

/* ================================================================== */
/* 10 · Precios                                                       */
/* ================================================================== */

export function Precios() {
  const [tab, setTab] = useState<'monthly' | 'yearly'>('monthly')
  const activa = precios.tabs.find((t) => t.id === tab) ?? precios.tabs[0]

  return (
    <section id={precios.id} className="relative overflow-hidden bg-white py-16 md:py-20">
      <Forma color="#f38704" tamano={90} className="left-[22%] top-8 hidden lg:block" />

      <div className="contenedor">
        <div className="mx-auto max-w-[1220px] text-center">
          <p className="text-[17px] font-bold text-black md:text-[20px]">{precios.eyebrow}</p>
          <h2 className="titulo-degradado mt-1 text-[32px] font-bold leading-[1.08] md:text-[46px] lg:text-[50px]">
            {precios.titulo}
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-relaxed text-ag-gris">
            {precios.intro}
          </p>
        </div>

        {/* Selector mensual / anual */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_10px_35px_rgba(20,20,43,0.12)]">
            {precios.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as 'monthly' | 'yearly')}
                aria-pressed={tab === t.id}
                className={cx(
                  'rounded-full px-6 py-3 text-[15px] font-semibold transition',
                  tab === t.id
                    ? 'bg-ag-morado text-white'
                    : 'text-ag-tinta hover:bg-ag-cielo',
                )}
              >
                {t.etiqueta}
              </button>
            ))}
          </div>
          <span className="rounded-md bg-ag-amarillo px-3 py-2 text-[13px] font-bold text-ag-tinta">
            {precios.pista}
          </span>
          <img
            src={imagenes.precios.flecha}
            alt=""
            aria-hidden="true"
            width={52}
            height={40}
            decoding="async"
            className="hidden h-9 w-auto rotate-[160deg] sm:block"
          />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Tarjeta promocional verde con el glitch */}
          <Revelar className="flex flex-col overflow-hidden rounded-[25px] bg-ag-verde p-6 text-white shadow-[0_2px_50px_rgba(0,0,0,0.1)]">
            <h3 className="text-[24px] font-bold leading-tight">
              <TextoGlitch className="glitch--chico">{precios.glitch}</TextoGlitch>
            </h3>
            <p className="mt-4 text-[15px] font-medium leading-snug text-white/90">
              {activa.tarjeta.titulo}
            </p>
            <a
              href={activa.tarjeta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit rounded-lg bg-white px-4 py-2 text-[13px] font-bold text-ag-verde transition hover:bg-ag-morado hover:text-white"
            >
              {activa.tarjeta.boton}
            </a>
            <img
              src={activa.tarjeta.imagen}
              alt=""
              aria-hidden="true"
              width={300}
              height={240}
              decoding="async"
              className="mt-4 h-auto w-full max-w-[220px] self-center rounded-xl object-cover"
            />
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6 opacity-90">
              <img src={imagenes.precios.pincel} alt="" width={40} height={40} className="h-9 w-9" />
              <img src={imagenes.precios.rueda} alt="" width={40} height={40} className="h-9 w-9" />
              <img src={imagenes.precios.cubo} alt="" width={40} height={40} className="h-9 w-9" />
            </div>
          </Revelar>

          {activa.paquetes.map((paquete, i) => (
            <Revelar
              key={paquete.nombre}
              retardo={i * 70}
              className={cx(
                'flex flex-col rounded-[25px] bg-white p-6 shadow-[0_2px_50px_rgba(0,0,0,0.1)]',
                paquete.destacado && 'ring-2 ring-ag-verde shadow-[0_18px_45px_rgba(32,159,137,0.28)]',
              )}
            >
              <h3 className="text-[22px] font-bold leading-tight text-ag-tinta md:text-[24px]">
                {paquete.nombre}
              </h3>
              <p className="mt-1 text-[14px] leading-tight text-ag-gris">{paquete.subtitulo}</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-1">
                <span className="text-[22px] font-semibold text-ag-tinta">$</span>
                <span className="text-[40px] font-extrabold leading-none text-ag-tinta">
                  {paquete.precio}
                </span>
                <span className="text-[14px] text-ag-gris">/ {paquete.periodo}</span>
              </div>

              <a
                href={paquete.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-ag-morado px-4 py-3 text-[15px] font-semibold text-white transition hover:bg-ag-verde"
              >
                Comprar ahora
              </a>

              <p className="mt-6 text-[14px] font-bold text-ag-tinta">
                {activa.id === 'monthly' ? 'El paquete incluye:' : 'El servicio incluye:'}
              </p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {paquete.incluye.map((item) => (
                  <li key={item.titulo} className="flex gap-2 text-[14px] leading-snug text-[#555555]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="mt-[3px] h-4 w-4 flex-none text-ag-verde"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                    <span>
                      <strong className="font-bold text-ag-tinta">{item.titulo}</strong>
                      {item.texto ? ` ${item.texto}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 11 · CTA de ventas                                                 */
/* ================================================================== */

export function CtaVentas() {
  return (
    <section className="relative overflow-hidden bg-ag-cielo pb-24 pt-24 md:pb-28 md:pt-28">
      <Ola posicion="top" color="#ffffff" alto={90} />
      <img
        src={imagenes.precios.fondo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-full w-auto max-w-[78%] object-contain object-bottom opacity-95 md:max-w-[66%]"
      />

      <div className="contenedor relative">
        <div className="max-w-[600px]">
          <Eyebrow linea="izquierda">{ctaVentas.eyebrow}</Eyebrow>
          <h2 className="titulo-degradado mt-2 text-[34px] font-bold leading-[1.05] md:text-[52px] lg:text-[60px]">
            {ctaVentas.titulo}
          </h2>
          <p className="mt-5 max-w-[560px] text-[17px] font-light leading-[1.55] text-ag-gris md:text-[20px]">
            {ctaVentas.parrafo}
          </p>
          <div className="relative mt-9 w-fit">
            <Boton href={ctaVentas.boton.href} tono="morado">
              {ctaVentas.boton.texto}
            </Boton>
            <Forma
              color="#a9f1fc"
              tamano={112}
              className="-bottom-10 left-6 md:left-10"
            />
          </div>
        </div>
        <Forma color="#fbe771" tamano={70} className="left-[2%] top-[38%] hidden md:block" />
      </div>

      <Ola posicion="bottom" color="#000000" alto={80} />
    </section>
  )
}

/* ================================================================== */
/* 12 · Herramientas                                                  */
/* ================================================================== */

export function Herramientas() {
  return (
    <section className="relative overflow-hidden bg-black pb-[110px] pt-20 md:pt-28">
      <Forma color="#fbe771" tamano={90} className="-left-6 top-[38%] hidden md:block" />
      <Forma color="#5956e9" tamano={120} className="-right-10 top-[52%] hidden md:block" />

      <div className="contenedor relative">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-[17px] font-bold text-white md:text-[20px]">{herramientas.eyebrow}</p>
          <h2 className="mt-2 text-[34px] font-bold leading-[1.05] text-ag-menta md:text-[52px] lg:text-[60px]">
            {herramientas.titulo}
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[14px] leading-relaxed text-[#9ca5af] md:text-[16px]">
            {herramientas.intro}
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {herramientas.items.map((item, i) => (
            <Revelar
              como="li"
              key={item.titulo}
              retardo={(i % 4) * 70}
              className="flex h-full flex-col items-center rounded-[15px] bg-ag-carbon px-6 pb-10 pt-12 text-center"
            >
              <img
                src={item.icono}
                alt=""
                aria-hidden="true"
                width={100}
                height={100}
                decoding="async"
                className="h-[86px] w-[86px] object-contain"
              />
              <h3 className="mt-6 text-[18px] font-normal leading-tight text-white/85">
                {item.titulo}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.4] text-[#9ca5af]">{item.texto}</p>
            </Revelar>
          ))}
        </ul>
      </div>

      <Forma color="#a9f1fc" tamano={110} className="bottom-10 left-[4%] hidden md:block" />
      <Ola posicion="bottom" color="#ffffff" alto={90} />
    </section>
  )
}

/* ================================================================== */
/* 13 · Blog                                                          */
/* ================================================================== */

export function Blog() {
  return (
    <section id={blog.id} className="relative bg-white py-16 md:py-20">
      <div className="contenedor">
        <Eyebrow linea="izquierda">{blog.eyebrow}</Eyebrow>
        <h2 className="titulo-degradado mt-1 text-[34px] font-bold leading-[1.06] md:text-[52px] lg:text-[60px]">
          {blog.titulo}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <CarruselBlog posts={postsCarrusel} leerMas={blog.leerMas} />

          <aside className="rounded-[15px] bg-white p-4 shadow-[0_2px_50px_rgba(0,0,0,0.1)]">
            <ul className="divide-y divide-black/[0.07]">
              {postsLateral.map((post) => (
                <li key={post.slug} className="py-4 first:pt-1 last:pb-1">
                  <a href={post.href} className="flex gap-4 transition hover:opacity-85">
                    <img
                      src={post.imagen}
                      alt={post.titulo}
                      width={100}
                      height={100}
                      decoding="async"
                      className="h-[100px] w-[100px] flex-none rounded-[12px] object-cover"
                    />
                    <span className="flex flex-col gap-2">
                      <span className="text-[15px] font-bold leading-snug text-ag-morado md:text-[16px]">
                        {post.titulo}
                      </span>
                      <span className="text-[12px] font-semibold text-ag-verde">
                        {post.categorias.join(', ')}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
