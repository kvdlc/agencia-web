import { useState } from 'react'
import { blogPie, conversemos, imagenes, sitio } from '~/data/contenido'
import { posts } from '~/data/blog'
import { Forma, Ola, cx } from './comunes'

/* ------------------------------------------------------------------ */
/* Iconos sociales (los mismos enlaces que el original)                */
/* ------------------------------------------------------------------ */

const redes = [
  {
    nombre: 'Facebook',
    d: 'M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.2l.5-3H13V9.8c0-.5.2-.8.5-.8Z',
  },
  {
    nombre: 'Instagram',
    d: 'M12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm0 1.9a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM16.4 6H7.6A3.6 3.6 0 0 0 4 9.6v6.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V9.6A3.6 3.6 0 0 0 16.4 6Zm1.7 10.4a1.7 1.7 0 0 1-1.7 1.7H7.6a1.7 1.7 0 0 1-1.7-1.7V9.6a1.7 1.7 0 0 1 1.7-1.7h8.8a1.7 1.7 0 0 1 1.7 1.7ZM17 8.6a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0Z',
  },
  {
    nombre: 'LinkedIn',
    d: 'M7.2 9.6H4.6V20h2.6V9.6Zm-1.3-4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20 14.1c0-2.8-1.5-4.7-3.8-4.7-1.3 0-2.2.6-2.7 1.4V9.6H11V20h2.6v-5.2c0-1.3.5-2.1 1.6-2.1 1 0 1.5.7 1.5 2.1V20H20v-5.9Z',
  },
  {
    nombre: 'X',
    d: 'M17.3 5h2.3l-5 5.7L20.5 19h-4.6l-3.3-4.3L8.7 19H6.4l5.3-6.1L6 5h4.7l3 3.9L17.3 5Zm-.8 12.5h1.3L9.9 6.4H8.5l8 11.1Z',
  },
  {
    nombre: 'TikTok',
    d: 'M13.9 4h2.4c.2 1.2.9 2.3 1.9 2.9.7.5 1.5.7 2.4.8v2.5a7 7 0 0 1-3.9-1.3v5.6a5.2 5.2 0 1 1-5.2-5.2c.3 0 .5 0 .8.1v2.6a2.6 2.6 0 1 0 1.8 2.5V4Z',
  },
  {
    nombre: 'WhatsApp',
    d: 'M12 4a8 8 0 0 0-6.9 12l-1 3.6 3.7-1A8 8 0 1 0 12 4Zm0 1.8a6.2 6.2 0 0 1 5.2 9.6l-.2.3.5 1.8-1.9-.5-.3.2a6.2 6.2 0 0 1-9.4-5.4A6.2 6.2 0 0 1 12 5.8Zm-2.2 3c-.2 0-.5.1-.7.3-.3.3-.7.8-.7 1.6 0 .9.6 1.8 1.6 2.8 1 1 2 1.6 2.9 1.6.7 0 1.2-.3 1.5-.6.2-.2.4-.6.4-.9v-.5l-1.5-.7c-.2 0-.3 0-.5.2l-.5.6c-.1.1-.2.2-.4.1a5 5 0 0 1-2.4-2.1c0-.2 0-.3.1-.4l.3-.4c.1-.2.2-.3.1-.5l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.6Z',
  },
] as const

function IconoRed({ nombre, d }: { nombre: string; d: string }) {
  return (
    <a
      href="#contacto"
      aria-label={`Seguir en ${nombre}`}
      className="grid h-8 w-8 place-items-center rounded-md text-white transition hover:opacity-80"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer id="contacto" className="relative">
      {/* Artículos del pie */}
      <section className="relative overflow-hidden bg-ag-cielo pb-14 pt-[130px]">
        <Ola posicion="top" color="#ffffff" alto={100} />
        <Forma color="#fbe771" tamano={110} className="left-[2.5%] top-[8px] z-0 hidden md:block" />
        <img
          src={imagenes.footer.cubo}
          alt=""
          aria-hidden="true"
          className="absolute right-[10%] top-[46px] hidden h-[64px] w-auto -rotate-12 md:block"
        />

        <div className="contenedor relative z-10 grid gap-8 md:grid-cols-3">
          {blogPie.map((columna) => (
            <div key={columna.titulo}>
              <h2 className="mb-4 text-[20px] font-bold text-ag-tinta">{columna.titulo}</h2>
              <ul className="flex flex-col gap-3">
                {columna.items.map((clave, i) => {
                  const post = posts[clave]
                  if (!post) return null
                  return (
                    <li key={`${clave}-${i}`}>
                      <a
                        href={post.href}
                        className="flex items-start gap-3 rounded-xl bg-white p-3 shadow-[0_2px_20px_rgba(20,20,43,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(20,20,43,0.12)]"
                      >
                        <img
                          src={post.imagen}
                          alt=""
                          width={92}
                          height={64}
                          decoding="async"
                          className="h-[64px] w-[92px] flex-none rounded-lg object-cover"
                        />
                        <span className="flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold leading-snug text-ag-morado">
                            {post.titulo}
                          </span>
                          <span className="text-[11px] font-semibold text-ag-verde">
                            {post.categorias.join(', ')}
                          </span>
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Conversemos + formulario */}
      <section className="relative overflow-hidden bg-ag-cielo pb-24">
        <Forma color="#5956e9" tamano={96} className="-right-6 top-[52%] hidden md:block" />
        <img
          src={imagenes.footer.campana}
          alt=""
          aria-hidden="true"
          className="absolute bottom-6 left-[46%] hidden h-[90px] w-auto rotate-6 md:block"
        />

        <div className="contenedor grid gap-10 lg:grid-cols-2">
          <div className="tarjeta p-7 md:p-9">
            <h2 className="titulo-degradado text-[38px] font-bold leading-tight md:text-[48px]">
              {conversemos.titulo}
            </h2>
            <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-ag-gris">
              {conversemos.intro}
            </p>

            <ul className="mt-7 flex flex-col gap-4">
              {conversemos.beneficios.map((beneficio) => (
                <li
                  key={beneficio.titulo}
                  className="flex items-start gap-4 rounded-[14px] bg-[#f6f8fd] px-4 py-3.5"
                >
                  <img
                    src={beneficio.icono}
                    alt=""
                    aria-hidden="true"
                    width={60}
                    height={60}
                    decoding="async"
                    className="h-11 w-11 flex-none object-contain"
                  />
                  <div>
                    <p className="text-[16px] font-bold leading-snug text-ag-tinta">
                      {beneficio.titulo}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-ag-gris">{beneficio.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <p className="eyebrow eyebrow--izquierda text-[16px] leading-snug">
              {conversemos.formTitulo}
            </p>
            <FormularioContacto />
          </div>
        </div>
      </section>

      {/* Bloque morado */}
      <section className="relative overflow-hidden bg-ag-morado pb-8 pt-24 text-white">
        <Ola posicion="top" color="#edf8ff" alto={90} />

        <div className="contenedor relative flex flex-col items-center text-center">
          <img
            src={imagenes.logoBlanco}
            alt="Blis Agencia Creativa"
            width={300}
            height={130}
            decoding="async"
            className="h-auto w-[230px] md:w-[280px]"
          />
          <p className="mt-6 max-w-[860px] text-[13px] leading-relaxed text-white/90">
            {conversemos.pie}
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-2 text-[12px] font-bold uppercase tracking-wide text-white">
            {sitio.paises.map((pais, i) => (
              <li key={pais} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-white/40">|</span>}
                {pais}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex w-full flex-col-reverse items-center gap-6 border-t border-white/20 pt-6 md:flex-row md:justify-between">
            <p className="text-[13px] text-white/85">
              {sitio.copyright} <span className="mx-2 text-white/40">|</span> Todos los derechos
              reservados
              <span className="mx-2 text-white/40">|</span>
              {conversemos.legal.map((item, i) => (
                <span key={item.texto}>
                  {i > 0 && <span className="mx-2 text-white/40">|</span>}
                  <a href={item.href} className="transition hover:text-white">
                    {item.texto}
                  </a>
                </span>
              ))}
            </p>
            <div className="flex items-center gap-1">
              {redes.map((red) => (
                <IconoRed key={red.nombre} nombre={red.nombre} d={red.d} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Formulario de contacto → CRM de Blis Corp                           */
/* ------------------------------------------------------------------ */

type EstadoEnvio = 'inicial' | 'enviando' | 'ok' | 'error'

function FormularioContacto() {
  const [estado, setEstado] = useState<EstadoEnvio>('inicial')
  const [error, setError] = useState('')

  async function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    const nombre = String(datos.get('nombre') ?? '').trim()
    const email = String(datos.get('email') ?? '').trim()
    const celular = String(datos.get('celular') ?? '').trim()
    const asunto = String(datos.get('asunto') ?? '').trim()
    const mensaje = String(datos.get('mensaje') ?? '').trim()

    if (nombre.length < 2) {
      setError('Escribe tu nombre.')
      setEstado('error')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Revisa tu correo electrónico.')
      setEstado('error')
      return
    }
    if (!/^[0-9+()\s-]{7,20}$/.test(celular)) {
      setError('Revisa tu número de celular.')
      setEstado('error')
      return
    }

    setEstado('enviando')
    setError('')

    try {
      const { enviarLead } = await import('~/server/lead')
      const respuesta = await enviarLead({
        data: {
          nombre,
          email,
          telefono: celular,
          asunto,
          mensaje,
          presupuesto: 'No definido',
          proyecto: sitio.proyecto,
        },
      })
      if (respuesta?.ok) {
        setEstado('ok')
        formulario.reset()
      } else {
        setEstado('error')
        setError('No pudimos enviar el mensaje. Intenta otra vez.')
      }
    } catch {
      setEstado('error')
      setError('No pudimos enviar el mensaje. Intenta otra vez.')
    }
  }

  return (
    <form onSubmit={alEnviar} className="mt-6 flex flex-col gap-4" noValidate>
      <div>
        <label className="campo-label" htmlFor="contacto-nombre">
          {conversemos.campos.nombre}
        </label>
        <input
          id="contacto-nombre"
          name="nombre"
          className="campo"
          autoComplete="name"
          required
        />
      </div>
      <div>
        <label className="campo-label" htmlFor="contacto-email">
          {conversemos.campos.email}
        </label>
        <input
          id="contacto-email"
          name="email"
          type="email"
          className="campo"
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className="campo-label" htmlFor="contacto-celular">
          {conversemos.campos.celular}
        </label>
        <input
          id="contacto-celular"
          name="celular"
          type="tel"
          className="campo"
          autoComplete="tel"
          required
        />
      </div>
      <div>
        <label className="campo-label" htmlFor="contacto-asunto">
          {conversemos.campos.asunto}
        </label>
        <input id="contacto-asunto" name="asunto" className="campo" />
      </div>
      <div>
        <label className="campo-label" htmlFor="contacto-mensaje">
          {conversemos.campos.mensaje}
        </label>
        <textarea id="contacto-mensaje" name="mensaje" rows={4} className="campo" />
      </div>

      <button
        type="submit"
        disabled={estado === 'enviando'}
        className={cx(
          'btn btn--morado w-full justify-center',
          estado === 'enviando' && 'opacity-70',
        )}
      >
        {estado === 'enviando' ? 'Enviando…' : conversemos.enviar}
      </button>

      <div aria-live="polite" className="min-h-5 text-sm">
        {estado === 'ok' && <p className="text-ag-verde">{conversemos.agradecimiento}</p>}
        {estado === 'error' && <p className="text-red-600">{error}</p>}
      </div>
    </form>
  )
}
