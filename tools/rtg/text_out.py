# Sort le texte par page de quelques documents en annotations (gzip+base64, ≤ 10 × 4 000 caractères par tâche),
# pour le travail pédagogique hors de GitHub. Rien n'est commité.
# plan  : python text_out.py plan <ids> → matrice [{id, a, b}] (plages de pages tenant dans une tâche)
# emit  : python text_out.py emit <id> <a> <b>
# fetch : python text_out.py fetch <ids> → secours quand l'artefact rtg-text a expiré (14 jours) : pour chaque id
#         absent de rtg-text/, télécharge le PDF officiel (officialUrl de content/rtg/inventory.json), REFUSE le
#         fichier si son SHA-256 n'est pas celui de l'inventaire, garde le PDF dans rtg-pdf/<id>.pdf et écrit le
#         texte brut par page (PyMuPDF, sans OCR ni correction de l'hébreu inversé : à relire sur le PDF rendu).
import base64, gzip, json, os, sys
T = 'rtg-text'
if sys.argv[1] == 'fetch':
    import hashlib, re, urllib.parse, urllib.request, fitz
    # Lecture « visuelle » en plus du texte brut : les caractères sont rangés par leur position sur la page
    # (lignes par hauteur, puis de droite à gauche ; chiffres et lettres latines remis de gauche à droite).
    # Sert aux brochures en hébreu dont le texte brut sort en morceaux. 'vis' = par bloc, 'rows' = lignes de
    # toute la page (« ‖ » entre deux colonnes). C'est une aide de lecture, pas un texte corrigé.
    def _rows(ch):
        ch.sort(key=lambda c: (c[0], -c[2])); rows = []; cur = []
        for c in ch:
            if cur and abs(c[0] - cur[-1][0]) > 0.45 * max(c[4], 4): rows.append(cur); cur = []
            cur.append(c)
        if cur: rows.append(cur)
        out = []
        for r in rows:
            r.sort(key=lambda c: -c[2]); t = ''; prev = None
            for c in r:
                if prev is not None:
                    gap = prev[1] - c[2]
                    if gap > 3 * c[4]: t += ' ‖ '
                    elif gap > 0.22 * c[4] and not t.endswith(' ') and c[3] != ' ': t += ' '
                t += c[3]; prev = c
            t = re.sub(r'[0-9A-Za-z][0-9A-Za-z.,:/@\-]*[0-9A-Za-z]|[0-9A-Za-z]', lambda m: m.group(0)[::-1], t)
            t = re.sub(r' +', ' ', t).strip()
            if t: out.append(t)
        return out
    def vis(pg):
        try:
            blocks = [b for b in pg.get_text('rawdict')['blocks'] if b.get('type') == 0]
            chars = lambda b: [(c['origin'][1], c['bbox'][0], c['bbox'][2], c['c'], s['size']) for l in b['lines'] for s in l['spans'] for c in s['chars']]
            return {'vis': [{'bbox': [round(v) for v in b['bbox']], 'text': '\n'.join(_rows(chars(b)))} for b in blocks],
                    'rows': _rows([c for b in blocks for c in chars(b)])}
        except Exception as e:
            return {'visError': str(e)}
    inv = {d['id']: d for d in json.load(open('content/rtg/inventory.json', encoding='utf-8'))['documents']}
    os.makedirs(T, exist_ok=True); os.makedirs('rtg-pdf', exist_ok=True)
    for i in [x.strip() for x in sys.argv[2].split(',') if x.strip()]:
        if os.path.exists(f'{T}/{i}.json.gz'): continue
        d = inv.get(i); u = d and d.get('officialUrl')
        if not u or urllib.parse.urlsplit(u).hostname not in ('static.parks.org.il', 'www.parks.org.il'):
            print(f'::warning title=rtgfetch {i}::pas de lien officiel parks.org.il dans l\'inventaire'); continue
        try:
            q = urllib.parse.quote(u, safe=':/?&=%')
            data = urllib.request.urlopen(urllib.request.Request(q, headers={'User-Agent': 'Mozilla/5.0 (moreh-derech-next; rtg-text-out)'}), timeout=120).read()
        except Exception as e:
            print(f'::warning title=rtgfetch {i}::téléchargement impossible : {e}'); continue
        h = hashlib.sha256(data).hexdigest()
        if h != d['sha256']:
            print(f'::warning title=rtgfetch {i}::SHA-256 différent de l\'inventaire ({h}) : le document officiel a changé, fichier refusé'); continue
        open(f'rtg-pdf/{i}.pdf', 'wb').write(data)
        pages = [{'n': pg.number + 1, 'src': 'text', 'text': pg.get_text().strip(), **vis(pg)} for pg in fitz.open(stream=data, filetype='pdf')]
        with gzip.open(f'{T}/{i}.json.gz', 'wt', encoding='utf-8') as f: json.dump({'id': i, 'sha256': h, 'pages': pages, 'logical': False}, f, ensure_ascii=False)
        print(f'::notice title=rtgfetch {i}::{len(data)} octets, {len(pages)} pages, sha256 {h}')
    sys.exit(0)
def load(i): return json.load(gzip.open(f'{T}/{i}.json.gz', 'rt', encoding='utf-8'))
def blob(pages): return base64.b64encode(gzip.compress(json.dumps(pages, ensure_ascii=False).encode(), 9)).decode()
if sys.argv[1] == 'plan':
    out = []
    for i in [x.strip() for x in sys.argv[2].split(',') if x.strip()]:
        try: P = load(i)['pages']
        except Exception: continue
        a = 0
        while a < len(P):
            b = a + 1
            while b < len(P) and len(blob(P[a:b + 1])) <= 38000: b += 1
            out.append({'id': i, 'a': a, 'b': b}); a = b
    print(json.dumps({'include': out}))
else:
    i, a, b = sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    s = blob(load(i)['pages'][a:b])
    for k in range(0, len(s), 3900): print(f'::notice title=rtgtext {i} {a} {b} {k // 3900}::{s[k:k + 3900]}')
