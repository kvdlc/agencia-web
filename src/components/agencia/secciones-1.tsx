import { hero, imagenes, logos, nivel, servicios, ventas } from '~/data/contenido'
import { CarruselLogos } from './carruseles'
import { Boton, Eyebrow, Forma, IconoCohete, Ola, Revelar } from './comunes'
import { TextoNotacion } from './efectos'

/* ================================================================== */
/* 0 · Hero                                                           */
/* ================================================================== */

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ag-cielo pb-[150px] pt-6">
      <Forma color="#fbe771" tamano={150} className="-left-8 top-8 md:left-2 md:top-12" />

      <div className="contenedor relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="relative z-10 max-w-[600px]">
          <Eyebrow linea="arriba">{hero.eyebrow}</Eyebrow>

          <h1 className="mt-1 text-[40px] font-extrabold leading-[1.05] tracking-[-0.01em] text-ag-morado sm:text-[56px] lg:text-[79px]">
            <TextoNotacion antes={hero.titularAntes} nota={hero.titularNota} />
          </h1>

          <p className="mt-6 max-w-[520px] text-[19px] font-light leading-[1.6] text-ag-gris md:text-[22px]">
            {hero.parrafo}
          </p>

          <Boton
            href={hero.boton.href}
            tono="verde"
            icono={<IconoCohete className="h-[19px] w-[19px]" />}
            className="mt-8"
          >
            {hero.boton.texto}
          </Boton>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <img
            src={imagenes.hero}
            alt="Ilustración 3D de herramientas de diseño y una isla flotante"
            width={678}
            height={939}
            fetchPriority="high"
            className="h-auto w-full max-w-[600px] lg:max-w-[560px] lg:translate-x-6 lg:translate-y-4"
          />
        </div>
      </div>

      <img
        src={imagenes.heroFlecha}
        alt=""
        width={75}
        height={65}
        aria-hidden="true"
        className="absolute bottom-[230px] left-0 hidden h-14 w-auto lg:block"
      />

      <Ola posicion="bottom" color="#ffffff" alto={150} />
    </section>
  )
}

/* ================================================================== */
/* 1 · Servicios                                                      */
/* ================================================================== */

export function Servicios() {
  return (
    <section id={servicios.id} className="relative overflow-hidden bg-white py-20 md:py-24">
      <Forma color="#a9f1fc" tamano={110} className="left-[20%] top-6 hidden md:block" />
      <Forma color="#5956e9" tamano={40} className="bottom-10 left-6 h-10 w-5 rounded-l-none md:block" />
      <div className="contenedor relative">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <p className="text-[18px] font-bold text-black md:text-[20px]">{servicios.eyebrow}</p>
          <h2 className="titulo-degradado mt-1 text-[34px] font-bold leading-[1.08] md:text-[52px]">
            {servicios.titulo}
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-ag-gris">
            {servicios.intro}
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.items.map((item, i) => (
            <Revelar
              como="li"
              key={item.titulo}
              retardo={(i % 3) * 90}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-full overflow-hidden rounded-[20px] bg-white">
                <img
                  src={item.imagen}
                  alt={item.alt}
                  width={397}
                  height={397}
                  decoding="async"
                  className="mx-auto h-[250px] w-auto object-contain transition duration-500 group-hover:-translate-y-1.5 md:h-[290px]"
                />
              </div>
              <h3 className="mt-2 text-[24px] font-bold leading-tight text-ag-morado md:text-[30px]">
                {item.titulo}
              </h3>
              <p className="mt-2 max-w-[320px] text-[16px] leading-[1.45] text-[#666666]">
                {item.texto}
              </p>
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
    <section className="relative bg-white pb-16 pt-4 md:pb-20">
      <div className="contenedor">
        <div className="relative overflow-hidden rounded-[30px] bg-ag-cielo px-6 pb-10 pt-16 md:px-14 md:pb-14 md:pt-20 lg:px-20">
          <img
            src={imagenes.nube}
            alt=""
            aria-hidden="true"
            width={200}
            height={125}
            className="absolute -top-8 left-16 h-[92px] w-auto md:left-24"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow linea="izquierda">{nivel.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-[34px] font-bold leading-[1.06] text-ag-morado md:text-[52px] lg:text-[60px]">
                {nivel.titulo.map((linea) => (
                  <span className="block" key={linea}>
                    {linea}
                  </span>
                ))}
              </h2>
              <Boton href={nivel.boton.href} tono="verde" className="mt-8">
                {nivel.boton.texto}
              </Boton>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src={imagenes.nivel}
                alt="Persona subiendo una gráfica de crecimiento con un trofeo"
                width={615}
                height={560}
                decoding="async"
                className="h-auto w-full max-w-[560px] lg:max-w-[600px]"
              />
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
    <section className="relative overflow-hidden bg-white py-20 md:py-24">
      <Forma color="#a9f1fc" tamano={110} className="-left-6 top-6 md:left-4 md:top-10" />
      <Forma color="#5956e9" tamano={110} className="-right-14 top-[38%] hidden md:block" />

      <div className="contenedor grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-10">
          <Eyebrow linea="izquierda">{ventas.eyebrow}</Eyebrow>
          <h2 className="titulo-degradado mt-2 text-[34px] font-bold leading-[1.06] md:text-[52px] lg:text-[60px]">
            {ventas.titulo}
          </h2>
          <p className="mt-6 max-w-[560px] text-[18px] font-light leading-[1.55] text-ag-gris md:text-[20px]">
            {ventas.parrafo}
          </p>
          <Boton href={ventas.boton.href} tono="morado" className="mt-8">
            {ventas.boton.texto}
          </Boton>
        </div>

        <div className="relative mx-auto h-[330px] w-full max-w-[540px] sm:h-[430px] lg:h-[620px] lg:max-w-none">
          <img
            src={imagenes.ventas.movil2}
            alt="Aplicación móvil con gráficas de ingresos"
            width={333}
            height={619}
            decoding="async"
            className="absolute right-0 top-4 h-[62%] w-auto drop-shadow-[0_18px_40px_rgba(47,44,120,0.18)] lg:h-[74%]"
          />
          <img
            src={imagenes.ventas.movil1}
            alt="Panel financiero móvil con balance y fondos"
            width={394}
            height={730}
            decoding="async"
            className="absolute left-0 top-0 h-[78%] w-auto drop-shadow-[0_20px_45px_rgba(47,44,120,0.22)] lg:h-[92%]"
          />
          <img
            src={imagenes.ventas.movil3}
            alt="Tercera vista de la aplicación móvil"
            width={273}
            height={506}
            decoding="async"
            className="absolute bottom-0 left-[38%] hidden h-[58%] w-auto drop-shadow-[0_14px_30px_rgba(47,44,120,0.18)] sm:block"
          />
          <img
            src={imagenes.ventas.grafico}
            alt=""
            aria-hidden="true"
            width={300}
            height={189}
            decoding="async"
            className="absolute -left-4 bottom-2 hidden h-auto w-[190px] sm:block lg:-left-10"
          />
          <img
            src={imagenes.ventas.campana}
            alt=""
            aria-hidden="true"
            width={175}
            height={175}
            decoding="async"
            className="absolute -right-2 top-0 hidden h-[90px] w-auto lg:block"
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
    <section className="relative bg-white pb-6 pt-2">
      <div className="contenedor">
        <div className="rounded-[22px] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(20,20,43,0.09)] md:px-10">
          <p className="mb-6 text-[15px] font-semibold text-ag-tinta">{logos.eyebrow}</p>
          <CarruselLogos items={logos.items} />
        </div>
      </div>
    </section>
  )
}
