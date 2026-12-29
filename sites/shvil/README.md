# 🥾 שביל ישראל — site séparé

La page vit dans `public/shvil.html` + `public/shvil/` (source unique, aussi publiée dans Moreh Derech sur GitHub Pages).
Ce dossier fabrique un site à part, pour le projet Vercel **shvil-israel** :

```bash
node sites/shvil/build.mjs   # → sites/shvil/dist/ (index.html = la page, sw.js = hors ligne)
```

- Sans IA, sans Supabase : `config.js` n'est pas copié.
- Les fiches d'examen, la 3D et la carte s'ouvrent sur le site complet de Moreh Derech, dans un nouvel onglet (`window.SHVIL_MD`).
- Son propre service worker : tout est en cache dès la première visite, y compris `campus/lessons.json` pour le quiz.
- L'icône reprend les trois bandes du balisage (orange, blanc, bleu).
- Pour redéployer à chaque push sur `main` : relier le projet Vercel au dépôt, avec Root Directory = `sites/shvil`.
