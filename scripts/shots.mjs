import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
import fs from 'node:fs';

const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 1000);
await goto(c, 'https://agencia.blis-corp.com/');
await evaluate(c, `(async () => { const h=document.body.scrollHeight; for (let y=0;y<h;y+=600){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,50));} window.scrollTo(0,0); })()`);
await sleep(1500);

const boxes = await evaluate(c, `(() => {
  const out = [];
  const add = (name, el) => { if(!el) return; const r = el.getBoundingClientRect(); out.push({name, x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height)}); };
  add('00-header', document.querySelector('header.et-l--header'));
  document.querySelectorAll('#main-content .et_builder_inner_content > .et_pb_section').forEach((s, i) => add('sec-' + String(i).padStart(2,'0'), s));
  add('14-footer', document.querySelector('footer.et-l--footer'));
  return out;
})()`);
console.log(JSON.stringify(boxes));

fs.mkdirSync('/workspace/agencia-web/referencia', { recursive: true });
for (const b of boxes) {
  if (!b.w || !b.h) continue;
  const r = await c.send('Page.captureScreenshot', {
    format: 'jpeg', quality: 82, captureBeyondViewport: true,
    clip: { x: b.x, y: b.y, width: b.w, height: b.h, scale: 1 },
  });
  const path = `/workspace/agencia-web/referencia/${b.name}.jpg`;
  fs.writeFileSync(path, Buffer.from(r.data, 'base64'));
  console.log('shot', path, b.w + 'x' + b.h);
}
process.exit(0);
