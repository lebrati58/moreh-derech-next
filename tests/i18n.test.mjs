// Traduction de l'interface : dictionnaires valides, sans hébreu dans les traductions, construits à jour,
// et chaque page charge public/i18n.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const PUB = 'public', SRC = 'content/i18n';
const HEB = /[֐-׿]/;
const langs = fs.existsSync(SRC) ? fs.readdirSync(SRC) : [];
const pages = fs.readdirSync(PUB).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, ''));

test('chaque page charge i18n.js avant les autres scripts', () => {
  for (const p of pages) {
    const html = fs.readFileSync(path.join(PUB, p + '.html'), 'utf8');
    const i = html.search(/<script[^>]*\ssrc="i18n\.js(\?[^"]*)?"/);
    assert.ok(i >= 0, `${p}.html ne charge pas i18n.js`);
    const first = html.search(/<script/);
    assert.equal(i, first, `${p}.html : i18n.js doit être le premier script`);
  }
});

for (const lang of langs) {
  test(`[${lang}] dictionnaires : JSON valide, traductions sans hébreu, pas de vide`, () => {
    for (const f of fs.readdirSync(path.join(SRC, lang))) {
      const d = JSON.parse(fs.readFileSync(path.join(SRC, lang, f), 'utf8'));
      if (f === '_rules.json') {
        for (const [rx] of d.rules) new RegExp(rx);
        continue;
      }
      for (const [he, tr] of Object.entries(d)) {
        assert.equal(typeof tr, 'string', `${f} : « ${he} »`);
        assert.ok(tr.trim().length, `${f} : traduction vide pour « ${he} »`);
        assert.ok(!HEB.test(tr), `${f} : l'hébreu reste dans la traduction de « ${he} »`);
      }
    }
  });

  test(`[${lang}] public/i18n/${lang}/ est à jour (npm run build:i18n)`, () => {
    const before = new Map();
    const dir = path.join(PUB, 'i18n', lang);
    for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) before.set(f, fs.readFileSync(path.join(dir, f), 'utf8'));
    execFileSync('node', ['tools/build-i18n.mjs'], { stdio: 'pipe' });
    for (const f of fs.readdirSync(dir)) assert.equal(fs.readFileSync(path.join(dir, f), 'utf8'), before.get(f), `${f} n'était pas à jour`);
    for (const name of ['common', ...pages]) assert.ok(fs.existsSync(path.join(dir, name + '.js')), `manque ${name}.js`);
  });
}
