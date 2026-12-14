import fs from 'node:fs';

const raw = fs.readFileSync('/tmp/page-content.html', 'utf8');

const ATTR = /([a-zA-Z0-9_\-]+)\s*=\s*(?:»([^»]*)»|"([^"]*)"|'([^']*)')/g;
function parseAttrs(s) {
  const a = {};
  let m;
  ATTR.lastIndex = 0;
  while ((m = ATTR.exec(s))) a[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
  return a;
}

const TOKEN = /\[(\/?)([a-zA-Z0-9_]+)([^\[\]]*?)(\/?)\]/g;
let m;
const root = { tag: '#root', attrs: {}, children: [], text: '' };
const stack = [root];
let last = 0;
while ((m = TOKEN.exec(raw))) {
  const pre = raw.slice(last, m.index);
  if (pre) stack[stack.length - 1].text += pre;
  last = TOKEN.lastIndex;
  const [, slash, tag, attrStr, selfClose] = m;
  if (slash) {
    const top = stack.pop();
    if (top && top.tag !== tag) {
      // cerrar hasta encontrar
      while (stack.length > 1 && stack[stack.length - 1].tag !== tag) stack.pop();
      if (stack.length > 1) stack.pop();
    }
  } else {
    const node = { tag, attrs: parseAttrs(attrStr || ''), children: [], text: '' };
    stack[stack.length - 1].children.push(node);
    if (!selfClose) stack.push(node);
  }
}
if (raw.slice(last)) stack[stack.length - 1].text += raw.slice(last);

fs.writeFileSync('/workspace/agencia-web/scripts/divi.json', JSON.stringify(root, null, 1));

// resumen legible
const keep = ['admin_label','module_id','background_color','background_enable_color','background_image','background_size','background_position','background_repeat','bg_img','use_background_color_gradient','background_color_gradient_direction','background_color_gradient_stops','bottom_divider_style','bottom_divider_height','bottom_divider_flip','bottom_divider_color','top_divider_style','top_divider_height','top_divider_flip','top_divider_color','custom_padding','custom_margin','border_width_all','border_color_all','border_radius_all','box_shadow_style','box_shadow_color','module_class','text_orientation','button_text','button_url','url','button_alignment','content','align','animation','hover_enabled','module_preset','use_icon','icon','image','icon_color','icon_font_size','header_level','title','use_arrow','arrow_color','show_content','background_layout','fonts','heading_font','heading_text_align','heading_font_size','heading_text_color','body_font_size','body_text_color','body_line_height','body_font','title_font','title_font_size','title_text_color','header_font_size','header_text_color','header_font','header_text_align','text_font_size','text_text_color','font_size','text_color'];
function clean(o) {
  const out = {};
  for (const [k, v] of Object.entries(o)) {
    if (!keep.includes(k)) continue;
    if (v === '' || v === 'off' || v === 'default') continue;
    out[k] = v;
  }
  return out;
}
const lines = [];
function walk(n, d) {
  const ind = '  '.repeat(d);
  const at = clean(n.attrs);
  const txt = n.text.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  lines.push(`${ind}<${n.tag}> ${JSON.stringify(at)}`);
  if (txt) lines.push(`${ind}  TEXT: "${txt.slice(0, 900)}"`);
  // html crudo del text para estructura interna
  if (['et_pb_text', 'et_pb_code', 'et_pb_button', 'et_pb_blurb'].includes(n.tag) && n.text.trim()) {
    lines.push(`${ind}  HTML: ${n.text.replace(/\s+/g, ' ').trim().slice(0, 1200)}`);
  }
  n.children.forEach((c) => walk(c, d + 1));
}
walk(root, 0);
fs.writeFileSync('/workspace/agencia-web/scripts/divi-legible.txt', lines.join('\n'));
console.log('nodes', lines.length, 'bytes', lines.join('\n').length);
