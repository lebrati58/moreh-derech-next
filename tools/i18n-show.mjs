// tools/i18n-show.mjs <page> <from> <to> — affiche les textes numérotés du snapshot tmp/i18n-todo/<page>.json
import fs from 'node:fs';
const [page, a, b] = [process.argv[2], +process.argv[3] || 0, +process.argv[4] || 1e9];
const list = JSON.parse(fs.readFileSync(`tmp/i18n-todo/${page}.json`, 'utf8'));
list.slice(a, b).forEach((s, i) => console.log(`${a + i}|${s}`));
console.error(`(${list.length} textes au total)`);
