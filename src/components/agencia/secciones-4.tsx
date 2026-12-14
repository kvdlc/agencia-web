import { useState } from 'react'
import { blog, ctaVentas, herramientas, imagenes, precios } from '~/data/contenido'
import { postsCarrusel, postsLateral } from '~/data/blog'
import { CarruselBlog } from './carruseles'
import {
  Boton,
  Etiqueta,
  Glow,
  IconoCheck,
  IconoFlecha,
  Pill,
  Rejilla,
  Revelar,
  cx,
} from './comunes'
import { TextoGlitch } from './efectos'
import { TarjetaTilt } from './tech'

/* ================================================================== */
/* 10 · Precios                                                       */
/* ================================================================== */

export function Precios() {
  const [tab, setTab] = useState<'monthly' | 'yearly'>('monthly')
  const activa = precios.tabs.find((t) => t.id === tab) ?? precios.tabs[0]

  return (
    <section id={precios.id} className="seccion seccion--oscura">
      <Rejilla />
      <Glow color="violeta" tamano={560} className="-left-44 top-16" />
      <Glow color="menta" tamano={480} className="-right-40 bottom-12" />

      <div className="contenedor zona-relativa">
        <div className="mx-auto max-w-[840px] text-center">
          <Etiqueta numero="10" texto="Precios" className="justify-center" />
          <p className="t-mono mt-5 text-[10px] text-[var(--mint-2)]">{precios.eyebrow}</p>
          <h2 className="t-h2 mt-4 text-white balancear">{precios.titulo}</h2>
          <p className="t-lead mx-auto mt-4 max-w-[58ch]">{precios.intro}</p>
        </div>

        {/* Selector de catálogo */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <div className="toggle" role="group" aria-label="Tipo de paquete">
            {precios.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as 'monthly' | 'yearly')}
                aria-pressed={tab === t.id}
                className="toggle__opcion"
              >
                {t.etiqueta}
              </button>
            ))}
          </div>
          <Pill>{precios.pista}</Pill>
          <img
            src={imagenes.precios.flecha}
            alt=""
            aria-hidden="true"
            width={52}
            height={40}
            loading="lazy"
            decoding="async"
            className="hidden h-9 w-auto rotate-[160deg] opacity-70 sm:block"
          />
        </div>

        {/* Tarjeta promocional */}
        <Revelar className="mt-10">
          <TarjetaTilt intensidad={2} className="glass borde-luz overflow-hidden">
            <div className="grid items-center gap-8 p-6 md:p-9 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="t-mono text-[9px] text-[var(--mint-2)]">Cotización a medida</p>
                <h3 className="t-h3 mt-3 max-w-[22ch] text-white">
                  <TextoGlitch className="glitch--chico">{precios.glitch}</TextoGlitch>
                </h3>
                <p className="mt-3 max-w-[42ch] text-[0.9rem] leading-relaxed text-white/60">
                  {activa.tarjeta.titulo}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Boton
                    href={activa.tarjeta.href}
                    externo
                    tono="secundario"
                    variante="chico"
                    icono={<IconoFlecha className="h-4 w-4" />}
                  >
                    {activa.tarjeta.boton}
                  </Boton>
                  <div className="flex items-center gap-2 opacity-80">
                    <img
                      src={imagenes.precios.pincel}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-8 w-8"
                    />
                    <img
                      src={imagenes.precios.rueda}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-8 w-8"
                    />
                    <img
                      src={imagenes.precios.cubo}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-8 w-8"
                    />
                  </div>
                </div>
              </div>

              <div className="relative">
                <span className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(93,79,224,0.4),transparent_65%)] blur-2xl" />
                <img
                  src={activa.tarjeta.imagen}
                  alt=""
                  aria-hidden="true"
                  width={300}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="relative mx-auto h-auto w-full max-w-[280px] rounded-2xl object-cover"
                />
              </div>
            </div>
          </TarjetaTilt>
        </Revelar>

        <div className="mt-6 grid gap-5 pt-4 md:grid-cols-2 lg:grid-cols-3">
          {activa.paquetes.map((paquete, i) => (
            <Revelar
              key={paquete.nombre}
              retardo={i * 80}
              className={cx('h-full', paquete.destacado && 'lg:z-10')}
            >
              <TarjetaTilt
                intensidad={3}
                className={cx(
                  'precio glass h-full',
                  paquete.destacado && 'precio--destacado',
                )}
              >
                {paquete.destacado && <span className="precio__badge">Más elegido</span>}

                <h3 className="precio__nombre">{paquete.nombre}</h3>
                <p className="precio__sub">{paquete.subtitulo}</p>

                <div className="precio__valor">
                  <span className="precio__moneda">$</span>
                  <span className="precio__cifra">{paquete.precio}</span>
                  <span className="precio__periodo">/ {paquete.periodo}</span>
                </div>

                <a
                  href={paquete.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cx(
                    'btn-tech mt-5 w-full',
                    paquete.destacado ? 'btn-tech--primario' : 'btn-tech--secundario',
                  )}
                >
                  <span>Comprar ahora</span>
                  <IconoFlecha className="h-4 w-4" />
                </a>

                <p className="precio__incluye">
                  {activa.id === 'monthly' ? 'El paquete incluye:' : 'El servicio incluye:'}
                </p>
                <ul className="precio__lista">
                  {paquete.incluye.map((item) => (
                    <li key={item.titulo}>
                      <span className="precio__check" aria-hidden="true">
                        <IconoCheck className="h-2.5 w-2.5" />
                      </span>
                      <span>
                        <strong>{item.titulo}</strong>
                        {item.texto ? ` ${item.texto}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </TarjetaTilt>
            </Revelar>
          ))}
        </div>

        <p className="t-mono mt-8 text-center text-[9px] leading-relaxed text-white/30">
          Precios en USD · cotización final según alcance del proyecto
        </p>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 11 · CTA de ventas                                                 */
/* ================================================================== */

export function CtaVentas() {
  return (
    <section className="seccion seccion--oscura relative overflow-hidden">
      <img
        src={imagenes.precios.fondo}
        alt=""
        aria-hidden="true"
        width={876}
        height={891}
        loading="lazy"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[70%] object-contain object-right opacity-70 [mask-image:linear-gradient(90deg,transparent,#000_28%)]"
      />
      <div className="mesh" aria-hidden="true">
        <span className="mesh__blob mesh__blob--violeta opacity-40" />
      </div>

      <div className="contenedor zona-relativa">
        <div className="max-w-[720px]">
          <Etiqueta numero="11" texto={ctaVentas.eyebrow} />
          <h2 className="t-h2 mt-5 text-white balancear">{ctaVentas.titulo}</h2>
          <p className="t-lead mt-5 max-w-[54ch]">{ctaVentas.parrafo}</p>
          <Boton href={ctaVentas.boton.href} tono="primario" className="mt-8">
            {ctaVentas.boton.texto}
          </Boton>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 12 · Herramientas                                                  */
/* ================================================================== */

export function Herramientas() {
  return (
    <section className="seccion seccion--oscura">
      <Rejilla />
      <div className="contenedor zona-relativa">
        <div className="mx-auto max-w-[840px] text-center">
          <Etiqueta numero="12" texto="Herramientas" className="justify-center" />
          <p className="t-mono mt-5 text-[10px] text-[var(--mint-2)]">{herramientas.eyebrow}</p>
          <h2 className="t-h2 mt-4 text-white balancear">{herramientas.titulo}</h2>
          <p className="t-lead mx-auto mt-4 max-w-[62ch]">{herramientas.intro}</p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {herramientas.items.map((item, i) => (
            <Revelar como="li" key={item.titulo} retardo={(i % 4) * 70} className="h-full">
              <TarjetaTilt
                intensidad={5}
                className="glass borde-luz flex h-full flex-col items-center px-3 pb-6 pt-6 text-center sm:px-5 sm:pb-8 sm:pt-8"
              >
                <div className="relative mb-5">
                  <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(93,79,224,0.35),transparent_70%)] blur-xl" />
                  <img
                    src={item.icono}
                    alt=""
                    aria-hidden="true"
                    width={100}
                    height={100}
                    loading="lazy"
                    decoding="async"
                    className="relative h-[56px] w-[56px] object-contain transition-transform duration-500 hover:scale-105 sm:h-[74px] sm:w-[74px]"
                  />
                </div>
                <h3 className="text-[0.82rem] font-semibold leading-snug text-white/90 sm:text-[0.98rem]">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-white/50 sm:text-[0.78rem]">{item.texto}</p>
              </TarjetaTilt>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 13 · Blog                                                          */
/* ================================================================== */

export function Blog() {
  return (
    <section id={blog.id} className="seccion seccion--clara">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Etiqueta numero="13" texto={blog.eyebrow} />
            <h2 className="t-h2 mt-5 max-w-[20ch] text-[var(--ink)] balancear">{blog.titulo}</h2>
          </div>
          <Pill claro className="mb-2">
            Ideas para vender mejor
          </Pill>
        </div>

        <div className="blog__grid mt-10">
          <CarruselBlog posts={postsCarrusel} leerMas={blog.leerMas} />

          <aside className="blog__aside glass-claro">
            <p className="t-mono px-1 pb-2 pt-3 text-[9px] text-[var(--slate-2)]">
              También te puede interesar
            </p>
            <ul>
              {postsLateral.map((post) => (
                <li key={post.slug} className="blog__item">
                  <a href={post.href} className="blog__enlace">
                    <span className="blog__miniatura">
                      <img
                        src={post.imagen}
                        alt=""
                        width={100}
                        height={100}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span>
                      <span className="blog__titulo-mini">{post.titulo}</span>
                      <span className="blog__cat">{post.categorias.join(' · ')}</span>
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
