import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
import fs from 'node:fs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 900);
await goto(c, 'https://agencia.blis-corp.com/');
const r = await evaluate(c, `(() => {
  const res = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (n.nodeValue && n.nodeValue.includes('[dsm_')) {
      const p = n.parentElement;
      res.push({ tag: p.tagName, cls: (p.className||'').toString(), sec: (() => { let e=p; while(e && !/et_pb_section_/.test(e.className||'')) e=e.parentElement; return e ? (e.className.match(/et_pb_section_\\d+/)||['?'])[0] : '?' })(), text: n.nodeValue.slice(0, 900) });
    }
  }
  return res;
})()`);
fs.writeFileSync('shortcodes.json', JSON.stringify(r, null, 1));
console.log('count', r.length);
r.forEach((x,i)=>console.log(i, x.sec, x.tag, x.cls.slice(0,50), '::', x.text.slice(0,120)));
process.exit(0);
