import fs from 'node:fs';
const root = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/divi.json', 'utf8'));

const strip = (html = '') =>
  html
    .replace(/<\/?p>/g, ' ')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&#8217;|&#039;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8230;/g, '…')
    .replace(/\s+/g, ' ')
    .trim();

const out = [];
let secIdx = -1;
function walk(n) {
  if (n.tag === 'et_pb_section') {
    secIdx++;
    out.push({ tipo: 'section', i: secIdx, label: n.attrs.admin_label || '', id: n.attrs.module_id || '', bg: n.attrs.background_color || '', bgimg: n.attrs.background_image || '', divider: n.attrs.bottom_divider_style || '', cls: n.attrs.module_class || '' });
    n.children.forEach(walk);
    return;
  }
  if (n.tag === 'et_pb_row') {
    out.push({ tipo: 'row', i: secIdx, bg: n.attrs.background_color || '', cls: n.attrs.module_class || '', pad: n.attrs.custom_padding || '', id: n.attrs.module_id || '' });
    n.children.forEach(walk);
    return;
  }
  if (n.tag === 'et_pb_column') {
    out.push({ tipo: 'col', i: secIdx, bg: n.attrs.background_color || '', bgimg: n.attrs.background_image || '', cls: n.attrs.module_class || '', pad: n.attrs.custom_padding || '' });
    n.children.forEach(walk);
    return;
  }
  const text = strip(n.text);
  const item = { tipo: n.tag, i: secIdx, text, html: n.text.replace(/\s+/g, ' ').trim() };
  for (const k of ['title', 'src', 'alt', 'button_text', 'button_url', 'image', 'icon', 'content', 'header_font_size', 'text_font_size', 'body_font_size', 'text_text_color', 'header_text_color', 'background_color', 'border_radii', 'border_color_all', 'button_bg_color', 'button_text_color', 'button_border_radius', 'icon_color', 'use_icon', 'posts_number', 'module_class', 'custom_padding', 'custom_margin', 'box_shadow_style', 'text_orientation', 'header_text_align', 'show_divider', 'glitch_text', 'before_text', 'notation_text', 'notation_color', 'typing_effect', 'before_typing_effect', 'after_typing_effect']) {
    if (n.attrs[k]) item[k] = n.attrs[k];
  }
  out.push(item);
  n.children.forEach(walk);
}
walk(root);
fs.writeFileSync('/workspace/agencia-web/scripts/content-dump.json', JSON.stringify(out, null, 1));
console.log('nodos', out.length);
