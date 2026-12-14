import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/dom.json', 'utf8'));
const L = [];
const push = (s = '') => L.push(s);
push('# INVENTARIO DOM — agencia.blis-corp.com (1440px)');
push('');
for (const s of d.sections) {
  push(`\n## SECCIÓN ${s.index} · y=${s.top} h=${s.height} · bg=${s.bgColor}${s.bgImage ? ' · bgimg=' + s.bgImage : ''}`);
  push(`cls: ${s.cls}`);
  for (const r of s.rows) {
    push(`  ROW ${r.ri} w=${r.width} h=${r.height} bg=${r.bgColor}${r.bgImage ? ' bgimg=' + r.bgImage.split('/').pop() : ''}`);
    for (const c of s.rows.length ? r.cols : []) {
      push(`    COL ${c.ci} w=${c.width} h=${c.height}`);
      for (const m of c.modules) {
        push(`      MOD w=${m.w} h=${m.h} ${m.cls.split(' ').slice(0, 4).join('.')}`);
        const t = m.text.replace(/\n+/g, ' ¶ ');
        if (t) push(`        TXT: ${t.slice(0, 1200)}`);
        for (const h of m.headings) push(`        H: [${h.tag}] "${h.text.slice(0, 300)}" color=${h.color} size=${h.size} w=${h.weight} f=${h.family.split(',')[0]}`);
        for (const im of m.imgs) push(`        IMG: ${im.src} alt="${im.alt}" render=${im.dw}x${im.dh} nat=${im.w}x${im.h}`);
        for (const b of m.bgs) push(`        BG: ${b}`);
        for (const a of m.links) if (a.text) push(`        LINK: "${a.text.slice(0, 120)}" -> ${a.href}`);
      }
    }
    if (!r.cols.length) for (const m of r.modules) push(`    MOD(direct) ${m.cls}`);
  }
}
fs.writeFileSync('/workspace/agencia-web/scripts/dom-legible.txt', L.join('\n'));
console.log('lines', L.length, 'bytes', L.join('\n').length);
