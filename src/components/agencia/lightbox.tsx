import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { IconoCerrar, IconoFlecha, IconoFlechaIzquierda } from './comunes'

export interface DatosLightbox {
  imagenes: readonly string[]
  nombre: string
  indice: number
  rect: DOMRect | null
}

export function Lightbox({
  datos,
  onCerrar,
  onCambiar,
}: {
  datos: DatosLightbox
  onCerrar: () => void
  onCambiar: (indice: number) => void
}) {
  const marcoRef = useRef<HTMLDivElement>(null)
  const cerrarRef = useRef<HTMLButtonElement>(null)
  const antesRef = useRef<Element | null>(null)
  const total = datos.imagenes.length
  const imagen = datos.imagenes[datos.indice]

  /* Bloqueo de scroll + foco */
  useEffect(() => {
    antesRef.current = document.activeElement
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => cerrarRef.current?.focus(), 60)

    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = overflowAnterior
      if (antesRef.current instanceof HTMLElement) antesRef.current.focus()
    }
  }, [])

  /* Transición shared-element básica desde la miniatura. */
  useEffect(() => {
    const marco = marcoRef.current
    if (!marco || !datos.rect) return
    const destino = marco.getBoundingClientRect()
    const origen = datos.rect
    if (!destino.width || !origen.width) return

    const escala = Math.min(1.2, origen.width / destino.width)
    const x = origen.left + origen.width / 2 - (destino.left + destino.width / 2)
    const y = origen.top + origen.height / 2 - (destino.top + destino.height / 2)

    const animacion = marco.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(${escala})`, opacity: 0.4 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      ],
      { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )

    return () => animacion.cancel()
    // Solo al abrir: la navegación interna no repite el vuelo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Teclado: Esc, flechas y trampa de foco. */
  useEffect(() => {
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        evento.preventDefault()
        onCerrar()
      } else if (evento.key === 'ArrowRight') {
        evento.preventDefault()
        onCambiar((datos.indice + 1) % total)
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault()
        onCambiar((datos.indice - 1 + total) % total)
      } else if (evento.key === 'Tab') {
        const contenedor = marcoRef.current?.closest('.lb')
        if (!contenedor) return
        const focos = Array.from(
          contenedor.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])'),
        ).filter((el) => !el.hasAttribute('disabled'))
        if (!focos.length) return
        const primero = focos[0]
        const ultimo = focos[focos.length - 1]
        if (evento.shiftKey && document.activeElement === primero) {
          evento.preventDefault()
          ultimo.focus()
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault()
          primero.focus()
        }
      }
    }

    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [datos.indice, total, onCerrar, onCambiar])

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={`${datos.nombre}: galería`}>
      <div className="lb__barra">
        <div>
          <p className="t-mono text-[9px] text-white/40">{datos.nombre}</p>
          <p className="lb__contador">
            <strong>{String(datos.indice + 1).padStart(2, '0')}</strong> /{' '}
            {String(total).padStart(2, '0')}
          </p>
        </div>
        <button
          ref={cerrarRef}
          type="button"
          onClick={onCerrar}
          className="lb__cerrar"
          aria-label="Cerrar galería"
        >
          <IconoCerrar />
        </button>
      </div>

      <div className="lb__figura">
        <button
          type="button"
          onClick={() => onCambiar((datos.indice - 1 + total) % total)}
          className="lb__flecha lb__flecha--prev"
          aria-label="Pieza anterior"
        >
          <IconoFlechaIzquierda className="h-5 w-5" />
        </button>

        <div ref={marcoRef} className="lb__marco">
          <img
            key={imagen}
            src={imagen}
            alt={`${datos.nombre}, pieza ${datos.indice + 1} de ${total}`}
            className="lb__imagen"
            width={960}
            height={960}
            decoding="async"
          />
        </div>

        <button
          type="button"
          onClick={() => onCambiar((datos.indice + 1) % total)}
          className="lb__flecha lb__flecha--next"
          aria-label="Pieza siguiente"
        >
          <IconoFlecha className="h-5 w-5" />
        </button>
      </div>

      <div className="lb__pie">
        <span aria-hidden="true">←</span> Usa las flechas del teclado
        <span aria-hidden="true">·</span>
        <span aria-hidden="true">Esc</span> para cerrar
      </div>
    </div>,
    document.body,
  )
}
