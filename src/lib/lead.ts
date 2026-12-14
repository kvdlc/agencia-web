/**
 * Utilidades puras del formulario de contacto.
 *
 * Viven fuera de `src/server/lead.ts` para poder probarlas con Vitest sin
 * levantar la server function de TanStack Start.
 */

/** Largo máximo del campo `mensaje` que acepta la API de Blis Corp. */
export const MENSAJE_MAX = 1000

/** El endpoint del CRM exige `presupuesto`; si no se elige, va un neutro. */
export function normalizarPresupuesto(valor?: string | null): string {
  const limpio = (valor ?? '').trim()
  return limpio || 'No definido'
}

/**
 * Deja el teléfono en formato internacional legible: conserva el «+» y los
 * dígitos. El formulario del original no impone país (Panamá, Perú, Ecuador…).
 */
export function normalizarTelefono(raw: string): string {
  const limpio = raw.trim().replace(/[^\d+]/g, '')
  if (!limpio) return ''
  if (limpio.startsWith('+')) return `+${limpio.slice(1).replace(/\+/g, '')}`
  return limpio
}

/** Compone el mensaje que viaja al CRM, recortado al máximo permitido. */
export function componerMensajeLead(mensaje?: string | null, asunto?: string | null): string {
  const partes = [asunto, mensaje].map((p) => (p ?? '').trim()).filter(Boolean)
  return partes.join(' · ').slice(0, MENSAJE_MAX)
}

/** Asunto por defecto cuando la persona no escribe uno. */
export const ASUNTO_POR_DEFECTO = 'Consulta desde la web de Blis Agencia Creativa'
