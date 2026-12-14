import { createServerFn } from '@tanstack/react-start'
import { componerMensajeLead, normalizarPresupuesto, normalizarTelefono } from '~/lib/lead'

/**
 * Envío de leads al CRM central de Blis Corp.
 *
 * Endpoint: POST https://blis-corp.com/api/leads
 * Body: { nombre, telefono, email, presupuesto, proyecto: "agencia", mensaje }
 *
 * Se hace desde el servidor para evitar CORS y no exponer la URL interna en el
 * bundle. La web es la de la agencia, por eso el proyecto viaja como "agencia".
 */

const LEADS_URL =
  (typeof process !== 'undefined' && process.env?.LEADS_API_URL) ||
  'https://blis-corp.com/api/leads'

function getInternalToken(): string | undefined {
  if (typeof process === 'undefined') return undefined
  const token = process.env?.LEADS_INTERNAL_TOKEN
  return typeof token === 'string' && token.trim() ? token.trim() : undefined
}

export interface LeadData {
  nombre: string
  telefono: string
  email?: string
  asunto?: string
  presupuesto?: string
  proyecto: string
  mensaje: string
}

export interface LeadResponse {
  ok: boolean
  status?: number
  error?: string
}

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RE_TELEFONO = /^[0-9+()\s-]{7,20}$/

export const enviarLead = createServerFn({ method: 'POST' })
  .validator((dato: unknown): LeadData => {
    if (typeof dato !== 'object' || dato === null) {
      throw new Error('Datos inválidos')
    }

    const { nombre, telefono, email, asunto, presupuesto, proyecto, mensaje } = dato as Partial<LeadData>

    if (typeof nombre !== 'string' || nombre.trim().length < 2 || nombre.trim().length > 120) {
      throw new Error('Nombre inválido')
    }
    if (typeof telefono !== 'string' || !RE_TELEFONO.test(telefono.trim())) {
      throw new Error('Celular inválido')
    }
    if (email != null && typeof email !== 'string') {
      throw new Error('Email inválido')
    }
    const emailLimpio = typeof email === 'string' ? email.trim().toLowerCase() : ''
    if (!emailLimpio || !RE_EMAIL.test(emailLimpio) || emailLimpio.length > 160) {
      throw new Error('Email inválido')
    }
    if (typeof proyecto !== 'string' || !/^[a-z0-9-]{2,60}$/.test(proyecto.trim())) {
      throw new Error('Proyecto inválido')
    }
    if (asunto != null && (typeof asunto !== 'string' || asunto.length > 160)) {
      throw new Error('Asunto inválido')
    }
    if (presupuesto != null && (typeof presupuesto !== 'string' || presupuesto.length > 120)) {
      throw new Error('Presupuesto inválido')
    }
    if (mensaje != null && (typeof mensaje !== 'string' || mensaje.length > 1000)) {
      throw new Error('Mensaje inválido')
    }

    return {
      nombre: nombre.trim(),
      telefono: normalizarTelefono(telefono.trim()),
      email: emailLimpio,
      asunto: (asunto ?? '').trim(),
      presupuesto: normalizarPresupuesto(presupuesto),
      proyecto: proyecto.trim(),
      mensaje: componerMensajeLead(mensaje, asunto),
    }
  })
  .handler(async ({ data }): Promise<LeadResponse> => {
    try {
      const internalToken = getInternalToken()
      if (!internalToken) {
        console.warn('[leads] LEADS_INTERNAL_TOKEN no configurado: el CRM puede rechazar el lead')
      }

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      }
      if (internalToken) headers['x-internal-token'] = internalToken

      const respuesta = await fetch(LEADS_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          nombre: data.nombre,
          telefono: data.telefono,
          email: data.email,
          presupuesto: data.presupuesto,
          proyecto: data.proyecto,
          mensaje: data.mensaje,
        }),
        signal: AbortSignal.timeout(12000),
      })

      if (!respuesta.ok) {
        console.error('[leads] el CRM respondió', respuesta.status)
        return { ok: false, status: respuesta.status }
      }

      return { ok: true, status: respuesta.status }
    } catch (error) {
      console.error('[leads] error enviando el lead:', error)
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      }
    }
  })
