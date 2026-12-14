import { aportar, imagenes, nosotros, pasos } from '~/data/contenido'
import { Boton, Etiqueta, Glow, IconoFlecha, Rejilla, Revelar, cx } from './comunes'
import { Contador, TarjetaTilt } from './tech'
import { TextoTyping } from './efectos'

/* ================================================================== */
/* 5 · Aportar                                                        */
/* ================================================================== */

export function Aportar() {
  return (
    <section id={aportar.id} className="seccion seccion--clara">
      <Glow color="menta" tamano={460} className="-left-40 top-1/3" />
      <Glow color="violeta" tamano={420} className="-right-32 bottom-0" />

      <img
        src={imagenes.nube}
        alt=""
        aria-hidden="true"
        width={200}
        height={125}
        loading="lazy"
        className="absolute left-[8%] top-24 h-[54px] w-auto opacity-70 md:h-[76px]"
      />
      <img
        src={imagenes.nube}
        alt=""
        aria-hidden="true"
        width={200}
        height={125}
        loading="lazy"
        className="absolute right-[7%] top-[38%] hidden h-[62px] w-auto opacity-60 md:block"
      />

      <div className="contenedor zona-relativa">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <Etiqueta numero="05" texto="Aportar" />
            <p className="t-mono mt-5 max-w-[30ch] text-[10px] leading-relaxed text-[var(--violet)]">
              {aportar.eyebrow}
            </p>
          </div>
          <h2 className="t-h2 max-w-[18ch] text-[var(--ink)] lg:justify-self-end lg:text-right balancear">
            {aportar.titulo}
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:mt-10 lg:grid-cols-[240px_minmax(0,1fr)_240px] lg:gap-6">
          <Revelar className="order-2 mx-auto w-full max-w-[260px] lg:order-1">
            <TarjetaAporte tarjeta={aportar.tarjetas[0]} />
          </Revelar>

          <div className="relative order-1 lg:order-2">
            <span className="hero__orbita" aria-hidden="true" />
            <img
              src={imagenes.aportar.centro}
              alt="Equipo diseñando una interfaz web con gráficas"
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="relative z-10 mx-auto h-auto w-full max-w-[620px] drop-shadow-[0_40px_60px_rgba(10,10,18,0.18)]"
            />
            <img
              src={imagenes.aportar.esfera}
              alt=""
              aria-hidden="true"
              width={210}
              height={210}
              loading="lazy"
              decoding="async"
              className="absolute right-[4%] top-0 z-20 hidden h-[118px] w-auto lg:block"
            />
          </div>

          <Revelar className="order-3 mx-auto w-full max-w-[260px]" retardo={120}>
            <TarjetaAporte tarjeta={aportar.tarjetas[1]} />
          </Revelar>
        </div>
      </div>
    </section>
  )
}

function TarjetaAporte({ tarjeta }: { tarjeta: (typeof aportar.tarjetas)[number] }) {
  const izquierda = tarjeta.posicion === 'izquierda'
  return (
    <div className="relative pt-12">
      <img
        src={tarjeta.imagen}
        alt={tarjeta.alt}
        width={210}
        height={175}
        loading="lazy"
        decoding="async"
        className={cx(
          'absolute z-10 h-[82px] w-auto drop-shadow-[0_18px_24px_rgba(10,10,18,0.2)]',
          izquierda ? 'left-4 top-0 -rotate-6' : 'right-4 top-1 rotate-3',
        )}
      />
      <TarjetaTilt className="glass-claro borde-luz-claro px-6 pb-7 pt-12 text-center">
        <h3 className="t-h3 text-[var(--ink)]">{tarjeta.titulo}</h3>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--slate)]">{tarjeta.texto}</p>
      </TarjetaTilt>
    </div>
  )
}

/* ================================================================== */
/* 6 · Nosotros                                                       */
/* ================================================================== */

export function Nosotros() {
  return (
    <section id={nosotros.id} className="seccion seccion--clara">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <Etiqueta numero="06" texto={nosotros.eyebrow} />
          <h2 className="t-h2 mt-5 max-w-[15ch] text-[var(--ink)] balancear">{nosotros.titulo}</h2>
          <p className="t-lead mt-6 max-w-[50ch]">{nosotros.parrafo}</p>
          <Boton href={nosotros.boton.href} tono="claro" className="mt-8">
            {nosotros.boton.texto}
          </Boton>

          <div className="mt-10 flex items-center gap-6">
            <p className="stat__valor text-[var(--ink)]">
              <Contador valor={10} sufijo="+" />
            </p>
            <p className="t-mono max-w-[16ch] text-[9px] leading-relaxed text-[var(--slate-2)]">
              Años creando marcas que venden
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="marco-tec">
            <div className="marco-tec__barra">
              <span className="marco-tec__punto" />
              <span className="marco-tec__punto" />
              <span className="marco-tec__punto marco-tec__punto--menta" />
              <span className="marco-tec__etiqueta">blis / ui-kit</span>
            </div>
            <div className="marco-tec__cuerpo">
              <img
                src={imagenes.nosotros.wireframe}
                alt="Wireframe de una página web en una tableta"
                width={600}
                height={446}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="absolute -bottom-8 -left-2 w-[42%] max-w-[230px] overflow-hidden rounded-2xl border border-white/30 bg-[#0a0a12] p-1.5 shadow-[0_30px_60px_-25px_rgba(10,10,18,0.6)] sm:-left-6">
            <img
              src={imagenes.nosotros.movil}
              alt="Diseño móvil con editor de imágenes"
              width={263}
              height={350}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================================================================== */
/* 7 · Pasos                                                          */
/* ================================================================== */

export function Pasos() {
  return (
    <section className="seccion seccion--oscura">
      <Rejilla />
      <Glow color="menta" tamano={520} className="-left-44 top-1/4" />
      <Glow color="violeta" tamano={480} className="-right-40 bottom-0" />

      <div className="contenedor zona-relativa">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Etiqueta numero="07" texto="Proceso" />
            <p className="t-mono mt-5 text-[10px] text-[var(--mint-2)]">{pasos.eyebrow}</p>
          </div>
          <p className="t-mono text-[10px] leading-relaxed text-white/35 lg:justify-self-end lg:text-right">
            De la idea al lanzamiento en tres movimientos
          </p>
        </div>

        <h2 className="t-h2 mt-6 max-w-[24ch] text-white balancear">
          <TextoTyping
            antes={pasos.typing.antes}
            palabras={pasos.typing.palabras}
            despues={pasos.typing.despues}
          />
        </h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.05fr_0.75fr]">
          <div>
            <div className="pasos">
              {pasos.items.map((paso, i) => (
                <Revelar key={paso.titulo} retardo={i * 90}>
                  <article className="paso">
                    <div className="paso__rail">
                      <span className="paso__nodo" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {i < pasos.items.length - 1 && <span className="paso__linea" aria-hidden="true" />}
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      <img
                        src={paso.icono}
                        alt=""
                        aria-hidden="true"
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                        className="paso__icono"
                      />
                      <div>
                        <h3 className="paso__titulo">{paso.titulo}</h3>
                        <p className="paso__texto">{paso.texto}</p>
                      </div>
                    </div>
                  </article>
                  {i < pasos.items.length - 1 && (
                    <img
                      src={imagenes.pasos.flecha}
                      alt=""
                      aria-hidden="true"
                      width={37}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="my-1 ml-[34px] h-9 w-auto opacity-25"
                    />
                  )}
                </Revelar>
              ))}
            </div>

            <Boton
              href={pasos.boton.href}
              tono="primario"
              className="mt-8 w-full justify-between sm:w-auto"
              icono={<IconoFlecha className="h-4 w-4" />}
            >
              {pasos.boton.texto}
            </Boton>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[380px] lg:block">
            <span className="hero__orbita" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-6">
              <div className="fondo-puntos text-white" aria-hidden="true" />
              <img
                src={imagenes.pasos.cohete}
                alt="Cohete despegando entre nubes"
                width={383}
                height={700}
                loading="lazy"
                decoding="async"
                className="relative z-10 mx-auto h-auto w-full max-w-[300px] animate-[flotar_9s_ease-in-out_infinite] drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
              />
            </div>
            <span className="pill mt-5" aria-hidden="true">
              <span className="pill__punto" />
              Lanzamiento listo
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
