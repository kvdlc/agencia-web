import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

export const cx = (...clases: (string | false | null | undefined)[]) =>
  clases.filter(Boolean).join(' ')

/* ------------------------------------------------------------------ */
/* Etiqueta numérica: «01 — SERVICIOS»                                 */
/* ------------------------------------------------------------------ */

export function Etiqueta({
  numero,
  texto,
  className,
}: {
  numero: string
  texto: string
  className?: string
}) {
  return (
    <p className={cx('etiqueta', className)}>
      <span className="etiqueta__num">{numero}</span>
      <span className="etiqueta__linea" aria-hidden="true" />
      <span>{texto}</span>
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* Pill con punto pulsante                                             */
/* ------------------------------------------------------------------ */

export function Pill({
  children,
  claro = false,
  className,
}: {
  children: ReactNode
  claro?: boolean
  className?: string
}) {
  return (
    <span className={cx('pill', claro && 'pill--claro', className)}>
      <span className="pill__punto" aria-hidden="true" />
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Rejilla técnica de 12 columnas                                      */
/* ------------------------------------------------------------------ */

export function Rejilla({ className }: { className?: string }) {
  return (
    <div className={cx('rejilla', className)} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Botones magnéticos con shine                                        */
/* ------------------------------------------------------------------ */

export type TonoBoton = 'primario' | 'secundario' | 'violeta' | 'claro' | 'fantasma'

export function Boton({
  href,
  children,
  tono = 'primario',
  icono,
  className,
  externo,
  variante = 'normal',
  magnetico = true,
  ...rest
}: {
  href: string
  children: ReactNode
  tono?: TonoBoton
  icono?: ReactNode
  className?: string
  externo?: boolean
  variante?: 'normal' | 'chico'
  magnetico?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'>) {
  const ref = useRef<HTMLAnchorElement>(null)

  function alMover(evento: React.PointerEvent<HTMLAnchorElement>) {
    if (!magnetico || evento.pointerType !== 'mouse' || !ref.current) return
    const caja = ref.current.getBoundingClientRect()
    const dx = (evento.clientX - (caja.left + caja.width / 2)) * 0.16
    const dy = (evento.clientY - (caja.top + caja.height / 2)) * 0.22
    ref.current.style.transform = `translate3d(${Math.max(-7, Math.min(7, dx))}px, ${Math.max(
      -6,
      Math.min(6, dy),
    )}px, 0)`
  }

  function alSalir() {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
      className={cx(
        'btn-tech',
        `btn-tech--${tono}`,
        variante === 'chico' && 'btn-tech--chico',
        className,
      )}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <span>{children}</span>
      {icono ?? <IconoFlecha className="h-4 w-4" />}
    </a>
  )
}

export function IconoFlecha({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-[18px] w-[18px]'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconoFlechaIzquierda({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-[18px] w-[18px]'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

export function IconoCohete({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-[18px] w-[18px]'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5 3 21l4.5-1.5M14 6.5c2.6-2.6 5.4-3.1 6.4-2.1 1 1 .5 3.8-2.1 6.4a14 14 0 0 1-4.9 3.4l-3.8-3.8A14 14 0 0 1 14 6.5Z" />
      <path d="m9.2 14.8-2.7-2.7M13.3 4.6l-.9 2.2M19.4 10.7l-2.2.9M8 16l-2 2" />
    </svg>
  )
}

export function IconoCheck({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-3 w-3'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  )
}

export function IconoAlerta({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-3 w-3'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.8v5.4M12 16.6v.1" />
    </svg>
  )
}

export function IconoCerrar({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-5 w-5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Aparición al hacer scroll                                           */
/* ------------------------------------------------------------------ */

export function Revelar({
  children,
  className,
  retardo = 0,
  como: Etiqueta = 'div',
  escala = false,
  estilo,
}: {
  children: ReactNode
  className?: string
  retardo?: number
  como?: 'div' | 'li' | 'section' | 'article' | 'figure' | 'span'
  escala?: boolean
  estilo?: CSSProperties
}) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return

    const reducido =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reducido || typeof IntersectionObserver === 'undefined') {
      nodo.dataset.visible = 'true'
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            nodo.dataset.visible = 'true'
            observador.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  return (
    <Etiqueta
      // @ts-expect-error -- ref genérica según la etiqueta elegida
      ref={ref}
      className={cx('revelar', escala && 'revelar--escala', className)}
      style={{ ...estilo, '--retardo': `${retardo}ms` } as CSSProperties}
    >
      {children}
    </Etiqueta>
  )
}

/* ------------------------------------------------------------------ */
/* Formas decorativas suaves                                           */
/* ------------------------------------------------------------------ */

export function Glow({
  color = 'violeta',
  className,
  tamano = 420,
}: {
  color?: 'violeta' | 'menta'
  className?: string
  tamano?: number
}) {
  return (
    <span
      aria-hidden="true"
      className={cx('capa-glow', `capa-glow--${color}`, className)}
      style={{ width: tamano, height: tamano }}
    />
  )
}
