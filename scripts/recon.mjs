import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
import fs from 'node:fs';

const URL = 'https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
await evaluate(c, `window.scrollTo(0, document.body.scrollHeight);`);
await new Promise(r => setTimeout(r, 1200));
await evaluate(c, `window.scrollTo(0, 0);`);
await new Promise(r => setTimeout(r, 800));

const outline = await evaluate(c, `(() => {
  const out = { title: document.title, sections: [] };
  const secs = [...document.querySelectorAll('body > #page-container section.et_pb_section, #et-boc section.et_pb_section')];
  const uniq = [...new Set(secs)];
  out.sectionCount = uniq.length;
  uniq.forEach((s, i) => {
    const rows = [...s.querySelectorAll(':scope > .et_pb_row, :scope > .et_pb_with_border, :scope > div')].map(r => r.className);
    out.sections.push({
      i, id: s.id, cls: s.className,
      top: Math.round(s.getBoundingClientRect().top + window.scrollY),
      h: Math.round(s.getBoundingClientRect().height),
      rows: rows.slice(0, 6),
      text: (s.innerText || '').replace(/\\s+/g,' ').trim().slice(0, 260),
    });
  });
  return out;
})()`);
fs.writeFileSync('/workspace/agencia-web/scripts/outline.json', JSON.stringify(outline, null, 2));
console.log('sections:', outline.sectionCount);
outline.sections.forEach(s => console.log(s.i, s.h + 'px', '|', s.cls.slice(0,80), '|', s.text.slice(0, 150)));
process.exit(0);
