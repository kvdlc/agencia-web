import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const OUT = '/workspace/agencia-web/public/img/agencia';
const RAW = '/tmp/agencia-raw';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(RAW, { recursive: true });

const overrides = {
  'IMAGEN-PORTADA-3-1.png': 'hero-ilustracion-3d',
  'arrow.png': 'hero-flecha',
  'bg-services-4.png': 'servicio-fondo',
  'Creacion-de-logo.png': 'servicio-logo',
  'Manual-de-marca.png': 'servicio-manual-marca',
  'Editor-de-video.png': 'servicio-video',
  'generacion-de-contenido.png': 'servicio-contenido',
  'mini-web.png': 'servicio-miniweb',
  'pagina-web.png': 'servicio-pagina-web',
  'cloud.png': 'nube',
  'Brochure-Blis-Corp-Publicidadgthjdkfa.png': 'nivel-ilustracion',
  'mobile-app-2-480x890-1.png': 'app-movil-1',
  'mobile-app-3-1-480x892-1.png': 'app-movil-2',
  'chart-icon-1.png': 'grafico-crecimiento',
  'bell.png': 'campana',
  'mobile-app-2-480x890-2.png': 'app-movil-3',
  'atlas-logo.png': 'marca-atlas',
  'dm-logo-2.png': 'marca-dm',
  'logo-avanti-business-2.png': 'marca-avanti',
  'divi-seo-logo.png': 'marca-diviseo',
  'vision-logo-1.png': 'marca-vision',
  'color-palette.png': 'ilustracion-paleta',
  'marte.png': 'esfera-marte',
  'web-design-page.png': 'ilustracion-web-design',
  'picture-1.png': 'ilustracion-imagenes',
  'wireframe-1.jpg': 'nosotros-wireframe',
  'ui-wireframe-mobile.png': 'nosotros-ui-movil',
  'step-1.png': 'paso-1',
  'step-2.png': 'paso-2',
  'icon-3.png': 'paso-3',
  'arrow-steps.png': 'paso-flecha',
  'planets-1.png': 'fondo-planetas',
  'rocket-383x700-1.png': 'cohete',
  'customer-5.png': 'testimonio-irene',
  'customer.png': 'testimonio-jose',
  'customer-6.png': 'testimonio-juan',
  'customer-4.png': 'testimonio-valeria',
  '461083892_1507365616622199_8526680420156406999_n.jpg': 'testimonio-gabriela',
  'Captura-de-pantalla-2024-12-16-125725.png': 'testimonio-alejandro',
  'arrow-1-3.png': 'precios-flecha',
  'IMAGEN-PORTADA-2.png': 'precios-promo',
  'brush-tool-75.png': 'icono-pincel',
  'chart-icon.png': 'icono-grafico',
  'color-wheel-75.png': 'icono-rueda',
  'paint-bucket-75x94-1.png': 'icono-cubo',
  'website-launch-1-1.png': 'icono-lanzamiento',
  'Brochure-Blis-Corp-Publicidaddfhgdsfh.png': 'cta-fondo',
  'pen-tool.png': 'herramienta-logos',
  'text-editor.png': 'herramienta-manual',
  'Brochure-Blis-Corp-Publicidadasga-agf.png': 'herramienta-video',
  'notebook.png': 'herramienta-contenido',
  'Brochure-Blis-Corp-Publicidadadfsadga.png': 'herramienta-publicidad',
  'color-combinations.png': 'herramienta-diseno',
  'Brochure-Blis-Corp-Publicidadgfadgafg.png': 'herramienta-miniwebs',
  'Brochure-Blis-Corp-Publicidaddhfghd.png': 'herramienta-paginas-web',
  'Logo-blis-creative-1.png': 'logo-blis',
  'Black-and-Yellow-Creative-Agency-Logo.png': 'menu-logo',
  'menu-circular.png': 'menu-icono',
  'slide-in-icon-1.png': 'menu-icono-1',
  'slide-in-icon-2.png': 'menu-icono-2',
  'slide-in-icon-3-2.png': 'menu-icono-3',
  'slide-in-icon-4.png': 'menu-icono-4',
  'slide-in-icon-5.png': 'menu-icono-5',
  'team-network-60.png': 'habilidad-equipo',
  'chart-60.png': 'habilidad-resultados',
  'experience-60.png': 'habilidad-experiencia',
  'paint-bucket-1-1.png': 'footer-cubo',
  'bell-1-1.png': 'footer-campana',
  'Logo-blis-agencia-positivo.png': 'logo-blis-blanco',
};

const assets = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/assets.json', 'utf8'));
const hf = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/hf-images.json', 'utf8'));
const media = JSON.parse(fs.readFileSync('/tmp/media.json', 'utf8'));
const byId = new Map(media.map((m) => [String(m.id), m]));

const jobs = new Map(); // out base -> url
const norm = (u) => u.split('?')[0];

function addDirect(url, fallbackName) {
  const base = decodeURIComponent(norm(url).split('/').pop());
  const out = overrides[base] || fallbackName;
  if (!out) return;
  if (!jobs.has(out)) jobs.set(out, norm(url));
}

// imágenes directas del builder
for (const im of assets.images) addDirect(im.url, null);

// header + footer (solo no-blog)
for (const im of hf.header) {
  const base = im.src.split('/').pop();
  if (base.includes('bandera')) continue;
  addDirect(im.src, null);
}
for (const im of [...hf.footer.slice(12), ...hf.footer.filter((x) => /team-network|chart-60|experience-60|paint-bucket|bell-1|Logo-blis-agencia/.test(x.src))]) {
  addDirect(im.src, null);
}

// galerías de portafolio
const brandNames = ['paz-soldan', 'petverso', 'prisma-motors', 'cultivo-vivo'];
const galleryJobs = [];
assets.galleries.forEach((g, gi) => {
  g.ids.forEach((id, k) => {
    const m = byId.get(String(id));
    if (!m) return;
    const out = `portafolio-${brandNames[gi]}-${String(k + 1).padStart(2, '0')}`;
    galleryJobs.push({ out, url: m.source_url, alt: m.alt_text || '' });
  });
});

// portadas de los flipbox (primer imagen de cada galería) ya incluidas vía direct? no: las agregamos
const flipCovers = {
  '1.png': 'marca-paz-soldan-portada',
  'Manual-de-marca-Paz-Soldan-FC.png': 'marca-paz-soldan-manual',
  '1-1.png': 'marca-petverso-portada',
  'Marca-PetVerso-Fondo-8.png': 'marca-petverso-manual',
  'LOGO-1-PRISMA-MOTORS.png': 'marca-prisma-portada',
  'LOGO-PARA-PERFIL-DE-RRSS-PRISMA-MOTORS-1.png': 'marca-prisma-manual',
  '11-1.png': 'marca-cultivo-portada',
  '21-1.png': 'marca-cultivo-manual',
};
const root = JSON.parse(fs.readFileSync('/workspace/agencia-web/scripts/divi.json', 'utf8'));
(function walk(n) {
  for (const k of ['background_image', 'image']) {
    const v = n.attrs && n.attrs[k];
    if (v && /wp-content\/uploads/.test(v)) {
      const base = decodeURIComponent(norm(v).split('/').pop());
      if (flipCovers[base] && !jobs.has(flipCovers[base])) jobs.set(flipCovers[base], norm(v));
    }
  }
  n.children.forEach(walk);
})(root);

const all = [...[...jobs.entries()].map(([out, url]) => ({ out, url })), ...galleryJobs];
console.log('total a descargar:', all.length);

const sharpMax = process.env.MAXW || '1400';
function convertOne(inFile, outFile) {
  const out = outFile + '.webp';
  execFileSync('convert', [inFile, '-auto-orient', '-resize', sharpMax + 'x' + sharpMax + '>', '-background', 'none', '-define', 'webp:method=6', '-quality', '82', out], { stdio: 'pipe' });
  const sz = fs.statSync(out).size;
  if (sz > 400 * 1024) {
    execFileSync('convert', [inFile, '-auto-orient', '-resize', '1000x1000>', '-background', 'none', '-define', 'webp:method=6', '-quality', '72', out], { stdio: 'pipe' });
  }
  return out;
}

async function download(job) {
  const ext = (job.url.match(/\.(png|jpe?g|webp|gif)/i) || ['.png'])[0];
  const rawFile = path.join(RAW, job.out + ext);
  const res = await fetch(job.url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + job.url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(rawFile, buf);
  const finalPath = convertOne(rawFile, path.join(OUT, job.out));
  const st = fs.statSync(finalPath);
  fs.unlinkSync(rawFile);
  return { name: path.basename(finalPath), bytes: st.size };
}

const results = [];
let idx = 0;
async function worker() {
  while (idx < all.length) {
    const job = all[idx++];
    try {
      const r = await download(job);
      results.push(r);
      if (results.length % 20 === 0) console.log('ok', results.length, '/', all.length);
    } catch (e) {
      console.log('ERR', job.out, e.message);
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
const total = results.reduce((a, b) => a + b.bytes, 0);
fs.writeFileSync('/workspace/agencia-web/scripts/assets-map.json', JSON.stringify({ direct: Object.fromEntries(jobs), galleries: galleryJobs, files: results }, null, 1));
console.log('descargadas', results.length, 'peso total', (total / 1024 / 1024).toFixed(1), 'MB');
