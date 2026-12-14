import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await c.send('Network.enable'); await c.send('Network.setCacheDisabled',{cacheDisabled:true});
await goto(c, 'http://10.0.1.25:3007/');
await sleep(2000);
console.log(await evaluate(c, `(async () => {
  const total = document.images.length;
  const bad = [...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).length;
  const r = await fetch('/img/agencia/nivel-ilustracion.webp');
  const txt = (await r.arrayBuffer()).byteLength;
  const r2 = await fetch('/img/agencia/hero-ilustracion-3d.webp');
  const txt2 = (await r2.arrayBuffer()).byteLength;
  return JSON.stringify({total, bad, nivel: [r.status, r.headers.get('content-type'), txt], hero: [r2.status, r2.headers.get('content-type'), txt2]});
})()`));
process.exit(0);
