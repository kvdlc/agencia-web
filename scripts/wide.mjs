import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await goto(c, 'http://10.0.1.25:3007/');
console.log(await evaluate(c, `(() => {
  const all = [...document.querySelectorAll('*')];
  const w = all.map(e => ({ tag: e.tagName, cls: (e.className||'').toString().slice(0,80), right: Math.round(e.getBoundingClientRect().right), width: Math.round(e.getBoundingClientRect().width) })).filter(x => x.right > 2000).sort((a,b)=>b.right-a.right).slice(0,12);
  return JSON.stringify(w, null, 1);
})()`));
process.exit(0);
