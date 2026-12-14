import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 1000);
await goto(c, 'https://agencia.blis-corp.com/');
const r = await evaluate(c, `(() => {
  const g = (s) => [...document.querySelectorAll(s)].map(el => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return {w: Math.round(r.width), h: Math.round(r.height), bg: cs.backgroundColor, br: cs.borderRadius, border: cs.borderTopWidth+' '+cs.borderTopColor, sh: cs.boxShadow.slice(0,60), opacity: cs.opacity};
  });
  return JSON.stringify({
    testimonios: g('.et_pb_section_9 .et_pb_row:nth-child(2) .et_pb_column'),
    pricing_monthly: g('.pt-v3-month-item .et_pb_column'),
    pricing_yearly: g('.pt-v3-year-item .et_pb_column'),
    tools_grid: g('.et_pb_section_12 .et_pb_row:nth-child(2) .et_pb_column, .et_pb_section_12 .et_pb_row:nth-child(3) .et_pb_column'),
    blog: g('.et_pb_section_13 .et_pb_row:nth-child(2) .et_pb_column'),
    logos: g('.et_pb_section_4 .et_pb_column'),
  }, null, 1);
})()`);
console.log(r);
process.exit(0);
