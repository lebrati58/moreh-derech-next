// Construit public/tanakh/text.json : le texte complet du תנ״ך (39 livres, 929 chapitres) pour la recherche « בכל התנ״ך » de la carte.
// Source : Sefaria, même version que les versets du calque (« Miqra according to the Masorah », CC BY-SA).
// On garde le ניקוד et le מקף, on enlève les טעמים, le HTML et les marques {פ} {ס}.
// Usage : node tools/build-tanakh-text.mjs   (nécessite Internet ; exécuté par .github/workflows/tanakh-text.yml)
import { writeFile, mkdir } from 'node:fs/promises';

const ROOT = new URL('..', import.meta.url);
const UA = 'MorehDerechNext/1.0 (https://github.com/lebrati58/moreh-derech-next)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ordre et nombre de chapitres de la Bible hébraïque (numérotation hébraïque, celle de Sefaria) — 929 chapitres
export const BOOKS = [
  ['Genesis', 'בראשית', 50], ['Exodus', 'שמות', 40], ['Leviticus', 'ויקרא', 27], ['Numbers', 'במדבר', 36], ['Deuteronomy', 'דברים', 34],
  ['Joshua', 'יהושע', 24], ['Judges', 'שופטים', 21], ['I Samuel', 'שמואל א', 31], ['II Samuel', 'שמואל ב', 24], ['I Kings', 'מלכים א', 22], ['II Kings', 'מלכים ב', 25],
  ['Isaiah', 'ישעיהו', 66], ['Jeremiah', 'ירמיהו', 52], ['Ezekiel', 'יחזקאל', 48],
  ['Hosea', 'הושע', 14], ['Joel', 'יואל', 4], ['Amos', 'עמוס', 9], ['Obadiah', 'עובדיה', 1], ['Jonah', 'יונה', 4], ['Micah', 'מיכה', 7], ['Nahum', 'נחום', 3],
  ['Habakkuk', 'חבקוק', 3], ['Zephaniah', 'צפניה', 3], ['Haggai', 'חגי', 2], ['Zechariah', 'זכריה', 14], ['Malachi', 'מלאכי', 3],
  ['Psalms', 'תהלים', 150], ['Proverbs', 'משלי', 31], ['Job', 'איוב', 42], ['Song of Songs', 'שיר השירים', 8], ['Ruth', 'רות', 4], ['Lamentations', 'איכה', 5],
  ['Ecclesiastes', 'קהלת', 12], ['Esther', 'אסתר', 10], ['Daniel', 'דניאל', 12], ['Ezra', 'עזרא', 10], ['Nehemiah', 'נחמיה', 13],
  ['I Chronicles', 'דברי הימים א', 29], ['II Chronicles', 'דברי הימים ב', 36]
];

// טעמים (U+0591–U+05AF), HTML, entités, marques {פ}/{ס} ; le ניקוד, le מקף et le texte entre parenthèses (כתיב/קרי) restent
export const clean = s => String(s || '').replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\{[^}]*\}/g, '')
  .replace(/[֑-ֽ֯׀׃׆͏‌-‏]/g, '').replace(/\s+/g, ' ').trim();

async function getJSON(url) {
  for (let i = 0; i < 5; i++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (r.ok) return r.json(); } catch {}
    await sleep(2000 * (i + 1));
  }
  throw new Error('HTTP ' + url);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = { generatedAt: new Date().toISOString(), source: 'Sefaria', version: '', license: '', books: [] };
  let nCh = 0, nV = 0;
  for (const [id, he, chapters] of BOOKS) {
    const ch = [];
    for (let c = 1; c <= chapters; c++) {
      const j = await getJSON('https://www.sefaria.org/api/v3/texts/' + encodeURIComponent(id.replace(/ /g, '_') + '.' + c) + '?version=hebrew');
      const v = j && j.versions && j.versions[0];
      if (!v || !Array.isArray(v.text) || !v.text.length) throw new Error('Chapitre introuvable : ' + id + ' ' + c);
      if (!out.version) { out.version = v.versionTitle || ''; out.license = v.license || ''; }
      ch.push(v.text.map(clean)); nCh++; nV += v.text.length;
      await sleep(100);
    }
    out.books.push({ id, he, ch });
    console.log(`${he} : ${chapters} chapitres`);
  }
  if (nCh !== 929) throw new Error('Il manque des chapitres : ' + nCh);
  await mkdir(new URL('public/tanakh/', ROOT), { recursive: true });
  await writeFile(new URL('public/tanakh/text.json', ROOT), JSON.stringify(out));
  console.log(`תנ״ך complet : ${out.books.length} livres, ${nCh} chapitres, ${nV} versets (${out.version}, ${out.license})`);
}
