// tools/build-i18n.mjs — content/i18n/<langue>/*.json → public/i18n/<langue>/<page>.js (chargés par public/i18n.js)
import fs from 'node:fs';
import path from 'node:path';
const pages = fs.readdirSync('public').filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, ''));
for (const lang of fs.readdirSync('content/i18n')) {
  const dir = `content/i18n/${lang}`;
  const outDir = `public/i18n/${lang}`;
  fs.mkdirSync(outDir, { recursive: true });
  const rules = fs.existsSync(`${dir}/_rules.json`) ? JSON.parse(fs.readFileSync(`${dir}/_rules.json`, 'utf8')).rules : [];
  for (const name of ['common', ...pages]) {
    const f = `${dir}/${name}.json`;
    const d = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
    let js = `/* généré par tools/build-i18n.mjs — ne pas modifier à la main */\n(window.MDI18N_D=window.MDI18N_D||{});Object.assign(window.MDI18N_D,${JSON.stringify(d)});\n`;
    if (name === 'common' && rules.length) js += `(window.MDI18N_R=window.MDI18N_R||[]).push(...${JSON.stringify(rules)});\n`;
    fs.writeFileSync(path.join(outDir, name + '.js'), js);
  }
}
console.log('i18n construit');
