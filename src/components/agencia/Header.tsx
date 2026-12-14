import { useEffect, useRef, useState } from 'react'
import { imagenes, navegacion, sitio } from '~/data/contenido'
import { Boton, IconoCerrar, IconoFlecha } from './comunes'

export function Header() {
  const [abierto, setAbierto] = useState(false)
  const [compacto, setCompacto] = useState(false)
  const barraRef = useRef<HTMLSpanElement>(null)
  const cerrarRef = useRef<HTMLButtonElement>(null)
  const origenRef = useRef<Element | null>(null)

  useEffect(() => {
    let pendiente = false

    const actualizar = () => {
      pendiente = false
      const alto = document.documentElement.scrollHeight - window.innerHeight
      const avance = alto > 0 ? Math.min(1, Math.max(0, window.scrollY / alto)) : 0
      if (barraRef.current) barraRef.current.style.transform = `scaleX(${avance})`
      setCompacto(window.scrollY > 24)
    }

    const alScroll = () => {
      if (pendiente) return
      pendiente = true
      requestAnimationFrame(actualizar)
    }

    actualizar()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
    }
  }, [])

  useEffect(() => {
    const alPresionar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAbierto(false)
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [])

  useEffect(() => {
    if (abierto) {
      origenRef.current = document.activeElement
      document.body.style.overflow = 'hidden'
      const t = window.setTimeout(() => cerrarRef.current?.focus(), 120)
      return () => {
        window.clearTimeout(t)
        document.body.style.overflow = ''
      }
    }

    document.body.style.overflow = ''
    if (origenRef.current instanceof HTMLElement) origenRef.current.focus()
    return undefined
  }, [abierto])

  return (
    <>
      <header className="header" data-compacto={compacto}>
        <div className="contenedor">
          <div className="header__barra">
            <a href="#inicio" className="marca-chip" aria-label={`${sitio.nombre} · inicio`}>
              <img
                src={imagenes.logo}
                alt="Blis · Agencia Creativa"
                width={739}
                height={323}
                className="h-[34px] w-auto md:h-[38px]"
              />
            </a>

            <nav aria-label="Secciones de la página" className="header__nav">
              {navegacion.slice(0, 4).map((item, i) => (
                <a key={item.id} href={`#${item.id}`} className="header__enlace">
                  <span aria-hidden="true" className="mr-2 text-[var(--color-menta-clara)] opacity-50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.titulo}
                </a>
              ))}
            </nav>

            <div className="header__acciones">
              <a
                href={`tel:${sitio.telefono.replace(/\s/g, '')}`}
                className="header__telefono"
              >
                {sitio.telefono}
              </a>
              <Boton
                href="#contacto"
                tono="primario"
                variante="chico"
                magnetico={false}
                className="hidden sm:inline-flex"
              >
                Hablemos
              </Boton>
              <button
                type="button"
                onClick={() => setAbierto(true)}
                className="boton-menu"
                aria-label="Abrir menú"
                aria-expanded={abierto}
                aria-controls="menu-lateral"
              >
                <img
                  src={imagenes.menuIcono}
                  alt=""
                  width={44}
                  height={44}
                  aria-hidden="true"
                  className="h-[18px] w-[18px] opacity-90"
                />
                <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] sm:inline">
                  Menú
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="progreso" aria-hidden="true">
          <span ref={barraRef} className="progreso__barra" style={{ transform: 'scaleX(0)' }} />
        </div>
      </header>

      <div
        id="menu-lateral"
        className="menu"
        data-abierto={abierto}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!abierto}
      >
        <div className="menu__panel">
          <div className="menu__cabecera">
            <div className="flex items-center gap-4">
              <img
                src={imagenes.logoMenu}
                alt="Blis"
                width={120}
                height={120}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 rounded-full"
              />
              <div>
                <p className="t-mono text-[9px] text-white/45">Blis Agencia Creativa</p>
                <p className="text-sm text-white/80">Menú principal</p>
              </div>
            </div>
            <button
              ref={cerrarRef}
              type="button"
              onClick={() => setAbierto(false)}
              className="menu__cerrar"
              aria-label="Cerrar menú"
            >
              <IconoCerrar />
            </button>
          </div>

          <div className="menu__cuerpo">
            <div>
              <p className="t-h2 max-w-[16ch] text-white">¿Cómo te ayudamos hoy?</p>
              <nav aria-label="Menú principal" className="menu__lista mt-6">
                {navegacion.map((item, i) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setAbierto(false)}
                    className="menu__enlace"
                  >
                    <span className="menu__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="menu__icono" aria-hidden="true">
                      <img
                        src={imagenes.menuIconos[item.icono] ?? imagenes.menuIconos[0]}
                        alt=""
                        width={55}
                        height={55}
                        loading="lazy"
                        decoding="async"
                        className="h-7 w-7 object-contain"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="menu__titulo">{item.titulo}</span>
                      <span className="menu__desc">{item.descripcion}</span>
                    </span>
                    <IconoFlecha className="menu__flecha h-4 w-4" />
                  </a>
                ))}
              </nav>
            </div>

            <aside className="menu__aside glass">
              <p className="t-mono text-[9px] text-white/40">Contacto directo</p>
              <div className="menu__dato">
                <span className="t-mono text-[8.5px] text-white/35">Teléfono</span>
                <a href={`tel:${sitio.telefono.replace(/\s/g, '')}`}>{sitio.telefono}</a>
              </div>
              <div className="menu__dato">
                <span className="t-mono text-[8.5px] text-white/35">Correo</span>
                <a href={`mailto:${sitio.email}`}>{sitio.email}</a>
              </div>
              <div className="menu__dato border-b-0 pb-0">
                <span className="t-mono text-[8.5px] text-white/35">Presencia</span>
                <span className="text-sm text-white/80">{sitio.paises.join(' · ')}</span>
              </div>
              <Boton
                href="https://bliscorp.link/agencia-central-280702"
                externo
                tono="primario"
                className="mt-2 w-full"
                magnetico={false}
              >
                Contáctanos
              </Boton>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
