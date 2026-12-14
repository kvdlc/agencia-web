import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const URL = process.argv[2] || 'http://10.0.1.25:3007/';
const OUT = process.argv[3] || '/workspace/agencia-web/capturas';
const ANCHO = Number(process.argv[4] || 1440);
fs.mkdirSync(OUT, { recursive: true });

const { c } = await openPage(URL);
await setViewport(c, ANCHO, 1000);
await c.send('Network.enable');
await c.send('Network.setCacheDisabled', { cacheDisabled: true });
await goto(c, URL);
await evaluate(c, `document.documentElement.style.scrollBehavior='auto'`);

// forzar la carga de todas las imágenes
for (let i = 0; i < 30; i++) {
  const pendientes = await evaluate(c, `(async () => {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise(r => setTimeout(r, 120));
    window.scrollTo(0, 0);
    return [...document.images].filter(im => !(im.complete && im.naturalWidth > 0)).length;
  })()`);
  if (pendientes === 0) break;
  await sleep(400);
}

const alto = await evaluate(c, `Math.ceil(document.body.scrollHeight)`);
await setViewport(c, ANCHO, Math.min(alto + 4, 16000));
await sleep(1200);
await evaluate(c, `document.querySelectorAll('.revelar').forEach(e=>e.dataset.visible='true')`);
await sleep(400);

const info = await evaluate(
  c,
  `JSON.stringify({h: document.body.scrollHeight, w: document.documentElement.scrollWidth, overflowX: document.documentElement.scrollWidth > window.innerWidth})`,
);
console.log(info);

const boxes = await evaluate(c, `(() => {
  const out=[]; const add=(name,el)=>{ if(!el) return; const r=el.getBoundingClientRect(); out.push({name,x:Math.round(r.left+scrollX),y:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height)}); };
  add('00-header', document.querySelector('header'));
  document.querySelectorAll('main > section, footer > section').forEach((s,i)=>add('sec-'+String(i).padStart(2,'0'), s));
  return out;
})()`);

const full = `${OUT}/full-${ANCHO}.jpg`;
const shot = await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
fs.writeFileSync(full, Buffer.from(shot.data, 'base64'));

for (const b of boxes) {
  if (!b.w || !b.h) continue;
  const altoCorte = Math.min(b.h, 16000 - b.y);
  const destino = `${OUT}/${b.name}.jpg`;
  execFileSync('convert', [full, '-crop', `${b.w}x${altoCorte}+${b.x}+${b.y}`, '+repage', '-quality', '84', destino]);
  console.log('shot', b.name, `${b.w}x${altoCorte}`);
}
process.exit(0);
