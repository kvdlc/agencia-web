import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 1000);
await goto(c, 'https://agencia.blis-corp.com/');
const r = await evaluate(c, `(() => {
  const out = {};
  const clean = s => (s||'').replace(/\\s+/g,' ').trim();
  const dump = (root) => {
    if (!root) return null;
    return {
      html: root.innerHTML.slice(0, 20000).replace(/\\s+/g,' '),
      text: clean(root.innerText).slice(0, 3000),
      imgs: [...root.querySelectorAll('img')].map(i=>({src: i.currentSrc||i.src, alt:i.alt, w: i.naturalWidth, h: i.naturalHeight})),
      links: [...root.querySelectorAll('a')].map(a=>({t:clean(a.innerText), h:a.href})),
      style: (()=>{const s=getComputedStyle(root); return {bg:s.backgroundColor, color:s.color, pad:s.padding, font:s.fontFamily};})(),
    };
  };
  out.header = dump(document.querySelector('header.et-l--header'));
  out.footer = dump(document.querySelector('footer.et-l--footer'));
  out.bodyFont = getComputedStyle(document.body).fontFamily;
  out.bodyBg = getComputedStyle(document.body).backgroundColor;
  return out;
})()`);
console.log(JSON.stringify(r, null, 1).slice(0, 12000));
