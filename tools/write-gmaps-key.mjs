// Écrit public/gmaps-key.js à partir du secret GitHub GOOGLE_MAPS_API_KEY (déploiement Pages).
// Secret absent ou mal formé → clé vide : le bouton « מפת גוגל » reste caché, le déploiement continue.
import { writeFile } from 'node:fs/promises';
const raw = (process.env.GOOGLE_MAPS_API_KEY || '').trim();
const key = /^[A-Za-z0-9_-]{20,80}$/.test(raw) ? raw : '';
if (raw && !key) console.log('::warning::GOOGLE_MAPS_API_KEY a une forme inattendue : ignorée.');
console.log(key ? 'Clé Google Maps posée.' : 'Pas de clé Google Maps : fond Google désactivé.');
await writeFile(new URL('../public/gmaps-key.js', import.meta.url), `window.MDL_GMAPS_KEY = ${JSON.stringify(key)};\n`);
