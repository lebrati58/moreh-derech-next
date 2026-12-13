// tools/i18n-add.mjs <langue> <page> — ajoute des paires « hébreu<TAB>traduction » lues sur l'entrée standard.
import fs from 'node:fs';
const [lang, page] = process.argv.slice(2);
const out = `content/i18n/${lang}/${page}.json`;
const dict = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
let n = 0;
for (const line of fs.readFileSync(0, 'utf8').split('\n')) {
  const i = line.indexOf('\t');
  if (i < 1) continue;
  const he = line.slice(0, i).trim(), fr = line.slice(i + 1).trim();
  if (!fr || /[֐-׿]/.test(fr)) { console.error('à revoir :', he); continue; }
  dict[he] = fr; n++;
}
fs.mkdirSync(`content/i18n/${lang}`, { recursive: true });
fs.writeFileSync(out, JSON.stringify(dict, null, 1) + '\n');
console.log(`${page}: +${n} (${Object.keys(dict).length} au total)`);
