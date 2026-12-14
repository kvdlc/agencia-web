import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
import fs from 'node:fs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 1000);
await goto(c, 'https://agencia.blis-corp.com/');
await evaluate(c, `(async () => { const h=document.body.scrollHeight; for (let y=0;y<h;y+=500){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0); })()`);
await sleep(1500);
await evaluate(c, `(() => {
  const st = document.createElement('style'); st.id='kill-anim';
  st.textContent = '.et_animated{opacity:1!important;transform:none!important;animation:none!important;transition:none!important} .et_pb_newsletter, .et-pb-active-slide{opacity:1!important}';
  document.head.appendChild(st);
  document.querySelectorAll('[data-flickity], .et_pb_slider').forEach(e=>{});
  return 1;
})()`);
await sleep(1000);
const boxes = await evaluate(c, `(() => {
  const out = [];
  const add = (name, el) => { if(!el) return; const r = el.getBoundingClientRect(); out.push({name, x: Math.round(r.left+scrollX), y: Math.round(r.top+scrollY), w: Math.round(r.width), h: Math.round(r.height)}); };
  add('00-header', document.querySelector('header.et-l--header'));
  document.querySelectorAll('#main-content .et_builder_inner_content > .et_pb_section').forEach((s,i)=>add('sec-'+String(i).padStart(2,'0'), s));
  add('14-footer', document.querySelector('footer.et-l--footer'));
  return out;
})()`);
for (const b of boxes) {
  if (!b.w || !b.h) continue;
  const r = await c.send('Page.captureScreenshot', { format:'jpeg', quality:82, captureBeyondViewport:true, clip:{x:b.x,y:b.y,width:b.w,height:b.h,scale:1} });
  fs.writeFileSync(`/workspace/agencia-web/referencia/${b.name}.jpg`, Buffer.from(r.data,'base64'));
  console.log('shot', b.name, b.w+'x'+b.h);
}
process.exit(0);
