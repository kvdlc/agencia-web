import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await c.send('Network.enable'); await c.send('Network.setCacheDisabled',{cacheDisabled:true});
await goto(c, 'http://10.0.1.25:3007/');
await evaluate(c, `(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));}})()`);
await sleep(3000);
console.log(await evaluate(c, `JSON.stringify({
  total: document.images.length,
  bad: [...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src.split('/').pop()).slice(0,12),
  manual: null
}, null, 1)`));
console.log(await evaluate(c, `new Promise(res => { const im = new Image(); im.onload=()=>res('load ok '+im.naturalWidth); im.onerror=(e)=>res('error'); im.src='/img/agencia/nivel-ilustracion.webp'; setTimeout(()=>res('timeout'),5000); })`));
process.exit(0);
