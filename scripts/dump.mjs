import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
import fs from 'node:fs';
const URL='https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
const r = await evaluate(c, `(() => {
  const walk = (el, d) => {
    if (d > 3) return null;
    const kids = [...el.children].map(k => walk(k, d+1)).filter(Boolean);
    const r = el.getBoundingClientRect();
    return {tag: el.tagName.toLowerCase(), cls: el.className && el.className.toString().slice(0,140), id: el.id, h: Math.round(r.height), kids};
  };
  return JSON.stringify(walk(document.querySelector('#et-boc')||document.body, 0));
})()`);
fs.writeFileSync('/tmp/tree.json', r);
console.log('ok', r.length);
const t = JSON.parse(r);
const show = (n, d=0) => {
  if (d > 2) return;
  console.log(' '.repeat(d*2) + n.tag + (n.id?'#'+n.id:'') + ' .' + (n.cls||'') + ' [' + n.h + ']');
  (n.kids||[]).forEach(k => show(k, d+1));
};
show(t);
process.exit(0);
