// Site séparé « 🥾 שביל ישראל » (Vercel, projet shvil-israel) : copie la page du Shvil depuis public/
// (la source unique, aussi publiée sur GitHub Pages dans Moreh Derech), avec son propre service worker
// pour marcher sans réseau. Les fiches, la 3D et la carte s'ouvrent sur le site complet de Moreh Derech.
// Usage : node sites/shvil/build.mjs  →  sites/shvil/dist/
import { mkdir, readFile, writeFile, copyFile, rm, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), PUB = join(HERE, '../../public'), OUT = join(HERE, 'dist');
const MD = 'https://lebrati58.github.io/moreh-derech-next/';
const COPY = ['shvil/shvil.css', 'shvil/shvil-core.js', 'shvil/shvil-app.js', 'shvil/shvil.json', 'shvil/route.json',
  'campus/lessons.json', 'comfort.js', 'i18n.js', 'i18n/fr/common.js', 'i18n/fr/shvil.js'];
const ICONS = ['icon.svg', 'icon-512.png', 'icon-192.png', 'icon-180.png'];
// Présentation propre au site (carnet de route clair) + police Rubik copiée localement (SIL OFL).
const THEME = ['trail.css', 'rubik-hebrew.woff2', 'rubik-latin.woff2'];

await rm(OUT, { recursive: true, force: true });
for (const f of COPY) { await mkdir(dirname(join(OUT, f)), { recursive: true }); await copyFile(join(PUB, f), join(OUT, f)); }
for (const f of [...ICONS, ...THEME]) await copyFile(join(HERE, 'static', f), join(OUT, f));
// i18n.js charge le dictionnaire de la page d'après le nom du fichier : ici « index » → on le copie aussi sous ce nom.
await copyFile(join(PUB, 'i18n/fr/shvil.js'), join(OUT, 'i18n/fr/index.js'));

let html = await readFile(join(PUB, 'shvil.html'), 'utf8');
const rep = (a, b) => { if (!html.includes(a)) throw new Error('introuvable dans shvil.html : ' + a); html = html.split(a).join(b); };
rep('<link rel="icon" href="assets/moreh-derech-next-driver.webp" type="image/webp">', '<link rel="icon" href="icon.svg" type="image/svg+xml">');
rep('<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="manifest.webmanifest">\n<meta property="og:title" content="🥾 שביל ישראל — מלווה לדרך">\n<meta property="og:image" content="icon-512.png">');
const tv = createHash('sha1').update(await readFile(join(HERE, 'static/trail.css'))).digest('hex').slice(0, 8);
rep('<link rel="stylesheet" href="shvil/shvil.css?v=', '<link rel="preload" href="rubik-hebrew.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="shvil/shvil.css?v=');
html = html.replace(/(<link rel="stylesheet" href="shvil\/shvil\.css\?v=\d+">)/, '$1\n<link rel="stylesheet" href="trail.css?v=' + tv + '">');
rep('<meta name="theme-color" content="#0b1230">', '<meta name="theme-color" content="#f6efe2">');
rep('<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">', '<link rel="apple-touch-icon" href="icon-180.png">');
rep('<a class="pill" href="index.html">🏠 מורה דרך</a>', '<a class="pill" href="' + MD + '" target="_blank" rel="noopener">🧭 מבית מורה דרך</a>');
rep('<script src="config.js"></script>', '<script>window.SHVIL_MD = ' + JSON.stringify(MD) + '; window.SHVIL_SITE = true;</script>'); // sans IA : pas de config Supabase
await writeFile(join(OUT, 'index.html'), html);

await writeFile(join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: 'שביל ישראל — מלווה לדרך', short_name: 'שביל ישראל', lang: 'he', dir: 'rtl', start_url: './', scope: './', display: 'standalone',
  background_color: '#f6efe2', theme_color: '#f6efe2', description: 'מלווה לשביל ישראל מאילת צפונה, עם תוכן קורס מורי הדרך. עובד גם בלי רשת.',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 1));

// Service worker : tous les fichiers en cache dès la première visite, puis « réseau d'abord, cache si pas de réseau ».
// Le nom du cache dépend du contenu : chaque nouvelle version remplace l'ancienne toute seule.
const html2 = html;
const urls = ['./', ...html2.match(/(?:src|href)="([^":#]+\.(?:js|css)\?v=\w+)"/g).map(m => './' + m.replace(/^(?:src|href)="|"$/g, '')),
  './shvil/shvil.json', './shvil/route.json', './campus/lessons.json', './i18n/fr/common.js?v=9', './i18n/fr/index.js?v=9', './comfort.js', './rubik-hebrew.woff2', './rubik-latin.woff2', './manifest.webmanifest', './icon.svg', './icon-192.png'];
const h = createHash('sha1');
for (const f of [...COPY, ...THEME, 'index.html']) h.update(await readFile(join(OUT, f)));
const CACHE = 'shvil-' + h.digest('hex').slice(0, 10);
await writeFile(join(OUT, 'sw.js'), `// généré par sites/shvil/build.mjs
const CACHE = ${JSON.stringify(CACHE)};
const FILES = ${JSON.stringify([...new Set(urls)])};
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: false }).then(m => m || caches.match(r.mode === 'navigate' ? './' : r))));
});
`);
let size = 0; for (const f of [...COPY, ...ICONS, ...THEME, 'index.html', 'sw.js', 'manifest.webmanifest']) size += (await stat(join(OUT, f))).size;
console.log('dist prêt :', OUT, '·', Math.round(size / 1024), 'Ko ·', CACHE);
