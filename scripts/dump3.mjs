import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const URL='https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
console.log(await evaluate(c, `(() => {
  const all = [...document.querySelectorAll('#main-content *')];
  const m = {};
  all.forEach(e => (e.className||'').toString().split(/\\s+/).forEach(x => { if (/^(dsm|et_pb_|swiper|dnxte)/.test(x)) m[x]=(m[x]||0)+1; }));
  const mods = all.filter(e=>e.className && /et_pb_module/.test(e.className)).map(e=>e.className.toString().split(/\\s+/).slice(0,3).join('.'));
  return JSON.stringify({total: all.length, modules: mods, dsmKeys: Object.keys(m).filter(k=>k.startsWith('dsm'))}, null, 1);
})()`));
process.exit(0);
