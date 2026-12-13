// tools/i18n-apply.mjs <langue> <page> <fichier.txt> — lignes « numéro|traduction » → content/i18n/<langue>/<page>.json
import fs from 'node:fs';
const [lang, page, file] = process.argv.slice(2);
const list = JSON.parse(fs.readFileSync(`tmp/i18n-todo/${page}.json`, 'utf8'));
const out = `content/i18n/${lang}/${page}.json`;
const dict = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
let n = 0, bad = 0;
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  const m = line.match(/^(\d+)\|(.*)$/);
  if (!m) continue;
  const he = list[+m[1]];
  if (he === undefined) { bad++; console.error('numéro inconnu', m[1]); continue; }
  const fr = m[2].trim();
  if (!fr || /[֐-׿]/.test(fr)) { bad++; console.error('à revoir', m[1], fr.slice(0, 40)); continue; }
  dict[he] = fr; n++;
}
fs.mkdirSync(`content/i18n/${lang}`, { recursive: true });
fs.writeFileSync(out, JSON.stringify(dict, null, 1) + '\n');
console.log(`${page}: +${n} (${Object.keys(dict).length} au total)${bad ? `, ${bad} ligne(s) refusée(s)` : ''}`);
