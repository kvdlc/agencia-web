// Pruebas de interacción (menú, tabs, lightbox, validación, header).
import fs from 'node:fs'
import path from 'node:path'
import { connect, listTabs, newTab, sleep } from './cdp.mjs'

const URL_BASE = process.argv[2] || 'http://10.0.1.25:3000/'
const OUT = process.argv[3] || '/workspace/agencia-web/capturas-nuevo/interacciones'
fs.mkdirSync(OUT, { recursive: true })

const tabs = (await listTabs()).filter((t) => t.type === 'page')
let tab = tabs.find((t) => t.url.startsWith('http://10.0.1.25:3000'))
const propia = !tab
if (!tab) tab = await newTab(URL_BASE)

const c = await connect(tab.webSocketDebuggerUrl)
const errores = []
c.on((msg) => {
  if (msg.method === 'Runtime.exceptionThrown') {
    errores.push((msg.params.exceptionDetails?.exception?.description || '').slice(0, 300))
  }
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    errores.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300))
  }
})

await c.send('Page.enable')
await c.send('Runtime.enable')
await c.send('Network.enable')
await c.send('Network.setCacheDisabled', { cacheDisabled: true })
await c.send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 1000,
  deviceScaleFactor: 1,
  mobile: false,
})
await c.send('Page.navigate', { url: URL_BASE })
await sleep(4500)

const evalJs = async (expression) => {
  const r = await c.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  })
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text)
  return r.result?.value
}

const shot = async (nombre) => {
  const r = await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 86 })
  fs.writeFileSync(path.join(OUT, `${nombre}.jpg`), Buffer.from(r.data, 'base64'))
  console.log('shot', nombre)
}

// 1. Header compacto + progreso
await evalJs(`window.scrollTo(0, 1200); new Promise(r=>setTimeout(r,700))`)
const header = await evalJs(
  `(() => { const h=document.querySelector('header'); const b=document.querySelector('.progreso__barra'); return { compacto: h?.dataset.compacto, progreso: b?.style.transform, top: h?.getBoundingClientRect().top }; })()`,
)
console.log('HEADER', JSON.stringify(header))
await shot('01-header-compacto')

// 2. Menú
await evalJs(`document.querySelector('.boton-menu').click(); new Promise(r=>setTimeout(r,900))`)
const menu = await evalJs(
  `(() => { const m=document.querySelector('.menu'); return { abierto: m?.dataset.abierto, visible: getComputedStyle(m).visibility, links: m?.querySelectorAll('.menu__enlace').length, overflow: document.body.style.overflow }; })()`,
)
console.log('MENU', JSON.stringify(menu))
await shot('02-menu')

// cerrar con Escape
await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
await sleep(600)
console.log('MENU_CERRADO', JSON.stringify(await evalJs(`document.querySelector('.menu').dataset.abierto`)))

// 3. Portafolio: tab 2
await evalJs(`document.querySelector('#portafolio').scrollIntoView(); new Promise(r=>setTimeout(r,800))`)
await evalJs(`document.querySelectorAll('.tab')[1].click(); new Promise(r=>setTimeout(r,1000))`)
const portafolio = await evalJs(
  `(() => { const p=document.querySelector('#panel-marca-1'); const s=p?.querySelector('.swiper'); return { visible: !p?.hidden, slides: s?.querySelectorAll('.swiper-slide').length, inicializado: !!s?.swiper, activa: document.querySelector('.tab[aria-selected=true]')?.textContent, overflow: document.documentElement.scrollWidth > innerWidth }; })()`,
)
console.log('PORTAFOLIO', JSON.stringify(portafolio))
await shot('03-portafolio-tab-2')

// 4. Lightbox
await evalJs(`(() => { const b=document.querySelector('#panel-marca-1 .swiper-slide button'); b.scrollIntoView({block:'center'}); b.click(); return true })()`)
await sleep(1000)
const lb = await evalJs(
  `(() => { const l=document.querySelector('.lb'); return { abierto: !!l, contador: l?.querySelector('.lb__contador')?.textContent.trim(), overflow: document.body.style.overflow, foco: document.activeElement?.className, img: l?.querySelector('.lb__imagen')?.getAttribute('src') }; })()`,
)
console.log('LIGHTBOX', JSON.stringify(lb))
await shot('04-lightbox')
await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 })
await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 })
await sleep(700)
console.log('LIGHTBOX_NEXT', JSON.stringify(await evalJs(`document.querySelector('.lb__contador')?.textContent.trim()`)))
await shot('05-lightbox-next')
await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
await sleep(700)
console.log('LIGHTBOX_CERRADO', JSON.stringify(await evalJs(`!document.querySelector('.lb')`)))

// 5. Validación del formulario
await evalJs(`document.querySelector('#contacto').scrollIntoView(); new Promise(r=>setTimeout(r,700))`)
await evalJs(`document.querySelector('#contacto-nombre').value=''; document.querySelector('form').requestSubmit(); new Promise(r=>setTimeout(r,500))`)
const form = await evalJs(
  `(() => { const e=[...document.querySelectorAll('.campo__error')].map(n=>n.textContent.trim()); return { errores: e, foco: document.activeElement?.id, estado: document.querySelector('[aria-live=polite]')?.textContent.trim() }; })()`,
)
console.log('FORM', JSON.stringify(form))
await shot('06-form-validacion')

// 6. Teclado: foco visible en primer enlace del header
await evalJs(`window.scrollTo(0,0); new Promise(r=>setTimeout(r,400)); document.querySelector('.marca-chip').focus()`)
await shot('07-foco')

console.log('ERRORES', JSON.stringify(errores))
if (propia) await fetch(`http://10.0.1.240:9223/json/close/${tab.id}`).catch(() => {})
process.exit(0)
