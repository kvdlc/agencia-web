import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const URL='https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
const r = await evaluate(c, `(() => {
  const mc = document.querySelector('#main-content');
  const walk = (el, d) => {
    const rect = el.getBoundingClientRect();
    return {t: el.tagName.toLowerCase(), c: (el.className||'').toString().slice(0,120), h: Math.round(rect.height), y: Math.round(rect.top+scrollY), k: d<5 ? [...el.children].map(x=>walk(x,d+1)) : []};
  };
  return JSON.stringify(walk(mc,0));
})()`);
const t = JSON.parse(r);
const lines=[];
const show = (n, d=0) => {
  lines.push(' '.repeat(d) + `${n.t} .${n.c} [y${n.y} h${n.h}]`);
  (n.k||[]).forEach(k => show(k, d+1));
};
show(t);
console.log(lines.slice(0,120).join('\n'));
console.log('total main-content height', t.h);
process.exit(0);
