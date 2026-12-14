import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
import fs from 'node:fs';
const { c } = await openPage('https://agencia.blis-corp.com/');
await setViewport(c, 1440, 1000);
await goto(c, 'https://agencia.blis-corp.com/');
const sel = {
  eyebrow: '.et_pb_text_0.line-before-sub-text',
  eyebrowP: '.et_pb_text_0.line-before-sub-text p',
  heroSub: '.et_pb_text_1',
  btnGreen: '.et_pb_button_0',
  btnPurple: '.et_pb_button_2',
  serviceCol: '.et_pb_section_1 .et_pb_row:nth-child(2) .et_pb_column',
  serviceTitle: '.et_pb_text_5',
  serviceText: '.et_pb_text_6',
  gradientTitle: '.et_pb_text_3 h2',
  testimonialCol: '.et_pb_section_9 .et_pb_row:nth-child(2) .et_pb_column',
  testimonialText: '.et_pb_text_35',
  testimonialBlurb: '.et_pb_blurb_3',
  testimonialName: '.et_pb_blurb_3 h4',
  pricingCol: '.et_pb_section_10 .et_pb_row_38 .et_pb_column',
  pricingBlurb: '.et_pb_blurb_9',
  pricingTitle: '.et_pb_blurb_9 h4',
  pricingPrice: '.et_pb_text_46',
  toolsCol: '.et_pb_section_12 .et_pb_row:nth-child(2) .et_pb_column',
  toolsBlurb: '.et_pb_blurb_54',
  toolsTitle: '.et_pb_blurb_54 h4',
  blogCard: '.et_pb_blog_0',
  footerCard: '.et_pb_section .et_pb_blurb_0_tb_footer',
  navLink: '.et_pb_menu_0_tb_header .menu-item a',
};
const res = await evaluate(c, `(() => {
  const sels = ${JSON.stringify(sel)};
  const out = {};
  for (const [k, s] of Object.entries(sels)) {
    const el = document.querySelector(s);
    if (!el) { out[k] = null; continue; }
    const s2 = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    out[k] = { w: Math.round(r.width), h: Math.round(r.height), font: s2.fontFamily.split(',')[0], size: s2.fontSize, weight: s2.fontWeight, lh: s2.lineHeight, color: s2.color, bg: s2.backgroundColor, br: s2.borderRadius, pad: s2.padding, mar: s2.margin, bs: s2.boxShadow, border: s2.border, ta: s2.textAlign, ls: s2.letterSpacing, bgimg: s2.backgroundImage.slice(0,120) };
  }
  out.__vars = (()=>{ const s=getComputedStyle(document.documentElement); return ['--gcid-8ebf9a87-ba2c-4ac0-af4c-d0ba45b603d5'].map(v=>v+'='+s.getPropertyValue(v)); })();
  return out;
})()`);
fs.writeFileSync('/workspace/agencia-web/scripts/styles-probe.json', JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1).slice(0, 6000));
process.exit(0);
