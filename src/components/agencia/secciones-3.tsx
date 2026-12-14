import { galeriasPortafolio, portafolio, testimonios } from '~/data/contenido'
import { CarruselGaleria } from './carruseles'
import { Eyebrow, Revelar, cx } from './comunes'
import { TextoGlitch } from './efectos'

/* ================================================================== */
/* 8 · Portafolio                                                     */
/* ================================================================== */

export function Portafolio() {
  return (
    <section id={portafolio.id} className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="contenedor">
        <h2 className="text-center text-[46px] font-extrabold leading-none text-ag-morado md:text-[70px] lg:text-[89px]">
          <TextoGlitch>{portafolio.titulo}</TextoGlitch>
        </h2>

        <div className="mt-12 flex flex-col gap-12 md:mt-16 md:gap-16">
          {portafolio.marcas.map((marca, i) => {
            const galeria = galeriasPortafolio[i]
            return (
              <Revelar key={marca.nombre} className="grid items-center gap-8 lg:grid-cols-[350px_minmax(0,1fr)]">
                <div className="mx-auto">
                  <div className="flip" tabIndex={0} role="group" aria-label={`${marca.nombre}: ver descripción`}>
                    <div className="flip__interior">
                      <div className="flip__cara">
                        <img
                          src={marca.portada}
                          alt={`Portada de ${marca.nombre}`}
                          width={350}
                          height={350}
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
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <p className="relative text-[15px] font-semibold leading-snug text-white">
                          {marca.descripcion}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-center text-sm font-semibold text-ag-morado">
                    {marca.nombre}
                  </p>
                </div>

                <CarruselGaleria
                  imagenes={galeria.imagenes}
                  nombre={marca.nombre}
                  id={marca.carpeta}
                />
              </Revelar>
            )
          })}
        </div>
      </div>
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
    <section className="relative bg-white py-16 md:py-20">
      <div className="contenedor">
        <Eyebrow linea="izquierda">{testimonios.eyebrow}</Eyebrow>
        <h2 className="titulo-degradado mt-1 text-[34px] font-bold leading-[1.06] md:text-[52px] lg:text-[60px]">
          {testimonios.titulo}
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {morados.map((testimonio, i) => (
            <Revelar
              key={testimonio.nombre}
              retardo={i * 70}
              className="flex h-full flex-col rounded-[20px] bg-ag-morado p-7 text-white shadow-[0_2px_50px_rgba(255,255,255,0.3)]"
            >
              <p className="text-[17px] font-normal leading-[1.55] text-white/95">
                {testimonio.texto}
              </p>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <img
                  src={testimonio.foto}
                  alt={testimonio.nombre}
                  width={60}
                  height={60}
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/30"
                />
                <div>
                  <p className="text-[16px] font-medium leading-tight">{testimonio.nombre}</p>
                  <p className="text-[13px] leading-tight text-white/50">{testimonio.empresa}</p>
                </div>
              </div>
            </Revelar>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {verdes.map((testimonio, i) => (
            <Revelar
              key={testimonio.nombre}
              retardo={i * 90}
              className="flex h-full flex-col rounded-[20px] bg-ag-verde p-7 text-white"
            >
              <p className="text-[17px] font-normal leading-[1.55] text-white/95 md:text-[19px]">
                {testimonio.texto}
              </p>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <img
                  src={testimonio.foto}
                  alt={testimonio.nombre}
                  width={60}
                  height={60}
                  decoding="async"
                  className={cx(
                    'h-12 w-12 rounded-full object-cover ring-2 ring-white/30',
                    testimonio.nombre === 'Alejandro Vargas' && 'object-top',
                  )}
                />
                <div>
                  <p className="text-[16px] font-medium leading-tight">{testimonio.nombre}</p>
                  <p className="text-[13px] leading-tight text-white/60">{testimonio.empresa}</p>
                </div>
              </div>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
