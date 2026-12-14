import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

/**
 * Compresión de la respuesta HTML en el servidor.
 *
 * Los assets estáticos (JS/CSS) se precomprimen en build con
 * `compressPublicAssets`; el documento SSR se comprime aquí porque Nitro no lo
 * hace por defecto. Sin esto el HTML viaja con ~140 KB y castiga el LCP en 4G.
 */

interface NitroAppComo {
  fetch: (peticion: Request) => Promise<Response>
}

const TIPOS_COMPRIMIBLES = /^(text\/html|text\/plain|application\/json|application\/xml|image\/svg\+xml)/i
const TAMANO_MINIMO = 1024

export default function compresion(nitroApp: NitroAppComo) {
  const original = nitroApp.fetch.bind(nitroApp)

  nitroApp.fetch = async (peticion: Request) => {
    const respuesta = await original(peticion)

    if (peticion.method === 'HEAD') return respuesta
    if (respuesta.status === 204 || respuesta.status === 304) return respuesta
    if (!respuesta.body) return respuesta
    if (respuesta.headers.has('content-encoding')) return respuesta
    if (peticion.headers.has('range')) return respuesta

    const tipo = respuesta.headers.get('content-type') ?? ''
    if (!TIPOS_COMPRIMIBLES.test(tipo)) return respuesta

    const acepta = (peticion.headers.get('accept-encoding') ?? '').toLowerCase()
    const usaBrotli = acepta.includes('br')
    const usaGzip = acepta.includes('gzip')
    if (!usaBrotli && !usaGzip) return respuesta

    let cuerpo: Buffer
    try {
      cuerpo = Buffer.from(await respuesta.arrayBuffer())
    } catch {
      return respuesta
    }
    if (cuerpo.length < TAMANO_MINIMO) return respuesta

    const comprimido = usaBrotli
      ? brotliCompressSync(cuerpo, {
          params: { [constants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : gzipSync(cuerpo, { level: 6 })

    const cabeceras = new Headers(respuesta.headers)
    cabeceras.set('content-encoding', usaBrotli ? 'br' : 'gzip')
    cabeceras.set('content-length', String(comprimido.length))
    cabeceras.delete('etag')
    const variar = cabeceras.get('vary')
    cabeceras.set('vary', variar ? `${variar}, Accept-Encoding` : 'Accept-Encoding')

    return new Response(comprimido, {
      status: respuesta.status,
      statusText: respuesta.statusText,
      headers: cabeceras,
    })
  }
}
