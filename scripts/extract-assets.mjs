import fs from 'node:fs';

const root = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/divi.json', 'utf8'));
const IMG_ATTRS = ['src', 'background_image', 'image', 'bg_img'];
const urls = new Map(); // url -> {alt, kind, ids}

function walk(n, ctx) {
  const a = n.attrs || {};
  for (const k of IMG_ATTRS) {
    const v = a[k];
    if (v && /^https?:\/\/agencia\.blis-corp\.com\/wp-content\/uploads\//.test(v)) {
      urls.set(v, { alt: a.alt || a.title_text || a.title || '', kind: n.tag, attr: k });
    }
  }
  n.children.forEach((c) => walk(c, ctx));
}
walk(root, null);

// carruseles / galerías
const galleries = [];
function walkGal(n) {
  if (n.tag === 'dsm_image_carousel') {
    const ids = (n.attrs.gallery_ids || '').split(',').map((x) => x.trim()).filter(Boolean);
    galleries.push({ ids, attrs: n.attrs });
  }
  n.children.forEach(walkGal);
}
walkGal(root);

const out = {
  images: [...urls.entries()].map(([url, meta]) => ({ url, ...meta })),
  galleries: galleries.map((g) => ({ ids: g.ids, count: g.ids.length, attrs: g.attrs })),
};
fs.writeFileSync('/workspace/agencia-web/scripts/assets.json', JSON.stringify(out, null, 1));
console.log('imagenes directas:', out.images.length, 'galerias:', galleries.length, galleries.map((g) => g.ids.length));
