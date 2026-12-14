import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
import fs from 'node:fs';

const URL = 'https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
// activar lazy load: recorrer la página
await evaluate(c, `(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
  window.scrollTo(0, 0);
})()`);
await sleep(1500);

const data = await evaluate(c, `(() => {
  const clean = (s) => (s || '').replace(/[\\u200b\\u00a0]/g, ' ').replace(/[ \\t]+/g, ' ').trim();
  const secs = [...document.querySelectorAll('#main-content .et_builder_inner_content > .et_pb_section')];
  const bgImg = (el) => {
    const s = getComputedStyle(el);
    const bi = s.backgroundImage;
    if (bi && bi !== 'none') {
      const m = bi.match(/url\\(["']?([^"')]+)["']?\\)/);
      if (m) return m[1];
    }
    return null;
  };
  const out = [];
  secs.forEach((sec, i) => {
    const r = sec.getBoundingClientRect();
    const s = getComputedStyle(sec);
    const sdata = {
      index: i,
      cls: sec.className,
      top: Math.round(r.top + scrollY),
      height: Math.round(r.height),
      bgColor: s.backgroundColor,
      bgImage: bgImg(sec),
      bgSize: s.backgroundSize,
      bgPos: s.backgroundPosition,
      pad: s.padding,
      rows: [],
    };
    const rows = [...sec.querySelectorAll(':scope > .et_pb_row, :scope > .et_pb_fullwidth_code, :scope > .et_pb_module')];
    rows.forEach((row, ri) => {
      const rr = row.getBoundingClientRect();
      const rowInfo = {
        ri, cls: row.className, top: Math.round(rr.top + scrollY), height: Math.round(rr.height),
        width: Math.round(rr.width), bgColor: getComputedStyle(row).backgroundColor, bgImage: bgImg(row),
        cols: [], modules: [],
      };
      if (row.classList.contains('et_pb_row')) {
        const cols = [...row.querySelectorAll(':scope > .et_pb_column')];
        cols.forEach((col, ci) => {
          const cr = col.getBoundingClientRect();
          const colInfo = { ci, cls: col.className, width: Math.round(cr.width), top: Math.round(cr.top + scrollY), height: Math.round(cr.height), bgColor: getComputedStyle(col).backgroundColor, bgImage: bgImg(col), modules: [] };
          const mods = [...col.querySelectorAll(':scope > .et_pb_module, :scope > .et_pb_module_wrapper, :scope > .et_pb_button_module_wrapper')];
          mods.forEach((m) => {
            const mr = m.getBoundingClientRect();
            const cs = getComputedStyle(m);
            const imgs = [...m.querySelectorAll('img')].map(im => ({ src: im.currentSrc || im.src, alt: im.alt, w: im.naturalWidth, h: im.naturalHeight, dw: Math.round(im.getBoundingClientRect().width), dh: Math.round(im.getBoundingClientRect().height) }));
            const bgs = [...m.querySelectorAll('*')].map(e => bgImg(e)).filter(Boolean);
            const links = [...m.querySelectorAll('a')].map(a => ({ text: clean(a.innerText), href: a.href, cls: a.className }));
            const hs = [...m.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({ tag: h.tagName, text: clean(h.innerText), color: getComputedStyle(h).color, size: getComputedStyle(h).fontSize, weight: getComputedStyle(h).fontWeight, family: getComputedStyle(h).fontFamily, lh: getComputedStyle(h).lineHeight }));
            colInfo.modules.push({
              cls: m.className,
              top: Math.round(mr.top + scrollY), w: Math.round(mr.width), h: Math.round(mr.height),
              text: clean(m.innerText).slice(0, 4000),
              html: m.innerHTML.slice(0, 6000),
              imgs, bgs, links, headings: hs,
              bgColor: cs.backgroundColor, bgImage: bgImg(m), color: cs.color, fontFamily: cs.fontFamily, fontSize: cs.fontSize,
              pad: cs.padding,
            });
          });
          rowInfo.cols.push(colInfo);
        });
      }
      sdata.rows.push(rowInfo);
    });
    out.push(sdata);
  });
  return { title: document.title, sections: out, bodyHeight: document.body.scrollHeight };
})()`);

fs.writeFileSync('/workspace/agencia-web/scripts/dom.json', JSON.stringify(data, null, 1));
console.log('sections', data.sections.length, 'height', data.bodyHeight);
for (const s of data.sections) {
  console.log('#', s.index, 'h' + s.height, 'bg', s.bgColor, s.bgImage ? 'IMG:' + s.bgImage.split('/').pop() : '', '|', (s.rows[0]?.cols?.[0]?.modules?.[0]?.text || '').slice(0, 80).replace(/\\n/g, ' '));
}
process.exit(0);
