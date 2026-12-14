import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const URL='https://agencia.blis-corp.com/';
const { c } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
console.log(await evaluate(c, `(() => {
  const pc = document.querySelector('#page-container') || document.body;
  const kids = [...pc.children].map(e=>({tag:e.tagName, id:e.id, cls:e.className, h:Math.round(e.getBoundingClientRect().height)}));
  return JSON.stringify({kids, etpb: document.querySelectorAll('[class*="et_pb_section"]').length, dsm: document.querySelectorAll('[class*="dsm_"]').length}, null, 1);
})()`));
process.exit(0);
