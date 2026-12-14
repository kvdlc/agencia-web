import { aportar, imagenes, nosotros, pasos } from '~/data/contenido'
import { Boton, Eyebrow, Forma, Ola, Revelar } from './comunes'
import { TextoTyping } from './efectos'

/* ================================================================== */
/* 5 · Aportar                                                        */
/* ================================================================== */

export function Aportar() {
  return (
    <section
      id={aportar.id}
      className="relative overflow-hidden bg-ag-cielo px-0 pb-[120px] pt-[130px]"
    >
      <Ola posicion="top" color="#ffffff" alto={110} />

      {/* Nubes y formas */}
      <img
        src={imagenes.nube}
        alt=""
        aria-hidden="true"
        width={200}
        height={125}
        className="absolute left-[10%] top-[150px] h-[70px] w-auto md:h-[95px]"
      />
      <img
        src={imagenes.nube}
        alt=""
        aria-hidden="true"
        width={200}
        height={125}
        className="absolute right-[6%] top-[290px] hidden h-[70px] w-auto md:block"
      />
      <Forma color="#fbe771" tamano={110} className="bottom-[210px] left-[7%] hidden md:block" />
      <Forma color="#a9f1fc" tamano={140} className="bottom-[90px] left-[3%] hidden md:block" />

      <div className="contenedor relative">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="text-[17px] font-bold text-black md:text-[20px]">{aportar.eyebrow}</p>
          <h2 className="titulo-degradado mx-auto mt-2 max-w-[880px] text-[36px] font-bold leading-[1.06] md:text-[54px] lg:text-[70px]">
            {aportar.titulo}
          </h2>
        </div>

        <div className="relative mt-10 grid items-center gap-8 lg:mt-4 lg:grid-cols-[240px_1fr_240px]">
          <Revelar className="order-2 mx-auto w-full max-w-[240px] lg:order-1">
            <TarjetaAporte tarjeta={aportar.tarjetas[0]} />
          </Revelar>

          <div className="relative order-1 lg:order-2">
            <img
              src={imagenes.aportar.centro}
              alt="Equipo diseñando una interfaz web con gráficas"
              width={1000}
              height={1000}
              decoding="async"
              className="mx-auto h-auto w-full max-w-[720px]"
            />
            <img
              src={imagenes.aportar.esfera}
              alt=""
              aria-hidden="true"
              width={210}
              height={210}
              decoding="async"
              className="absolute right-[6%] top-0 hidden h-[130px] w-auto lg:block"
            />
          </div>

          <Revelar className="order-3 mx-auto w-full max-w-[240px]" retardo={120}>
            <TarjetaAporte tarjeta={aportar.tarjetas[1]} />
          </Revelar>
        </div>
      </div>

      <Ola posicion="bottom" color="#ffffff" alto={120} />
    </section>
  )
}

function TarjetaAporte({
  tarjeta,
}: {
  tarjeta: (typeof aportar.tarjetas)[number]
}) {
  const izquierda = tarjeta.posicion === 'izquierda'
  return (
    <div className="relative w-full">
      <img
        src={tarjeta.imagen}
        alt={tarjeta.alt}
        width={210}
        height={175}
        decoding="async"
        className={
          izquierda
            ? 'absolute -top-14 left-0 h-[86px] w-auto -rotate-6'
            : 'absolute -top-12 right-0 h-[76px] w-auto rotate-3'
        }
      />
      <div className="tarjeta px-6 pb-7 pt-14 text-center">
        <h3 className="text-[24px] font-bold leading-tight text-ag-tinta">{tarjeta.titulo}</h3>
        <p className="mt-2 text-[14px] leading-snug text-ag-gris">{tarjeta.texto}</p>
      </div>
    </div>
  )
}

/* ================================================================== */
/* 6 · Nosotros                                                       */
/* ================================================================== */

export function Nosotros() {
  return (
    <section id={nosotros.id} className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="contenedor grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <Forma
            color="#f38704"
            tamano={100}
            className="bottom-[86px] left-[46%] hidden md:block"
          />
          <Eyebrow linea="izquierda">{nosotros.eyebrow}</Eyebrow>
          <h2 className="titulo-degradado mt-2 max-w-[520px] text-[34px] font-bold leading-[1.07] md:text-[52px] lg:text-[60px]">
            {nosotros.titulo}
          </h2>
          <p className="mt-6 max-w-[520px] text-[18px] font-light leading-[1.55] text-ag-gris md:text-[20px]">
            {nosotros.parrafo}
          </p>
          <Boton href={nosotros.boton.href} tono="morado" className="mt-8">
            {nosotros.boton.texto}
          </Boton>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <img
            src={imagenes.nosotros.wireframe}
            alt="Wireframe de una página web en una tableta"
            width={600}
            height={446}
            decoding="async"
            className="h-auto w-full max-w-[540px] lg:max-w-[580px]"
          />
          <img
            src={imagenes.nosotros.movil}
            alt="Diseño móvil con editor de imágenes"
            width={263}
            height={350}
            decoding="async"
            className="absolute -bottom-4 left-0 h-auto w-[150px] drop-shadow-[0_18px_35px_rgba(20,20,43,0.2)] sm:w-[190px] lg:-left-2 lg:w-[230px]"
          />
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
    <section className="relative overflow-hidden bg-ag-cielo pb-[120px] pt-[130px]">
      <Ola posicion="top" color="#ffffff" alto={110} />

      <Forma color="#a9f1fc" tamano={110} className="left-[4%] top-[120px] hidden md:block" />
      <Forma color="#fbe771" tamano={70} className="right-[18%] top-[70px] hidden md:block" />

      <div className="contenedor relative">
        <p className="text-center text-[16px] font-bold text-black md:text-[18px]">
          {pasos.eyebrow}
        </p>
        <h2 className="mx-auto mt-3 max-w-[1000px] text-center text-[26px] font-bold leading-[1.25] text-ag-morado sm:text-[36px] md:text-[48px] lg:text-[59px]">
          <TextoTyping
            antes={pasos.typing.antes}
            palabras={pasos.typing.palabras}
            despues={pasos.typing.despues}
          />
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="flex flex-col">
            {pasos.items.map((paso, i) => (
              <div key={paso.titulo}>
                <Revelar retardo={i * 80}>
                  <article className="flex items-start gap-5 rounded-[15px] bg-white px-6 py-6 shadow-[0_2px_50px_rgba(0,0,0,0.1)]">
                    <img
                      src={paso.icono}
                      alt=""
                      aria-hidden="true"
                      width={80}
                      height={80}
                      decoding="async"
                      className="h-16 w-16 flex-none rounded-xl"
                    />
                    <div>
                      <h3 className="text-[19px] font-bold leading-tight text-ag-morado md:text-[20px]">
                        {paso.titulo}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.4] text-[#666666]">{paso.texto}</p>
                    </div>
                  </article>
                </Revelar>
                {i < pasos.items.length - 1 && (
                  <img
                    src={imagenes.pasos.flecha}
                    alt=""
                    aria-hidden="true"
                    width={37}
                    height={80}
                    decoding="async"
                    className="ml-3 h-10 w-auto -scale-x-100 opacity-70"
                  />
                )}
              </div>
            ))}

            <Boton href={pasos.boton.href} tono="morado" className="mt-8 w-full justify-center">
              {pasos.boton.texto}
            </Boton>
          </div>

          <div className="relative flex justify-center">
            <img
              src={imagenes.pasos.cohete}
              alt="Cohete despegando entre nubes"
              width={383}
              height={700}
              decoding="async"
              className="h-auto w-full max-w-[360px]"
            />
            <Forma color="#a9f1fc" tamano={120} className="-bottom-4 right-0 hidden md:block" />
          </div>
        </div>
      </div>

      <Ola posicion="bottom" color="#ffffff" alto={120} />
    </section>
  )
}
