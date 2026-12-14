import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cx } from './comunes'

/* ------------------------------------------------------------------ */
/* Preferencia de movimiento reducido                                  */
/* ------------------------------------------------------------------ */

export function useMovimientoReducido() {
  const [reducido, setReducido] = useState(false)

  useEffect(() => {
    const consulta = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!consulta) return
    const actualizar = () => setReducido(consulta.matches)
    actualizar()
    consulta.addEventListener('change', actualizar)
    return () => consulta.removeEventListener('change', actualizar)
  }, [])

  return reducido
}

/* ------------------------------------------------------------------ */
/* Cursor personalizado discreto (no oculta el nativo)                 */
/* ------------------------------------------------------------------ */

export function CursorPersonalizado() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let objetivoX = -100
    let objetivoY = -100
    let x = -100
    let y = -100
    let vivo = true

    const alMover = (evento: PointerEvent) => {
      objetivoX = evento.clientX
      objetivoY = evento.clientY
      nodo.style.opacity = '1'
    }

    const alPasar = (evento: PointerEvent) => {
      const destino = (evento.target as HTMLElement | null)?.closest(
        'a, button, [role="button"], .flip, input, textarea, select',
      )
      nodo.dataset.activo = destino ? 'true' : 'false'
    }

    const alSalir = () => {
      nodo.style.opacity = '0'
    }

    const bucle = () => {
      if (!vivo) return
      x += (objetivoX - x) * 0.18
      y += (objetivoY - y) * 0.18
      nodo.style.transform = `translate3d(${x}px, ${y}px, 0)`
      requestAnimationFrame(bucle)
    }

    nodo.style.opacity = '0'
    window.addEventListener('pointermove', alMover, { passive: true })
    window.addEventListener('pointerover', alPasar, { passive: true })
    document.documentElement.addEventListener('pointerleave', alSalir)
    const raf = requestAnimationFrame(bucle)

    return () => {
      vivo = false
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', alMover)
      window.removeEventListener('pointerover', alPasar)
      document.documentElement.removeEventListener('pointerleave', alSalir)
    }
  }, [])

  return <div ref={ref} className="cursor" aria-hidden="true" />
}

/* ------------------------------------------------------------------ */
/* Partículas ligeras en canvas (hero)                                 */
/* ------------------------------------------------------------------ */

interface Particula {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  color: string
}

export function Particulas({ densidad = 34 }: { densidad?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const contenedor = canvas.parentElement
    if (!contenedor) return

    let ancho = 0
    let alto = 0
    let dpr = 1
    let particulas: Particula[] = []
    let raton = { x: -9999, y: -9999 }
    let vivo = true
    let raf = 0

    const colores = ['rgba(92,242,198,', 'rgba(155,140,255,', 'rgba(255,255,255,']

    const medir = () => {
      const caja = contenedor.getBoundingClientRect()
      ancho = caja.width
      alto = caja.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(ancho * dpr)
      canvas.height = Math.floor(alto * dpr)
      canvas.style.width = `${ancho}px`
      canvas.style.height = `${alto}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cantidad = Math.max(14, Math.round((ancho * alto) / 42000) + densidad / 2)
      particulas = Array.from({ length: cantidad }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.6,
        color: colores[Math.floor(Math.random() * colores.length)],
      }))
    }

    const dibujar = () => {
      if (!vivo) return
      ctx.clearRect(0, 0, ancho, alto)

      for (const p of particulas) {
        p.x += p.vx
        p.y += p.vy

        if (p.x < -20) p.x = ancho + 20
        if (p.x > ancho + 20) p.x = -20
        if (p.y < -20) p.y = alto + 20
        if (p.y > alto + 20) p.y = -20

        const dx = p.x - raton.x
        const dy = p.y - raton.y
        const cerca = dx * dx + dy * dy < 160 * 160
        if (cerca) {
          p.x -= dx * 0.004
          p.y -= dy * 0.004
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${cerca ? 0.7 : 0.4})`
        ctx.fill()
      }

      for (let i = 0; i < particulas.length; i++) {
        for (let j = i + 1; j < particulas.length; j++) {
          const a = particulas[i]
          const b = particulas[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(155,140,255,${(1 - dist / 120) * 0.09})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(dibujar)
    }

    const alMover = (evento: PointerEvent) => {
      const caja = contenedor.getBoundingClientRect()
      raton = { x: evento.clientX - caja.left, y: evento.clientY - caja.top }
    }

    const alRedimensionar = () => {
      medir()
    }

    const alOcultar = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(dibujar)
      }
    }

    medir()
    raf = requestAnimationFrame(dibujar)
    window.addEventListener('resize', alRedimensionar)
    window.addEventListener('pointermove', alMover, { passive: true })
    document.addEventListener('visibilitychange', alOcultar)

    return () => {
      vivo = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', alRedimensionar)
      window.removeEventListener('pointermove', alMover)
      document.removeEventListener('visibilitychange', alOcultar)
    }
  }, [densidad])

  return <canvas ref={ref} className="particulas" aria-hidden="true" />
}

/* ------------------------------------------------------------------ */
/* Contador animado                                                    */
/* ------------------------------------------------------------------ */

export function Contador({
  valor,
  sufijo = '',
  className,
  duracion = 1500,
}: {
  valor: number
  sufijo?: string
  className?: string
  duracion?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [numero, setNumero] = useState(valor)
  const reducido = useMovimientoReducido()

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    if (reducido) {
      setNumero(valor)
      return
    }

    let raf = 0
    let inicio = 0

    const animar = (marca: number) => {
      if (!inicio) inicio = marca
      const avance = Math.min(1, (marca - inicio) / duracion)
      const suavizado = 1 - Math.pow(1 - avance, 3)
      setNumero(Math.round(valor * suavizado))
      if (avance < 1) raf = requestAnimationFrame(animar)
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          observador.disconnect()
          setNumero(0)
          raf = requestAnimationFrame(animar)
        }
      },
      { threshold: 0.4 },
    )

    observador.observe(nodo)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [valor, duracion, reducido])

  return (
    <span ref={ref} className={className}>
      {numero}
      {sufijo ? <span className="stat__sufijo">{sufijo}</span> : null}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Tarjeta con tilt 3D + spotlight                                    */
/* ------------------------------------------------------------------ */

export function TarjetaTilt({
  children,
  className,
  intensidad = 5,
  style,
}: {
  children: ReactNode
  className?: string
  intensidad?: number
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reducido = useMovimientoReducido()

  function alMover(evento: React.PointerEvent<HTMLDivElement>) {
    if (reducido || evento.pointerType !== 'mouse' || !ref.current) return
    const caja = ref.current.getBoundingClientRect()
    const px = (evento.clientX - caja.left) / caja.width
    const py = (evento.clientY - caja.top) / caja.height
    ref.current.style.setProperty('--rx', `${(0.5 - py) * intensidad * 2}deg`)
    ref.current.style.setProperty('--ry', `${(px - 0.5) * intensidad * 2}deg`)
    ref.current.style.setProperty('--mx', `${px * 100}%`)
    ref.current.style.setProperty('--my', `${py * 100}%`)
  }

  function alSalir() {
    if (!ref.current) return
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      className={cx('tarjeta-tech tilt-cuerpo', className)}
      style={style}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Marquee infinito                                                    */
/* ------------------------------------------------------------------ */

export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('marquee', className)}>
      <div className="marquee__pista">
        <div className="marquee__grupo">{children}</div>
        <div className="marquee__grupo" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
