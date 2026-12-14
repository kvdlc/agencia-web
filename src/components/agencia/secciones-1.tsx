import { galeriasPortafolio, hero, imagenes, logos, nivel, servicios, sitio, ventas } from '~/data/contenido'
import { CarruselLogos } from './carruseles'
import {
  Boton,
  Etiqueta,
  Glow,
  IconoCohete,
  IconoFlecha,
  Pill,
  Rejilla,
  Revelar,
  cx,
} from './comunes'
import { Contador, Particulas, TarjetaTilt } from './tech'

export const TOTAL_PIEZAS = galeriasPortafolio.reduce((suma, g) => suma + g.imagenes.length, 0)

/* ================================================================== */
/* 0 · Hero                                                           */
/* ================================================================== */

export function Hero() {
  const corte = hero.titularAntes.lastIndexOf(' ')
  const lineaUno = hero.titularAntes.slice(0, corte)
  const lineaDos = hero.titularAntes.slice(corte + 1)

  return (
    <section id="inicio" className="seccion seccion--oscura hero">
      <div className="mesh" aria-hidden="true">
        <span className="mesh__blob mesh__blob--violeta" />
        <span className="mesh__blob mesh__blob--menta" />
      </div>
      <Particulas densidad={32} />
      <Rejilla />

      <div className="contenedor">
        <div className="hero__grid">
          <div className="zona-relativa">
            <Pill>{hero.eyebrow}</Pill>

            <h1 className="t-display hero__titulo">
              <span className="linea-mask" style={{ '--d': '90ms' } as React.CSSProperties}>
                <span>{lineaUno}</span>
              </span>{' '}
              <span className="linea-mask" style={{ '--d': '230ms' } as React.CSSProperties}>
                <span>
                  {lineaDos}{' '}
                  <span className="notacion hero__nota">
                    <svg viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M18,26 C70,8 220,4 296,18 C312,22 310,86 300,98 C240,112 92,116 22,104 C6,100 4,36 18,26" />
                    </svg>
                    {hero.titularNota}
                  </span>
                </span>
              </span>
            </h1>

            <p className="t-lead hero__parrafo">{hero.parrafo}</p>

            <div className="hero__acciones">
              <Boton
                href={hero.boton.href}
                tono="primario"
                icono={<IconoCohete className="h-[18px] w-[18px]" />}
              >
                {hero.boton.texto}
              </Boton>
              <Boton href="#portafolio" tono="secundario" icono={<IconoFlecha className="h-4 w-4" />}>
                Ver portafolio
              </Boton>
            </div>

            <div className="hero__stats">
              <div>
                <p className="stat__valor">
                  <Contador valor={10} sufijo="+" />
                </p>
                <p className="stat__texto">Años de experiencia</p>
              </div>
              <div>
                <p className="stat__valor">
                  <Contador valor={TOTAL_PIEZAS} />
                </p>
                <p className="stat__texto">Piezas de portafolio</p>
              </div>
              <div>
                <p className="stat__valor">
                  <Contador valor={sitio.paises.length} />
                </p>
                <p className="stat__texto">Países atendidos</p>
              </div>
            </div>

            <p className="scroll-hint">
              <span className="scroll-hint__linea" aria-hidden="true" />
              Desliza para explorar
            </p>
          </div>

          <div className="hero__visual">
            <span className="hero__aura" aria-hidden="true" />
            <span className="hero__orbita" aria-hidden="true" />
            <img
              src={imagenes.hero}
              alt="Ilustración 3D de herramientas de diseño y una isla flotante"
              width={600}
              height={831}
              fetchPriority="high"
              className="hero__imagen"
            />
            <img
              src={imagenes.heroFlecha}
              alt=""
              width={75}
              height={65}
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="hero__flecha"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 1 · Servicios                                                      */
/* ================================================================== */

export function Servicios() {
  return (
    <section id={servicios.id} className="seccion seccion--oscura">
      <Rejilla />
      <Glow color="violeta" tamano={520} className="-right-40 top-24" />
      <Glow color="menta" tamano={420} className="-left-32 bottom-10" />

      <div className="contenedor zona-relativa">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <Etiqueta numero="01" texto="Servicios" />
            <h2 className="t-h2 mt-5 max-w-[15ch] text-white balancear">{servicios.titulo}</h2>
          </div>
          <div className="lg:pb-2">
            <p className="t-mono text-[10px] text-[var(--mint-2)]">{servicios.eyebrow}</p>
            <p className="t-lead mt-3 max-w-[42ch]">{servicios.intro}</p>
          </div>
        </div>

        <ul className="bento mt-12 md:mt-16">
          {servicios.items.map((item, i) => (
            <Revelar
              como="li"
              key={item.titulo}
              retardo={(i % 3) * 80}
              className={cx('bento__item', i === 5 && 'bento__item--ancho')}
            >
              <TarjetaTilt
                intensidad={4}
                className={cx(
                  'bento-card glass borde-luz h-full',
                  i === 5 && 'bento-card--ancho',
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="bento__num">{String(i + 1).padStart(2, '0')}</span>
                  <IconoFlecha className="h-4 w-4 text-white/25" />
                </div>

                <div className="bento__figura">
                  <img
                    src={item.imagen}
                    alt={item.alt}
                    width={397}
                    height={397}
                    loading="lazy"
                    decoding="async"
                    className="bento__imagen"
                  />
                </div>

                <div>
                  <h3 className="bento__titulo">{item.titulo}</h3>
                  <p className="bento__texto">{item.texto}</p>
                </div>
              </TarjetaTilt>
            </Revelar>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 2 · Nivel                                                          */
/* ================================================================== */

export function Nivel() {
  return (
    <section className="seccion seccion--clara">
      <div className="contenedor">
        <div className="panel-tec panel-tec--claro">
          <span className="panel-tec__num" aria-hidden="true">
            02
          </span>
          <img
            src={imagenes.nube}
            alt=""
            aria-hidden="true"
            width={200}
            height={125}
            loading="lazy"
            className="absolute -top-14 right-[5%] h-[72px] w-auto opacity-90 md:h-[92px]"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <Etiqueta numero="02" texto={nivel.eyebrow} />
              <h2 className="t-h2 mt-5 text-[var(--ink)]">
                {nivel.titulo.map((linea, i) => (
                  <span
                    key={linea}
                    className={cx('linea-mask', i === 2 && 'texto-grad-oscuro')}
                    style={{ '--d': `${120 + i * 90}ms` } as React.CSSProperties}
                  >
                    <span>{linea}</span>
                  </span>
                ))}
              </h2>
              <Boton href={nivel.boton.href} tono="claro" className="mt-8">
                {nivel.boton.texto}
              </Boton>
            </div>

            <div className="marco-tec">
              <div className="marco-tec__barra">
                <span className="marco-tec__punto" />
                <span className="marco-tec__punto" />
                <span className="marco-tec__punto marco-tec__punto--menta" />
                <span className="marco-tec__etiqueta">blis / growth</span>
              </div>
              <div className="marco-tec__cuerpo p-4 md:p-8">
                <div className="fondo-puntos text-[var(--violet)]" aria-hidden="true" />
                <img
                  src={imagenes.nivel}
                  alt="Persona subiendo una gráfica de crecimiento con un trofeo"
                  width={615}
                  height={560}
                  loading="lazy"
                  decoding="async"
                  className="relative h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 3 · Ventas                                                         */
/* ================================================================== */

export function Ventas() {
  return (
    <section className="seccion seccion--clara">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Etiqueta numero="03" texto={ventas.eyebrow} />
          <h2 className="t-h2 mt-5 max-w-[14ch] text-[var(--ink)] balancear">{ventas.titulo}</h2>
          <p className="t-lead mt-6 max-w-[52ch]">{ventas.parrafo}</p>
          <Boton href={ventas.boton.href} tono="violeta" className="mt-8">
            {ventas.boton.texto}
          </Boton>
        </div>

        <div className="relative mx-auto w-full max-w-[600px]">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[var(--ink)] p-6 pb-0 shadow-[0_50px_100px_-50px_rgba(10,10,18,0.8)] md:p-10 md:pb-0">
            <div className="fondo-puntos text-white" aria-hidden="true" />
            <div className="relative z-10 flex items-end justify-center gap-3 md:gap-5">
              <img
                src={imagenes.ventas.movil1}
                alt="Panel financiero móvil con balance y fondos"
                width={394}
                height={730}
                loading="lazy"
                decoding="async"
                className="h-auto w-[38%] max-w-[220px] drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)]"
              />
              <img
                src={imagenes.ventas.movil2}
                alt="Aplicación móvil con gráficas de ingresos"
                width={333}
                height={619}
                loading="lazy"
                decoding="async"
                className="h-auto w-[30%] max-w-[180px] translate-y-6 drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)]"
              />
              <img
                src={imagenes.ventas.movil3}
                alt="Tercera vista de la aplicación móvil"
                width={273}
                height={506}
                loading="lazy"
                decoding="async"
                className="hidden h-auto w-[22%] max-w-[140px] translate-y-10 drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)] sm:block"
              />
            </div>
          </div>

          <img
            src={imagenes.ventas.grafico}
            alt=""
            aria-hidden="true"
            width={300}
            height={189}
            loading="lazy"
            decoding="async"
            className="absolute -bottom-6 -left-4 hidden h-auto w-[190px] drop-shadow-[0_18px_30px_rgba(10,10,18,0.25)] sm:block lg:-left-10"
          />
          <img
            src={imagenes.ventas.campana}
            alt=""
            aria-hidden="true"
            width={175}
            height={175}
            loading="lazy"
            decoding="async"
            className="absolute -right-4 -top-8 hidden h-[86px] w-auto drop-shadow-[0_18px_30px_rgba(10,10,18,0.2)] lg:block"
          />
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 4 · Logos                                                          */
/* ================================================================== */

export function Logos() {
  return (
    <section className="seccion seccion--oscura seccion--logotipos">
      <div className="contenedor zona-relativa">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="etiqueta">
            <span className="etiqueta__num">04</span>
            <span className="etiqueta__linea" aria-hidden="true" />
            <span>{logos.eyebrow}</span>
          </p>
          <p className="t-mono text-[9px] text-white/45">Marcas que confían en Blis</p>
        </div>
      </div>
      <div className="logos-franja mt-6">
        <div className="logos-franja__interior">
          <CarruselLogos items={logos.items} />
        </div>
      </div>
    </section>
  )
}
