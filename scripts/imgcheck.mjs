import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await c.send('Network.enable'); await c.send('Network.setCacheDisabled',{cacheDisabled:true});
await goto(c, 'http://10.0.1.25:3007/');
await sleep(1500);
console.log(await evaluate(c, `JSON.stringify([...document.images].map(i=>({src:i.currentSrc.split('/').pop()||i.src, ok:i.complete&&i.naturalWidth>0, nw:i.naturalWidth})).filter(x=>!x.ok), null, 1)`));
console.log(await evaluate(c, `(() => { const i=[...document.images].find(x=>/ilustracion-web-design/.test(x.src)); return i ? i.outerHTML.slice(0,300) : 'no img'; })()`));
process.exit(0);
