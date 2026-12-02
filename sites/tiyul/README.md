# 🫘 טיול בארץ — site séparé

Le jeu vit dans `public/tiyul.html` + `public/tiyul/` (source unique, aussi publiée sur GitHub Pages).
Ce dossier fabrique un site à part, pour le projet Vercel **tiyul-baarets** (Root Directory = `sites/tiyul`) :

```bash
node sites/tiyul/build.mjs   # → sites/tiyul/dist/ (index.html = le jeu)
```

Chaque push sur `main` redéploie le site : les questions et le jeu restent identiques à Moreh Derech.
