#!/usr/bin/env python3
"""כנסיית הקבר — extrait les murs du plan de Conrad Schick (scan Wikimedia Commons) par couleur d'encre.

Entrée  : content/sepulchre/plan-1863-2048.jpg (2048 × 2613)
Sortie  : public/sepulchre/walls.json — polygones (avec trous) par détenteur, en pixels du plan
Usage   : python3 tools/sepulchre-walls.py [image-de-contrôle.png]      (demande opencv-python et numpy)

Chaque couleur d'encre est rattachée à un détenteur d'après la légende du plan (photo fournie par Lionel).
Les murs situés dans une zone « creusée » (niveau imprimé plus bas que la rotonde) sont séparés, pour être
posés au bon niveau dans la scène 3D.
"""
import cv2, json, sys, numpy as np
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
im = cv2.imread(str(ROOT / 'content/sepulchre/plan-1863-2048.jpg')); H, W = im.shape[:2]
zones = json.loads((ROOT / 'public/sepulchre/zones.json').read_text(encoding='utf8'))

# 1. Aplatir le fond du papier (jauni de façon inégale)
small = cv2.resize(im, (W // 8, H // 8), interpolation=cv2.INTER_AREA)
bg = cv2.GaussianBlur(cv2.medianBlur(small, 31), (0, 0), 6)
bg = cv2.resize(bg, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32)
flat = np.clip(im.astype(np.float32) / np.maximum(bg, 1) * np.array([150, 225, 245], np.float32), 0, 255).astype(np.uint8)
lab = cv2.cvtColor(cv2.bilateralFilter(flat, 7, 40, 5), cv2.COLOR_BGR2LAB).astype(np.float32)
L, A, B = lab[:, :, 0], lab[:, :, 1], lab[:, :, 2]
chroma = np.hypot(A - 120, B - 164)
colored = (chroma > 13) & (L > 70) & ~((L > 224) & (B < 192))     # ni papier, ni taches pâles

# 2. Classer chaque pixel coloré par l'encre la plus proche (centres mesurés sur le scan)
CENTRES = {  # (L, a, b) au format OpenCV
    'grk': [(210, 101, 159), (183, 104, 155), (134, 114, 150)],
    'mus': [(200, 124, 200)], 'arm': [(235, 119, 205)],
    'cop': [(187, 143, 191)], 'eth': [(172, 151, 181)],
    'rus': [(144, 160, 162)], 'lat': [(159, 141, 160), (185, 132, 153), (140, 135, 151)],
}
ORDER = list(CENTRES)
score = np.full((len(ORDER), H, W), 1e9, np.float32)
for i, k in enumerate(ORDER):
    for c in CENTRES[k]:
        d = ((L - c[0]) * 0.45) ** 2 + (A - c[1]) ** 2 + (B - c[2]) ** 2
        score[i] = np.minimum(score[i], d)
cls = score.argmin(0)
cls[A < 112] = ORDER.index('grk')
# vote local : un mur garde la couleur majoritaire autour de lui (encres voisines, bords de trait)
votes = np.stack([cv2.blur(((cls == i) & colored).astype(np.float32), (19, 19)) for i in range(len(ORDER))])
cls = votes.argmax(0)
masks = {k: (cls == i) & colored for i, k in enumerate(ORDER)}
# le vert pâle des lettres noires bavant sur le papier n'est pas un mur : un vrai mur vert n'a pas de noir collé à lui
dark = cv2.dilate((L < 95).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
n, lb, st, _ = cv2.connectedComponentsWithStats(masks['grk'].astype(np.uint8), 8)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] < 900:
        x, y, w, h = st[i, :4]; sl = (slice(y, y + h), slice(x, x + w)); comp = lb[sl] == i
        if dark[sl][comp].mean() > 0.45: masks['grk'][sl][comp] = False

def zone_mask(z):
    m = np.zeros((H, W), np.uint8)
    if 'circle' in z: cv2.circle(m, (int(z['circle'][0]), int(z['circle'][1])), int(z['circle'][2]), 1, -1)
    else: cv2.fillPoly(m, [np.array(z['pts'], np.int32)], 1)
    return m.astype(bool)
Z = {z['id']: zone_mask(z) for z in zones['zones']}

# 3. Cas réglés par l'emplacement : église luthérienne (propriété allemande) et chapelle des Jacobites
warm = colored & (A > 118)
ger = warm & Z['lutheran']
jac = (chroma > 8) & (L > 150) & (A > 122) & (B < 190) & cv2.dilate(Z['jacobite'].astype(np.uint8), np.ones((25, 25), np.uint8)).astype(bool) & ~Z['rotunda']
for k in masks: masks[k] &= ~ger & ~jac
masks['ger'], masks['jac'] = ger, jac
for k in ('cop', 'eth', 'lat', 'rus', 'arm'): masks[k][:110] = False     # marge du haut : taches du papier

# 3 bis. L'encre brune des Latins est peu saturée : les bords sombres d'autres murs et les lettres y tombent.
# Un petit fragment « latin » collé à un autre mur lui est rendu ; isolé, il est écarté.
lat8 = masks['lat'].astype(np.uint8)
n, lb, st, _ = cv2.connectedComponentsWithStats(lat8, 8)
others = {k: cv2.dilate(m.astype(np.uint8), np.ones((5, 5), np.uint8)) for k, m in masks.items() if k != 'lat'}
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] >= 700: continue
    x, y, w, h = st[i, :4]; sl = (slice(y, y + h), slice(x, x + w)); comp = lb[sl] == i
    best, bn = None, 0
    for k, m in others.items():
        c = int((m[sl][comp]).sum())
        if c > bn: best, bn = k, c
    solid = st[i, cv2.CC_STAT_AREA] >= 110 and st[i, cv2.CC_STAT_AREA] / (w * h) > 0.7 and max(w, h) / min(w, h) < 2.2   # pilier isolé
    if best and bn >= 0.25 * comp.sum(): masks['lat'][sl][comp] = False; masks[best][sl][comp] = True
    elif not solid: masks['lat'][sl][comp] = False

# 4. Noir = parties communes. On écarte les lettres : grandes masses, ou petits blocs pleins (piliers)
gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
black = (cv2.GaussianBlur(gray, (3, 3), 0) < 88).astype(np.uint8)
black = cv2.morphologyEx(black, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
n, lb, st, _ = cv2.connectedComponentsWithStats(black, 8)
keep = np.zeros(n, bool)
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a >= 1100: keep[i] = True
    elif a >= 70 and max(w, h) / max(1, min(w, h)) < 2.8 and a / (w * h) > 0.8: keep[i] = True
com = keep[lb]
frame = np.zeros((H, W), bool); frame[14:H - 14, 14:W - 14] = True      # pas le cadre imprimé
masks['com'] = com & frame

# 5. Nettoyage, puis polygones avec trous
K3 = np.ones((3, 3), np.uint8)
def clean(m, hatch=False):
    m = m.astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8) if hatch else K3)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, K3)
    n, lb, st, _ = cv2.connectedComponentsWithStats(m, 8)
    ok = st[:, cv2.CC_STAT_AREA] >= 90; ok[0] = False
    for i in range(1, n):   # petits morceaux creux ou filiformes : des lettres, pas des piliers
        x, y, w, h, a = st[i]
        if ok[i] and a < 600 and (a / (w * h) < 0.5 or max(w, h) / min(w, h) > 3.2): ok[i] = False
    return ok[lb]
hatch = (A < 118) & (L < 160) & colored
for k in list(masks):
    m = clean(masks[k])
    if k == 'grk': m |= clean(masks[k] & hatch, True) & ~clean(masks['com'])
    masks[k] = m & frame

def polys(m):
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.3) > 0.5      # adoucit les marches d'escalier des pixels
    cs, hier = cv2.findContours(m.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
    out = []
    if hier is None: return out
    hier = hier[0]
    simp = lambda c: cv2.approxPolyDP(c, 1.5, True).reshape(-1, 2).tolist()
    for i, c in enumerate(cs):
        if hier[i][3] != -1 or cv2.contourArea(c) < 40: continue
        outer = simp(c)
        if len(outer) < 3: continue
        holes, j = [], hier[i][2]
        while j != -1:
            if cv2.contourArea(cs[j]) >= 12:
                h = simp(cs[j])
                if len(h) >= 3: holes.append(h)
            j = hier[j][0]
        out.append([outer] + holes)
    return out

SUNK = [z['id'] for z in zones['zones'] if z.get('level', 0) < 0]
sunk_any = np.zeros((H, W), bool)
for s in SUNK: sunk_any |= Z[s]
result = {'size': [W, H], 'source': zones['source']['url'], 'ground': {}, 'sunk': {s: {} for s in SUNK}}
count = 0
for k, m in masks.items():
    p = polys(m & ~sunk_any)
    if p: result['ground'][k] = p; count += len(p)
    for s in SUNK:
        p = polys(m & Z[s])
        if p: result['sunk'][s][k] = p; count += len(p)
out = ROOT / 'public/sepulchre/walls.json'
out.write_text(json.dumps(result, separators=(',', ':')), encoding='utf8')
print(f'{count} polygones, {out.stat().st_size // 1024} Ko ->', out)
for k, m in masks.items(): print(f'  {k}: {int(m.sum())} px')

if len(sys.argv) > 1:   # image de contrôle : murs peints en couleurs franches sur le plan pâli
    PAL = {'grk': (60, 160, 60), 'mus': (0, 150, 150), 'arm': (0, 230, 255), 'cop': (0, 140, 255), 'eth': (40, 60, 230), 'rus': (200, 0, 200), 'lat': (120, 60, 20), 'ger': (0, 90, 140), 'jac': (180, 130, 255), 'com': (0, 0, 0)}
    dbg = (255 - (255 - flat.astype(np.float32)) * 0.25).astype(np.uint8)
    for k, m in masks.items(): dbg[m] = PAL[k]
    cv2.imwrite(sys.argv[1], dbg)
