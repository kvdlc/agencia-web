import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await c.send('Network.enable'); await c.send('Network.setCacheDisabled',{cacheDisabled:true});
await goto(c, 'http://10.0.1.25:3007/');
console.log('lazy attrs:', await evaluate(c, `[...document.images].filter(i=>i.loading==='lazy').length`));
console.log('sec5 imgs:', await evaluate(c, `(() => { const s=document.querySelectorAll('main > section')[5]; return JSON.stringify([...s.querySelectorAll('img')].map(i=>({f:i.src.split('/').pop(), ok:i.complete&&i.naturalWidth>0, nw:i.naturalWidth, loading:i.loading, dec:i.decoding}))); })()`));
// scroll to section 5
await evaluate(c, `(() => { const s=document.querySelectorAll('main > section')[5]; s.scrollIntoView(); document.documentElement.style.scrollBehavior='auto'; s.scrollIntoView(); })()`);
await sleep(2500);
console.log('after scroll:', await evaluate(c, `(() => { const s=document.querySelectorAll('main > section')[5]; return JSON.stringify([...s.querySelectorAll('img')].map(i=>({f:i.src.split('/').pop(), ok:i.complete&&i.naturalWidth>0, nw:i.naturalWidth}))); })()`));
process.exit(0);
