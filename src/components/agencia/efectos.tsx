import { useEffect, useState } from 'react'
import { cx } from './comunes'

/* ------------------------------------------------------------------ */
/* Glitch (dsm_glitch_text effect "three")                             */
/* ------------------------------------------------------------------ */

export function TextoGlitch({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cx('glitch', className)} aria-label={children}>
      <span aria-hidden="true" className="glitch__capa">
        {children}
      </span>
      <span aria-hidden="true" className="glitch__capa glitch__capa--dos">
        {children}
      </span>
      <span className="relative">{children}</span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Notación dibujada a mano (dsm_text_notation)                        */
/* ------------------------------------------------------------------ */

export function TextoNotacion({ antes, nota }: { antes: string; nota: string }) {
  return (
    <span className="block">
      <span className="block">{antes}</span>
      <span className="notacion mt-1 inline-block">
        <svg viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18,26 C70,8 220,4 296,18 C312,22 310,86 300,98 C240,112 92,116 22,104 C6,100 4,36 18,26" />
        </svg>
        {nota}
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Typing effect (dsm_typing_effect)                                   */
/* ------------------------------------------------------------------ */

export function TextoTyping({
  antes,
  palabras,
  despues,
  className,
  velocidad = 95,
  pausa = 1800,
}: {
  antes: string
  palabras: readonly string[]
  despues: string
  className?: string
  velocidad?: number
  pausa?: number
}) {
  const [indice, setIndice] = useState(0)
  const [escrito, setEscrito] = useState(palabras[0] ?? '')
  const [borrando, setBorrando] = useState(false)
  const [quieto, setQuieto] = useState(false)

  useEffect(() => {
    const reducido =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reducido) {
      setQuieto(true)
      setEscrito(palabras[0] ?? '')
      return
    }

    const actual = palabras[indice] ?? ''
    let temporizador: ReturnType<typeof setTimeout>

    if (!borrando && escrito === actual) {
      temporizador = setTimeout(() => setBorrando(true), pausa)
    } else if (borrando && escrito === '') {
      setBorrando(false)
      setIndice((i) => (i + 1) % palabras.length)
    } else {
      const siguiente = borrando
        ? actual.slice(0, Math.max(0, escrito.length - 1))
        : actual.slice(0, escrito.length + 1)
      temporizador = setTimeout(() => setEscrito(siguiente), borrando ? velocidad / 2 : velocidad)
    }

    return () => clearTimeout(temporizador)
  }, [escrito, borrando, indice, palabras, velocidad, pausa])

  return (
    <span className={className}>
      {antes}
      <span className="typing-palabra" data-quieto={quieto}>
        {escrito || '\u00a0'}
      </span>
      <span className="typing-cursor" aria-hidden="true" />
      {despues}
    </span>
  )
}
