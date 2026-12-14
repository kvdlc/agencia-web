import { describe, expect, it } from 'vitest'
import { componerMensajeLead, normalizarPresupuesto, normalizarTelefono, MENSAJE_MAX } from './lead'

describe('normalizarTelefono', () => {
  it('conserva el formato internacional con +', () => {
    expect(normalizarTelefono('+507 6798 3563')).toBe('+50767983563')
  })
  it('quita separadores de un número local', () => {
    expect(normalizarTelefono('930 176 459')).toBe('930176459')
  })
  it('devuelve vacío si no hay dígitos', () => {
    expect(normalizarTelefono('   ')).toBe('')
  })
})

describe('componerMensajeLead', () => {
  it('une asunto y mensaje', () => {
    expect(componerMensajeLead('Necesito un logo', 'Urgente')).toBe('Urgente · Necesito un logo')
  })
  it('recorta al máximo permitido', () => {
    expect(componerMensajeLead('x'.repeat(2000)).length).toBe(MENSAJE_MAX)
  })
  it('tolera vacíos', () => {
    expect(componerMensajeLead(null, null)).toBe('')
  })
})

describe('normalizarPresupuesto', () => {
  it('usa un neutro cuando no se indica', () => {
    expect(normalizarPresupuesto('')).toBe('No definido')
    expect(normalizarPresupuesto('  ')).toBe('No definido')
  })
  it('respeta el valor recibido', () => {
    expect(normalizarPresupuesto(' 300 ')).toBe('300')
  })
})
