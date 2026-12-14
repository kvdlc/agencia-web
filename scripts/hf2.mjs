import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
import fs from 'node:fs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 900);
await goto(c, 'https://agencia.blis-corp.com/');
await evaluate(c, `window.scrollTo(0,0)`); await sleep(800);
// screenshot top viewport (header visible)
let r = await c.send('Page.captureScreenshot', { format:'jpeg', quality:85 });
fs.writeFileSync('/workspace/agencia-web/referencia/00-header-viewport.jpg', Buffer.from(r.data,'base64'));
const data = await evaluate(c, `(() => {
  const clean = s => (s||'').replace(/\\u200b/g,'').replace(/\\s+/g,' ').trim();
  const dump = (root) => {
    if (!root) return null;
    const rows = [...root.querySelectorAll('.et_pb_row')].map(row => ({
      cls: row.className,
      text: clean(row.innerText).slice(0, 800),
      imgs: [...row.querySelectorAll('img')].map(i=>({src:(i.currentSrc||i.src).split('?')[0], alt:i.alt, w:i.naturalWidth, h:i.naturalHeight})),
      links: [...row.querySelectorAll('a')].map(a=>({t:clean(a.innerText).slice(0,80), h:a.href})).filter(x=>x.t),
      color: getComputedStyle(row).backgroundColor,
    }));
    return { bg: getComputedStyle(root).backgroundColor, rows };
  };
  return {
    header: dump(document.querySelector('header.et-l--header')),
    footer: dump(document.querySelector('footer.et-l--footer')),
    bodyFont: getComputedStyle(document.body).fontFamily,
  };
})()`);
fs.writeFileSync('/workspace/agencia-web/scripts/header-footer.json', JSON.stringify(data, null, 1));
console.log('ok', data.header.rows.length, data.footer.rows.length);
