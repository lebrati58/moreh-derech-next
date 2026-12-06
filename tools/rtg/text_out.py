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
    import hashlib, urllib.parse, urllib.request, fitz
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
        pages = [{'n': pg.number + 1, 'src': 'text', 'text': pg.get_text().strip()} for pg in fitz.open(stream=data, filetype='pdf')]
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
