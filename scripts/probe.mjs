import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const URL='https://agencia.blis-corp.com/';
const { c, tab } = await openPage(URL);
await setViewport(c, 1440, 900);
await goto(c, URL);
console.log('tab', tab.url);
console.log(await evaluate(c, `JSON.stringify({url:location.href, ready:document.readyState, bodyLen:document.body.innerHTML.length, secCount:document.querySelectorAll('section.et_pb_section').length, allSec:document.querySelectorAll('section').length, title:document.title})`));
console.log(await evaluate(c, `(document.body.innerText||'').slice(0,600)`));
process.exit(0);
