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
      let col = n.parentElement.closest('.et_pb_column');
      const sec = n.parentElement.closest('.et_pb_section');
      const r2 = (el) => { if(!el) return null; const b = el.getBoundingClientRect(); return {top: Math.round(b.top+scrollY), left: Math.round(b.left), w: Math.round(b.width), h: Math.round(b.height)}; };
      res.push({
        sec: (sec.className.match(/et_pb_section_\\d+/)||['?'])[0],
        secTop: r2(sec)?.top,
        colCls: col ? col.className : null,
        colRect: r2(col),
        parentChain: (() => { const a=[]; let e=n.parentElement; for(let i=0;i<5&&e;i++){a.push(e.tagName+'.'+(e.className||'').toString().slice(0,60)); e=e.parentElement;} return a; })(),
        text: n.nodeValue.replace(/[\\u200b\\u00a0]/g, ' ').replace(/\\s+/g, ' ').trim()
      });
    }
  }
  return res;
})()`);
fs.writeFileSync('shortcodes-full.json', JSON.stringify(r, null, 1));
r.forEach((x,i)=>console.log('\n==='+i+' '+x.sec+' top'+x.secTop+' col='+x.colCls+' rect='+JSON.stringify(x.colRect)+'\n'+x.text));
process.exit(0);
