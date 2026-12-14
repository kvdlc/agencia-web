import { useState } from 'react'
import { blogPie, conversemos, imagenes, sitio } from '~/data/contenido'
import { posts } from '~/data/blog'
import {
  Boton,
  Etiqueta,
  IconoAlerta,
  IconoFlecha,
  Pill,
  cx,
} from './comunes'
import { Marquee } from './tech'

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
      className="red-social"
    >
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  const anio = new Date().getFullYear()
  const copyright = sitio.copyright.replace(/20\d\d/, String(anio))

  return (
    <footer id="contacto" className="footer">
      {/* Marquesina */}
      <div className="border-y border-white/[0.07] py-6 md:py-8">
        <Marquee>
          <span className="marquee__item">
            {sitio.nombreCorto} Agencia Creativa <span className="marquee__punto" />
            Branding <span className="marquee__punto" />
            <span className="marquee__item--lleno">Web</span> <span className="marquee__punto" />
            Contenido <span className="marquee__punto" />
          </span>
        </Marquee>
      </div>

      {/* Artículos del pie */}
      <section className="footer__bloque">
        <div className="contenedor">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Etiqueta numero="14" texto="Recursos" />
              <p className="t-h3 mt-3 text-white">Aprende mientras construyes tu marca</p>
            </div>
            <Pill>Contenido gratuito</Pill>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogPie.map((columna) => (
              <div key={columna.titulo}>
                <h2 className="footer__columna-titulo mb-2">{columna.titulo}</h2>
                <ul className="flex flex-col gap-1">
                  {columna.items.map((clave, i) => {
                    const post = posts[clave]
                    if (!post) return null
                    return (
                      <li key={`${clave}-${i}`}>
                        <a href={post.href} className="footer__post">
                          <img
                            src={post.imagen}
                            alt=""
                            width={92}
                            height={64}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="min-w-0">
                            <span className="block text-[0.8rem] font-medium leading-snug text-white/85 transition hover:text-[var(--mint-2)]">
                              {post.titulo}
                            </span>
                            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--mint)]">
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
        </div>
      </section>

      {/* Conversemos + formulario */}
      <section className="footer__bloque relative overflow-hidden">
        <img
          src={imagenes.footer.cubo}
          alt=""
          aria-hidden="true"
          width={120}
          height={120}
          loading="lazy"
          decoding="async"
          className="absolute right-[4%] top-10 hidden h-[62px] w-auto -rotate-12 opacity-70 lg:block"
        />
        <img
          src={imagenes.footer.campana}
          alt=""
          aria-hidden="true"
          width={175}
          height={175}
          loading="lazy"
          decoding="async"
          className="absolute bottom-8 left-[3%] hidden h-[78px] w-auto rotate-6 opacity-60 lg:block"
        />
        <div className="contenedor grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="glass borde-luz p-6 md:p-9">
            <Etiqueta numero="15" texto="Contacto" />
            <h2 className="t-h2 mt-4 text-white">{conversemos.titulo}</h2>
            <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-relaxed text-white/60">
              {conversemos.intro}
            </p>

            <ul className="mt-7 flex flex-col gap-2">
              {conversemos.beneficios.map((beneficio) => (
                <li key={beneficio.titulo} className="beneficio">
                  <img
                    src={beneficio.icono}
                    alt=""
                    aria-hidden="true"
                    width={60}
                    height={60}
                    loading="lazy"
                    decoding="async"
                    className="beneficio__icono"
                  />
                  <div>
                    <p className="text-[0.92rem] font-semibold leading-snug text-white/90">
                      {beneficio.titulo}
                    </p>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-white/50">
                      {beneficio.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
              <a
                href={`tel:${sitio.telefono.replace(/\s/g, '')}`}
                className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/70 transition hover:text-[var(--mint-2)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15">
                  ↗
                </span>
                {sitio.telefono}
              </a>
              <a
                href={`mailto:${sitio.email}`}
                className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/70 transition hover:text-[var(--mint-2)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15">
                  @
                </span>
                {sitio.email}
              </a>
            </div>
          </div>

          <div className="glass borde-luz p-6 md:p-9">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="t-mono text-[9px] text-[var(--mint-2)]">Formulario</p>
                <p className="mt-2 max-w-[34ch] text-[0.98rem] font-medium leading-snug text-white/85">
                  {conversemos.formTitulo}
                </p>
              </div>
              <Pill className="shrink-0">Respuesta en 24 h</Pill>
            </div>

            <FormularioContacto />
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="footer__bloque pb-10">
        <div className="contenedor">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] px-6 py-12 md:px-12">
            <span className="capa-glow capa-glow--violeta -right-20 -top-24 h-[320px] w-[320px]" aria-hidden="true" />
            <div className="relative flex flex-col items-center text-center">
              <img
                src={imagenes.logoBlanco}
                alt="Blis Agencia Creativa"
                width={300}
                height={130}
                loading="lazy"
                decoding="async"
                className="h-auto w-[220px] md:w-[270px]"
              />
              <p className="mt-6 max-w-[78ch] text-[0.8rem] leading-relaxed text-white/55">
                {conversemos.pie}
              </p>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
                {sitio.paises.map((pais, i) => (
                  <li key={pais} className="flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" className="text-[var(--mint)]">
                        +
                      </span>
                    )}
                    {pais}
                  </li>
                ))}
              </ul>

              <Boton
                href="https://bliscorp.link/agencia-central-280702"
                externo
                tono="primario"
                className="mt-8"
              >
                Hablemos de tu proyecto
              </Boton>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse items-center justify-between gap-5 md:flex-row">
            <p className="footer__legal">
              <span>{copyright}</span>
              <span aria-hidden="true">·</span>
              <span>Todos los derechos reservados</span>
              {conversemos.legal.map((item) => (
                <a key={item.texto} href={item.href}>
                  {item.texto}
                </a>
              ))}
            </p>
            <div className="flex items-center gap-2">
              {redes.map((red) => (
                <IconoRed key={red.nombre} nombre={red.nombre} d={red.d} />
              ))}
            </div>
          </div>

          <p className="mt-6 text-center font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/40 md:text-right">
            Diseñado y desarrollado por Blis Corp
          </p>
        </div>
      </section>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Formulario de contacto → CRM de Blis Corp                           */
/* ------------------------------------------------------------------ */

type EstadoEnvio = 'inicial' | 'enviando' | 'ok' | 'error'
type Campo = 'nombre' | 'email' | 'celular' | 'asunto' | 'mensaje'

interface Valores {
  nombre: string
  email: string
  celular: string
  asunto: string
  mensaje: string
}

const VACIOS: Valores = { nombre: '', email: '', celular: '', asunto: '', mensaje: '' }

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RE_CELULAR = /^[0-9+()\s-]{7,20}$/

function validar(campo: Campo, valor: string): string | null {
  const limpio = valor.trim()
  if (campo === 'nombre' && limpio.length < 2) return 'Escribe tu nombre.'
  if (campo === 'email' && !RE_EMAIL.test(limpio)) return 'Revisa tu correo electrónico.'
  if (campo === 'celular' && !RE_CELULAR.test(limpio)) return 'Revisa tu número de celular.'
  return null
}

function FormularioContacto() {
  const [estado, setEstado] = useState<EstadoEnvio>('inicial')
  const [valores, setValores] = useState<Valores>(VACIOS)
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({})
  const [tocados, setTocados] = useState<Partial<Record<Campo, boolean>>>({})
  const [errorGlobal, setErrorGlobal] = useState('')

  function actualizar(campo: Campo, valor: string) {
    const siguientes = { ...valores, [campo]: valor }
    setValores(siguientes)
    if (tocados[campo]) {
      const fallo = validar(campo, valor)
      setErrores((actuales) => ({ ...actuales, [campo]: fallo ?? undefined }))
    }
  }

  function alSalir(campo: Campo) {
    setTocados((actuales) => ({ ...actuales, [campo]: true }))
    const fallo = validar(campo, valores[campo])
    setErrores((actuales) => ({ ...actuales, [campo]: fallo ?? undefined }))
  }

  async function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    const campos: Campo[] = ['nombre', 'email', 'celular']
    const nuevosErrores: Partial<Record<Campo, string>> = {}
    for (const campo of campos) {
      const fallo = validar(campo, valores[campo])
      if (fallo) nuevosErrores[campo] = fallo
    }

    if (Object.keys(nuevosErrores).length) {
      setErrores(nuevosErrores)
      setTocados({ nombre: true, email: true, celular: true })
      setEstado('error')
      setErrorGlobal('Revisa los campos marcados.')
      const primerCampo = campos.find((campo) => nuevosErrores[campo])
      requestAnimationFrame(() => {
        if (primerCampo) document.getElementById(`contacto-${primerCampo}`)?.focus()
      })
      return
    }

    setEstado('enviando')
    setErrorGlobal('')

    try {
      const { enviarLead } = await import('~/server/lead')
      const respuesta = await enviarLead({
        data: {
          nombre: valores.nombre.trim(),
          email: valores.email.trim(),
          telefono: valores.celular.trim(),
          asunto: valores.asunto.trim(),
          mensaje: valores.mensaje.trim(),
          presupuesto: 'No definido',
          proyecto: sitio.proyecto,
        },
      })
      if (respuesta?.ok) {
        setEstado('ok')
        setValores(VACIOS)
        setErrores({})
        setTocados({})
      } else {
        setEstado('error')
        setErrorGlobal('No pudimos enviar el mensaje. Intenta otra vez.')
      }
    } catch {
      setEstado('error')
      setErrorGlobal('No pudimos enviar el mensaje. Intenta otra vez.')
    }
  }

  if (estado === 'ok') {
    return (
      <div className="exito mt-6" role="status" aria-live="polite">
        <span className="exito__circulo">
          <svg viewBox="0 0 24 24" className="exito__check" fill="none" aria-hidden="true">
            <path
              d="m5 12.5 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <p className="t-h3 text-white">Mensaje enviado</p>
          <p className="mt-2 text-sm text-white/60">{conversemos.agradecimiento}</p>
        </div>
        <button
          type="button"
          onClick={() => setEstado('inicial')}
          className="btn-tech btn-tech--secundario btn-tech--chico mt-2"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={alEnviar} className="formulario mt-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <CampoFormulario
          id="contacto-nombre"
          nombre="nombre"
          etiqueta={conversemos.campos.nombre}
          valor={valores.nombre}
          error={errores.nombre}
          autoComplete="name"
          onCambio={actualizar}
          onSalir={alSalir}
        />
        <CampoFormulario
          id="contacto-email"
          nombre="email"
          tipo="email"
          etiqueta={conversemos.campos.email}
          valor={valores.email}
          error={errores.email}
          autoComplete="email"
          onCambio={actualizar}
          onSalir={alSalir}
        />
        <CampoFormulario
          id="contacto-celular"
          nombre="celular"
          tipo="tel"
          etiqueta={conversemos.campos.celular}
          valor={valores.celular}
          error={errores.celular}
          autoComplete="tel"
          onCambio={actualizar}
          onSalir={alSalir}
        />
        <CampoFormulario
          id="contacto-asunto"
          nombre="asunto"
          etiqueta={conversemos.campos.asunto}
          valor={valores.asunto}
          autoComplete="off"
          onCambio={actualizar}
          onSalir={alSalir}
        />
      </div>

      <div className="campo-flotante">
        <textarea
          id="contacto-mensaje"
          name="mensaje"
          rows={4}
          className="campo"
          placeholder=" "
          value={valores.mensaje}
          onChange={(evento) => actualizar('mensaje', evento.target.value)}
        />
        <label htmlFor="contacto-mensaje" className="campo-label">
          {conversemos.campos.mensaje}
        </label>
      </div>

      <div className="formulario__pie">
        <p className="formulario__nota">
          Tus datos se envían de forma segura al CRM de Blis Corp.
        </p>
        <button
          type="submit"
          disabled={estado === 'enviando'}
          className={cx('btn-tech btn-tech--primario', estado === 'enviando' && 'opacity-70')}
        >
          <span>{estado === 'enviando' ? 'Enviando…' : conversemos.enviar}</span>
          {estado === 'enviando' ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
            />
          ) : (
            <IconoFlecha className="h-4 w-4" />
          )}
        </button>
      </div>

      <div aria-live="polite" className="min-h-5">
        {estado === 'error' && errorGlobal ? (
          <p className="flex items-center gap-2 text-[0.78rem] text-[#ff9dac]">{errorGlobal}</p>
        ) : null}
      </div>
    </form>
  )
}

function CampoFormulario({
  id,
  nombre,
  etiqueta,
  valor,
  error,
  tipo = 'text',
  autoComplete,
  onCambio,
  onSalir,
}: {
  id: string
  nombre: Campo
  etiqueta: string
  valor: string
  error?: string
  tipo?: string
  autoComplete?: string
  onCambio: (campo: Campo, valor: string) => void
  onSalir: (campo: Campo) => void
}) {
  return (
    <div>
      <div className="campo-flotante">
        <input
          id={id}
          name={nombre}
          type={tipo}
          className="campo"
          placeholder=" "
          autoComplete={autoComplete}
          value={valor}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required={nombre !== 'asunto'}
          onChange={(evento) => onCambio(nombre, evento.target.value)}
          onBlur={() => onSalir(nombre)}
        />
        <label htmlFor={id} className="campo-label">
          {etiqueta}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="campo__error" role="alert">
          <IconoAlerta className="h-3 w-3" />
          {error}
        </p>
      ) : null}
    </div>
  )
}
