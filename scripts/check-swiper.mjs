import { openPage, goto, evaluate, setViewport, sleep } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3008/');
await setViewport(c, 1440, 1000);
await c.send('Network.enable');
await goto(c, 'http://10.0.1.25:3008/');
await sleep(2500);
console.log(await evaluate(c, `JSON.stringify({
  swipers: document.querySelectorAll('.swiper-initialized').length,
  slides: document.querySelectorAll('.swiper-slide').length,
  imgBad: [...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).length,
  overflow: document.documentElement.scrollWidth > window.innerWidth,
  typing: !!document.querySelector('.typing-palabra'),
  glitch: document.querySelectorAll('.glitch__capa').length,
  form: !!document.querySelector('form input[name="nombre"]')
}, null, 1)`));
process.exit(0);
