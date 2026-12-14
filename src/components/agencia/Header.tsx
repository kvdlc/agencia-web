import { useEffect, useState } from 'react'
import { imagenes, navegacion, sitio } from '~/data/contenido'
import { cx } from './comunes'

export function Header() {
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const alPresionar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAbierto(false)
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierto])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/[0.04] bg-white/95 backdrop-blur">
        <div className="contenedor flex h-[100px] items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center" aria-label={`${sitio.nombre} · inicio`}>
            <img
              src={imagenes.logo}
              alt="Blis · Agencia Creativa"
              width={739}
              height={323}
              className="h-[66px] w-auto md:h-[76px]"
            />
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAbierto(true)}
              className="grid h-12 w-12 place-items-center rounded-xl transition hover:bg-ag-cielo"
              aria-label="Abrir menú"
              aria-expanded={abierto}
              aria-controls="menu-lateral"
            >
              <img src={imagenes.menuIcono} alt="" width={44} height={44} className="h-9 w-9" />
            </button>
          </div>
        </div>
      </header>

      {/* Fondo oscuro */}
      <div
        className={cx(
          'fixed inset-0 z-[60] bg-black/40 transition-opacity duration-300',
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setAbierto(false)}
        aria-hidden="true"
      />

      {/* Panel lateral */}
      <aside
        id="menu-lateral"
        className="menu-panel fixed right-0 top-0 z-[70] flex h-full w-[min(430px,92vw)] flex-col overflow-y-auto bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.18)]"
        data-abierto={abierto}
        aria-hidden={!abierto}
      >
        <div className="flex items-center justify-between px-7 pb-4 pt-7">
          <img src={imagenes.logoMenu} alt="Blis" width={120} height={120} className="h-16 w-auto" />
          <button
            type="button"
            onClick={() => setAbierto(false)}
            className="grid h-10 w-10 place-items-center rounded-full bg-ag-cielo text-xl font-bold text-ag-morado transition hover:bg-ag-morado hover:text-white"
            aria-label="Cerrar menú"
          >
            ×
          </button>
        </div>

        <p className="px-7 pb-5 text-[26px] font-bold leading-tight text-ag-tinta">
          ¿Cómo te ayudamos hoy?
        </p>

        <nav aria-label="Menú principal" className="flex flex-col">
          {navegacion.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setAbierto(false)}
              className="group flex items-start gap-4 px-7 py-4 transition hover:bg-ag-cielo"
            >
              <img
                src={imagenes.menuIconos[item.icono] ?? imagenes.menuIconos[0]}
                alt=""
                width={55}
                height={55}
                className="mt-1 h-11 w-11 flex-none"
              />
              <span className="flex flex-col">
                <span className="text-[17px] font-bold text-ag-morado-oscuro transition group-hover:text-ag-verde">
                  {item.titulo}
                </span>
                <span className="text-[13px] leading-snug text-ag-gris">{item.descripcion}</span>
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t border-black/5 px-7 py-7">
          <a
            href="https://bliscorp.link/agencia-central-280702"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--morado w-full text-base"
          >
            Contáctanos
          </a>
          <a href={`tel:${sitio.telefono.replace(/\s/g, '')}`} className="text-sm text-ag-gris">
            {sitio.telefono}
          </a>
          <a href={`mailto:${sitio.email}`} className="text-sm text-ag-gris">
            {sitio.email}
          </a>
        </div>
      </aside>
    </>
  )
}
