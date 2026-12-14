import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
import fs from 'node:fs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 900);
await goto(c, 'https://agencia.blis-corp.com/');
const r = await evaluate(c, `(() => {
  const g = (root) => [...root.querySelectorAll('img')].map(i => ({
    src: (i.dataset.src || i.currentSrc || i.src || '').split('?')[0],
    alt: i.alt, cls: i.className.slice(0,60), w: i.width, h: i.height
  })).filter(x => /wp-content\\/uploads/.test(x.src));
  return { header: g(document.querySelector('header.et-l--header')), footer: g(document.querySelector('footer.et-l--footer')) };
})()`);
fs.writeFileSync('hf-images.json', JSON.stringify(r, null, 1));
console.log('header', r.header.length, 'footer', r.footer.length);
r.footer.slice(0,8).forEach(x=>console.log(x.src.split('/').pop(), '|', x.alt.slice(0,40)));
process.exit(0);
