import { openPage, goto, evaluate, setViewport } from './cdp.mjs';
const { c } = await openPage('http://10.0.1.25:3007/');
await setViewport(c, 1440, 1000);
await goto(c, 'http://10.0.1.25:3007/');
console.log(await evaluate(c, `(() => {
  const box = document.querySelector('.carrusel-blog');
  const sw = box.querySelector('.swiper');
  const slide = box.querySelector('.swiper-slide');
  return JSON.stringify({
    boxW: box.getBoundingClientRect().width,
    swW: sw.getBoundingClientRect().width,
    swStyle: sw.getAttribute('style'),
    slideStyle: slide.getAttribute('style'),
    wrapperStyle: box.querySelector('.swiper-wrapper').getAttribute('style'),
    cssSlideW: getComputedStyle(slide).width,
  }, null, 1);
})()`));
process.exit(0);
