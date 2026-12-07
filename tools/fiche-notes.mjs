// Pose sur les lieux les notes de guide saisies à la main (tools/fiche-notes.json) : température de l'eau, meilleure période, conseil.
// Aucun accès réseau. Une note dont le lieu a disparu ou changé de nom n'est pas posée : elle est signalée (et le contrôle la refuse).
// Usage : node tools/fiche-notes.mjs [graves] [museums] [swim] [coffee]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const FILES = { graves: 'public/graves/graves.json', museums: 'public/museums/museums.json', swim: 'public/swim/swim.json', coffee: 'public/coffee/coffee.json', memorials: 'public/memorials/memorials.json', antiq: 'public/antiq/antiq.json' };
export const NOTES = JSON.parse(readFileSync(new URL('./fiche-notes.json', import.meta.url), 'utf8'));
export function applyNotes(layer, data) {
  const T = NOTES[layer] || {}, lost = []; let n = 0;
  for (const o of data.places) delete o.note;
  for (const [id, note] of Object.entries(T)) {
    const o = data.places.find(p => p.id === id || (p.alt || []).includes(id));
    if (!o || !(o.n?.he || '').includes(note.name)) { lost.push(id + ' (' + note.name + ')'); continue; }
    const { name, ...rest } = note; o.note = rest; n++;
  }
  return { n, lost };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const want = process.argv.slice(2).filter(a => FILES[a]);
  for (const layer of want.length ? want : Object.keys(FILES)) {
    const f = new URL('../' + FILES[layer], import.meta.url); if (!existsSync(f)) continue;
    const d = JSON.parse(readFileSync(f, 'utf8')), r = applyNotes(layer, d);
    writeFileSync(f, JSON.stringify(d) + '\n');
    console.log(`notes de guide ${layer} : ${r.n} posée(s)` + (r.lost.length ? ' ; SANS LIEU : ' + r.lost.join(', ') : ''));
    if (r.lost.length) process.exitCode = 1;
  }
}
