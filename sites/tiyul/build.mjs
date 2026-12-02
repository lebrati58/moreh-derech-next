// Site séparé « טיול בארץ » (Vercel, projet tiyul-baarets) : copie le jeu et la banque de questions
// depuis public/ (la source unique), pour que les deux sites restent toujours identiques.
// Usage : node sites/tiyul/build.mjs  →  sites/tiyul/dist/
import { mkdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), PUB = join(HERE, '../../public'), OUT = join(HERE, 'dist');
const MD = 'https://lebrati58.github.io/moreh-derech-next/';
const COPY = ['tiyul/tiyul.css', 'tiyul/tiyul-core.js', 'tiyul/tiyul-app.js', 'tiyul/tiyul-3d.js', 'vendor/three/three.module.min.js', 'vendor/three/jsm/controls/OrbitControls.js', 'campus/campus-core.js', 'comfort.js',
  'campus/lessons.json', 'guided-quiz.json', 'architecture/data.json', 'siyurim-catalog.json', 'assets/moreh-derech-next-driver.webp'];

await rm(OUT, { recursive: true, force: true });
for (const f of COPY) { await mkdir(dirname(join(OUT, f)), { recursive: true }); await copyFile(join(PUB, f), join(OUT, f)); }
for (const f of ['icon.svg', 'icon-512.png', 'icon-192.png', 'icon-180.png']) await copyFile(join(HERE, 'static', f), join(OUT, f));

let html = await readFile(join(PUB, 'tiyul.html'), 'utf8');
const rep = (a, b) => { if (!html.includes(a)) throw new Error('introuvable dans tiyul.html : ' + a); html = html.split(a).join(b); };
rep('<link rel="icon" href="assets/moreh-derech-next-driver.webp" type="image/webp">', '<link rel="icon" href="icon.svg" type="image/svg+xml">');
rep('<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="manifest.webmanifest">\n<meta property="og:title" content="🫘 טיול בארץ">\n<meta property="og:image" content="icon-512.png">');
rep('<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">', '<link rel="apple-touch-icon" href="icon-180.png">');
rep('<title>🫘 טיול בארץ — Moreh Derech NEXT</title>', '<title>🫘 טיול בארץ</title>');
// en-tête : lien vers מורה דרך NEXT (le site complet)
rep('<a class="brand" href="index.html">', '<a class="brand" href="' + MD + '" target="_blank" rel="noopener">');
rep('<a class="btn ghost" href="index.html">🏠 לדף הבית</a>', '<a class="btn ghost" href="' + MD + '" target="_blank" rel="noopener">🧭 לתרגול נוסף במורה דרך NEXT</a>');
html = html.replace('<span>מורה דרך NEXT</span>', '<span>מבית מורה דרך NEXT</span>');
await writeFile(join(OUT, 'index.html'), html);

await writeFile(join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: 'טיול בארץ', short_name: 'טיול בארץ', lang: 'he', dir: 'rtl', start_url: './', scope: './', display: 'standalone',
  background_color: '#0b1230', theme_color: '#0b1230', description: 'משחק לוח על מפת ישראל עם שאלות מקורס מורי הדרך',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 1));
console.log('dist prêt :', OUT);
