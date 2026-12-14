// QA visual y técnica de la maqueta en el navegador compartido.
// Uso: node scripts/qa.mjs <url> <outDir> <ancho> [alto]
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { connect, listTabs, newTab, sleep } from './cdp.mjs'

const URL_BASE = process.argv[2] || 'http://10.0.1.25:3000/'
const OUT = process.argv[3] || '/workspace/agencia-web/capturas-nuevo'
const ANCHO = Number(process.argv[4] || 1440)
const ALTO = Number(process.argv[5] || 1000)
fs.mkdirSync(OUT, { recursive: true })

const tabs = (await listTabs()).filter((t) => t.type === 'page')
let tab = tabs.find((t) => t.url.startsWith('http://10.0.1.25:3000'))
const propia = !tab
if (!tab) tab = await newTab(URL_BASE)

const c = await connect(tab.webSocketDebuggerUrl)
const errores = []
const consola = []
c.on((msg) => {
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    consola.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300))
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    errores.push((msg.params.exceptionDetails?.exception?.description || '').slice(0, 300))
  }
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    consola.push(('[log] ' + msg.params.entry.text).slice(0, 300))
  }
})

await c.send('Page.enable')
await c.send('Runtime.enable')
await c.send('Log.enable')
await c.send('Network.enable')
await c.send('Network.setCacheDisabled', { cacheDisabled: true })
await c.send('Emulation.setDeviceMetricsOverride', {
  width: ANCHO,
  height: ALTO,
  deviceScaleFactor: 1,
  mobile: ANCHO < 600,
})

await c.send('Page.navigate', { url: URL_BASE })
await sleep(1200)
for (let i = 0; i < 80; i++) {
  const listo = await c.send('Runtime.evaluate', {
    expression: 'document.readyState',
    returnByValue: true,
  })
  if (listo.result?.value === 'complete') break
  await sleep(250)
}
await sleep(2500)

// Cargar todas las imágenes perezosas
await c.send('Runtime.evaluate', {
  expression: `(async () => {
    document.documentElement.style.scrollBehavior='auto';
    const alto = document.body.scrollHeight;
    for (let y = 0; y < alto; y += 600) { window.scrollTo(0, y); await new Promise(r=>setTimeout(r,45)); }
    window.scrollTo(0, 0);
    await new Promise(r=>setTimeout(r,400));
    return true;
  })()`,
  awaitPromise: true,
  returnByValue: true,
})
// Forzar la carga de todas las imágenes (para capturas completas)
await c.send('Runtime.evaluate', {
  expression: `(async () => {
    document.querySelectorAll('img').forEach(i => { i.loading = 'eager' });
    const t0 = Date.now();
    while (Date.now() - t0 < 15000) {
      const pendientes = [...document.images].filter(i => !i.complete);
      if (!pendientes.length) break;
      await new Promise(r => setTimeout(r, 200));
    }
    return [...document.images].filter(i => !i.complete).length;
  })()`,
  awaitPromise: true,
  returnByValue: true,
})
await sleep(600)

// Forzar los reveals para capturar el estado final (como hará el usuario al leer)
await c.send('Runtime.evaluate', {
  expression: `document.querySelectorAll('.revelar').forEach(e => e.dataset.visible = 'true')`,
  returnByValue: true,
})
await sleep(900)

const metricas = await c.send('Runtime.evaluate', {
  expression: `(() => {
    const imgs = [...document.images];
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      height: document.body.scrollHeight,
      imgs: imgs.length,
      rotas: imgs.filter(i => i.complete && i.naturalWidth === 0).map(i=>i.currentSrc),
      sinCargar: imgs.filter(i => !i.complete).length,
      secciones: [...document.querySelectorAll('main > section, footer > section')].map(s => { const r = s.getBoundingClientRect(); return { id: s.id, top: Math.round(r.top + scrollY), h: Math.round(r.height) } }),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  })()`,
  returnByValue: true,
})
const m = metricas.result.value
console.log('MÉTRICAS', JSON.stringify({ ...m, rotas: m.rotas.slice(0, 8) }))

// Screenshot del primer viewport
const top = await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })
fs.writeFileSync(path.join(OUT, `top-${ANCHO}.jpg`), Buffer.from(top.data, 'base64'))

// Secciones individuales
const secciones = m.secciones
for (let i = 0; i < secciones.length; i++) {
  const s = secciones[i]
  const nombre = `sec-${String(i).padStart(2, '0')}${s.id ? '-' + s.id : ''}`
  try {
    const r = await c.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 84,
      captureBeyondViewport: true,
      clip: { x: 0, y: s.top, width: ANCHO, height: Math.min(s.h, 12000), scale: 1 },
    })
    fs.writeFileSync(path.join(OUT, `${nombre}.jpg`), Buffer.from(r.data, 'base64'))
    console.log('shot', nombre, ANCHO + 'x' + Math.min(s.h, 12000))
  } catch (e) {
    console.log('ERROR shot', nombre, e.message)
  }
}

// Full page por franjas de 6000 px y unión
const franjas = []
for (let y = 0, i = 0; y < m.height; y += 6000, i++) {
  const alto = Math.min(6000, m.height - y)
  const r = await c.send('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 82,
    captureBeyondViewport: true,
    clip: { x: 0, y, width: ANCHO, height: alto, scale: 1 },
  })
  const destino = path.join(OUT, `_franja-${i}.jpg`)
  fs.writeFileSync(destino, Buffer.from(r.data, 'base64'))
  franjas.push(destino)
}
const capas = franjas.map((f, i) => ({ input: fs.readFileSync(f), top: i * 6000, left: 0 }))
await sharp({
  create: { width: ANCHO, height: m.height, channels: 3, background: '#0a0a12' },
})
  .composite(capas)
  .jpeg({ quality: 82 })
  .toFile(path.join(OUT, `full-${ANCHO}.jpg`))
for (const f of franjas) fs.unlinkSync(f)
console.log('full', ANCHO + 'x' + m.height)

console.log('CONSOLA', JSON.stringify({ errores, consola: consola.slice(0, 10) }))

if (propia) {
  await fetch(`http://10.0.1.240:9223/json/close/${tab.id}`).catch(() => {})
}
process.exit(0)
