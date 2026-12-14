import { useEffect, useRef, type ReactNode } from 'react'

export const cx = (...clases: (string | false | null | undefined)[]) =>
  clases.filter(Boolean).join(' ')

/* ------------------------------------------------------------------ */
/* Antetítulo con la rayita morada                                     */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  linea = 'izquierda',
  className,
}: {
  children: ReactNode
  linea?: 'izquierda' | 'arriba' | 'ninguna'
  className?: string
}) {
  return (
    <p
      className={cx(
        'eyebrow',
        linea === 'izquierda' && 'eyebrow--izquierda',
        linea === 'arriba' && 'eyebrow--arriba',
        className,
      )}
    >
      {children}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* Ondas de unión entre secciones                                      */
/* ------------------------------------------------------------------ */

export function Ola({
  posicion = 'bottom',
  color = '#ffffff',
  alto = 90,
  className,
}: {
  posicion?: 'top' | 'bottom'
  color?: string
  alto?: number
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cx('ola', posicion === 'bottom' ? 'bottom-0' : 'top-0', className)}
      style={{ height: alto }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ transform: posicion === 'top' ? 'scaleY(-1)' : undefined }}
      >
        <path
          d="M0,58 C180,112 360,118 540,96 C720,74 900,28 1080,20 C1230,14 1350,34 1440,56 L1440,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Formas decorativas                                                  */
/* ------------------------------------------------------------------ */

export function Forma({
  color,
  tamano,
  className,
  radio,
  opacidad = 1,
}: {
  color: string
  tamano: number
  className?: string
  radio?: string
  opacidad?: number
}) {
  return (
    <span
      aria-hidden="true"
      className={cx('forma', className)}
      style={{
        width: tamano,
        height: tamano,
        background: color,
        borderRadius: radio,
        opacity: opacidad,
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Botones                                                             */
/* ------------------------------------------------------------------ */

export function Boton({
  href,
  children,
  tono = 'verde',
  icono,
  className,
  externo,
  variante = 'normal',
  ...rest
}: {
  href: string
  children: ReactNode
  tono?: 'verde' | 'morado' | 'blanco'
  icono?: ReactNode
  className?: string
  externo?: boolean
  variante?: 'normal' | 'chico'
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'>) {
  return (
    <a
      href={href}
      className={cx('btn', `btn--${tono}`, variante === 'chico' && 'btn--chico', className)}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {icono}
    </a>
  )
}

export function IconoCohete({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'h-[18px] w-[18px]'}
      fill="currentColor"
    >
      <path d="M14.5 3.2c2.7-.9 5.4-.8 6.3.1.9.9 1 3.6.1 6.3-.7 2.2-2 4.3-3.8 6.1l-.5.5-1.9-1.9-3.3-3.3-1.9-1.9.5-.5c1.8-1.8 3.9-3.1 6.1-3.8l-1.6-1.6Zm-5.6 8.4 3.5 3.5-1.2 3.4c-.2.6-.9.9-1.4.5l-1.6-1.3-2.9 2.9c-.4.4-1 .4-1.4 0-.4-.4-.4-1 0-1.4l2.9-2.9-1.3-1.6c-.4-.5-.1-1.2.5-1.4l2.9-1.7Z" />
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
}: {
  children: ReactNode
  className?: string
  retardo?: number
  como?: 'div' | 'li' | 'section' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    if (typeof IntersectionObserver === 'undefined') {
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
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )
    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  return (
    <Etiqueta
      // @ts-expect-error -- ref genérica según la etiqueta elegida
      ref={ref}
      className={cx('revelar', className)}
      style={retardo ? { transitionDelay: `${retardo}ms` } : undefined}
    >
      {children}
    </Etiqueta>
  )
}
