import { useCallback, useState } from 'react'
import { galeriasPortafolio, portafolio, testimonios } from '~/data/contenido'
import { CarruselGaleria } from './carruseles'
import { Lightbox, type DatosLightbox } from './lightbox'
import { Etiqueta, Glow, Pill, Revelar, cx } from './comunes'
import { TextoGlitch } from './efectos'
import { TarjetaTilt } from './tech'

/* ================================================================== */
/* 8 · Portafolio                                                     */
/* ================================================================== */

export function Portafolio() {
  const [activa, setActiva] = useState(0)
  const [lightbox, setLightbox] = useState<DatosLightbox | null>(null)

  const abrir = useCallback((indice: number, rect: DOMRect) => {
    const marca = portafolio.marcas[activa]
    const galeria = galeriasPortafolio[activa]
    if (!marca || !galeria) return
    setLightbox({ imagenes: galeria.imagenes, nombre: marca.nombre, indice, rect })
  }, [activa])

  const cerrar = useCallback(() => setLightbox(null), [])
  const cambiar = useCallback((indice: number) => {
    setLightbox((actual) => (actual ? { ...actual, indice } : actual))
  }, [])

  return (
    <section id={portafolio.id} className="seccion seccion--clara">
      <Glow color="violeta" tamano={520} className="-right-44 top-24" />
      <div className="contenedor zona-relativa">
        <div className="portafolio__cabecera">
          <div>
            <Etiqueta numero="08" texto="Portafolio" />
            <h2 className="t-display mt-4 text-[var(--ink)]">
              <TextoGlitch>{portafolio.titulo}</TextoGlitch>
            </h2>
            <p className="t-lead mt-4 max-w-[46ch]">
              Cuatro universos de marca, cuatro identidades que se sienten antes de leerse.
            </p>
          </div>

          <Pill claro className="mb-2">
            {galeriasPortafolio.reduce((suma, g) => suma + g.imagenes.length, 0)} piezas originales
          </Pill>
        </div>

        <div className="portafolio__tabs mt-10" role="tablist" aria-label="Marcas del portafolio">
          {portafolio.marcas.map((marca, i) => (
            <button
              key={marca.nombre}
              type="button"
              role="tab"
              id={`tab-marca-${i}`}
              aria-selected={activa === i}
              aria-controls={`panel-marca-${i}`}
              className="tab"
              onClick={() => setActiva(i)}
            >
              <span className="tab__num">{String(i + 1).padStart(2, '0')}</span>
              {marca.nombre}
            </button>
          ))}
        </div>

        {/* Las cuatro galerías se renderizan (y se conservan) siempre; solo se
            muestra la pestaña activa. Los carruseles se inicializan al activarse. */}
        {portafolio.marcas.map((marca, i) => {
          const galeria = galeriasPortafolio[i]
          if (!galeria) return null
          return (
            <div
              key={marca.nombre}
              id={`panel-marca-${i}`}
              role="tabpanel"
              aria-labelledby={`tab-marca-${i}`}
              hidden={activa !== i}
              className="panel-marca mt-10"
            >
              <div className="panel-marca__ficha">
                <div
                  className="flip"
                  tabIndex={0}
                  role="group"
                  aria-label={`${marca.nombre}: ver descripción de la marca`}
                >
                  <div className="flip__interior">
                    <div className="flip__cara">
                      <img
                        src={marca.portada}
                        alt={`Portada de ${marca.nombre}`}
                        width={350}
                        height={350}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flip__cara flip__cara--atras relative">
                      <img
                        src={marca.manual}
                        alt=""
                        aria-hidden="true"
                        width={350}
                        height={350}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <span className="relative">
                        <span className="t-mono block text-[9px] text-[var(--mint-2)]">
                          Manual de marca
                        </span>
                        <p className="mt-2 text-[13px] font-medium leading-snug text-white/90">
                          {marca.descripcion}
                        </p>
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="panel-marca__nombre">{marca.nombre}</h3>
                  <p className="panel-marca__desc mt-2">{marca.descripcion}</p>
                  <div className="panel-marca__meta mt-4">
                    <span className="chip">{galeria.imagenes.length} piezas</span>
                    <span className="chip">Identidad visual</span>
                    <span className="chip">Blis Corp</span>
                  </div>
                </div>
              </div>

              <div className="galeria-marco">
                <div className="mb-4 flex items-center justify-between gap-4 px-1">
                  <p className="t-mono text-[9px] text-[var(--slate-2)]">
                    Galería · {marca.nombre}
                  </p>
                  <p className="t-mono text-[9px] text-[var(--violet)]">Click para ampliar</p>
                </div>
                <CarruselGaleria
                  imagenes={galeria.imagenes}
                  nombre={marca.nombre}
                  id={marca.carpeta}
                  activo={activa === i}
                  onAbrir={abrir}
                />
              </div>
            </div>
          )
        })}
      </div>

      {lightbox && <Lightbox datos={lightbox} onCerrar={cerrar} onCambiar={cambiar} />}
    </section>
  )
}

/* ================================================================== */
/* 9 · Testimonios                                                    */
/* ================================================================== */

export function Testimonios() {
  const morados = testimonios.items.filter((t) => t.tono === 'morado')
  const verdes = testimonios.items.filter((t) => t.tono === 'verde')

  return (
    <section className="seccion seccion--clara">
      <div className="contenedor">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Etiqueta numero="09" texto={testimonios.eyebrow} />
            <h2 className="t-h2 mt-5 max-w-[18ch] text-[var(--ink)] balancear">
              {testimonios.titulo}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <span className="chip">Resultados reales</span>
            <span className="chip">6 casos</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {morados.map((testimonio, i) => (
            <Revelar key={testimonio.nombre} retardo={i * 70} className="h-full">
              <TarjetaTilt intensidad={3} className="testimonio testimonio--violeta h-full">
                <p className="testimonio__texto">{testimonio.texto}</p>
                <div className="testimonio__pie">
                  <img
                    src={testimonio.foto}
                    alt={testimonio.nombre}
                    width={60}
                    height={60}
                    loading="lazy"
                    decoding="async"
                    className="testimonio__foto"
                  />
                  <div>
                    <p className="testimonio__nombre">{testimonio.nombre}</p>
                    <p className="testimonio__empresa">{testimonio.empresa}</p>
                  </div>
                </div>
              </TarjetaTilt>
            </Revelar>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {verdes.map((testimonio, i) => (
            <Revelar key={testimonio.nombre} retardo={i * 90} className="h-full">
              <TarjetaTilt intensidad={3} className="testimonio testimonio--menta h-full">
                <p className="testimonio__texto">{testimonio.texto}</p>
                <div className="testimonio__pie">
                  <img
                    src={testimonio.foto}
                    alt={testimonio.nombre}
                    width={60}
                    height={60}
                    loading="lazy"
                    decoding="async"
                    className={cx(
                      'testimonio__foto',
                      testimonio.nombre === 'Alejandro Vargas' && 'object-top',
                    )}
                  />
                  <div>
                    <p className="testimonio__nombre">{testimonio.nombre}</p>
                    <p className="testimonio__empresa">{testimonio.empresa}</p>
                  </div>
                </div>
              </TarjetaTilt>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
