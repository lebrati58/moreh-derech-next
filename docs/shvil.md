# 🥾 שביל ישראל — 5 מלווים לדרך (`public/shvil.html`)

Page pour une personne qui marche le Shvil Israël d'Eilat à l'Hermon. Hébreu d'abord (dictionnaire français prêt, autres langues plus tard).

## Les 5 agents
| Agent | Avec réseau (Claude) | Sans réseau (dans le téléphone) |
| --- | --- | --- |
| 🎒 תיק וציוד | conseils de matériel | checklist expliquée, cochée et gardée |
| 🧭 מפה ומקטעים | balisage, navigation, « Waze ברגל » | lien `map.html?f=trails,camp` (calque sentiers + 🧭 ניווט בשבילים, OSM non vérifié) |
| 💧 מים, חום ובריאות | eau, chaleur, santé, plan B | calcul d'eau (minimum 5 L sud / 3 L nord, source à vérifier) + signes de danger + 📞 101 |
| 📚 ידע ומשחק | explique chaque morceau du chemin | quiz : questions sourcées du cours (`campus/lessons.json`, géologie + lieux du שביל) |
| 📓 יומן ותמונות | rédige le carnet avec elle | carnet (IndexedDB) avec photo réduite, position sur demande, sauvegarde HTML |

Consignes des agents : `supabase/functions/shvil-agent/core.mjs` (côté serveur, non modifiables depuis la page). Même texte pour un usage dans Claude/ChatGPT : `docs/shvil-prompt-he.md`.

## Mise en route de la conversation (une seule fois) ⛔
Tant que ce n'est pas fait, la page affiche « המלווה החכם עוד לא הופעל » et seuls les outils marchent.
1. Prérequis du correcteur IA déjà décrits dans `docs/AI_GRADER_setup.md` : clé `ANTHROPIC_API_KEY` en secret Supabase et `supabase/ai_usage.sql` exécuté. **Aucun nouveau SQL.**
2. `supabase functions deploy shvil-agent` (projet `evvutvnfmbhdxeyzmknv`), ou Dashboard > Edge Functions > nouvelle fonction `shvil-agent` avec `index.ts` + `core.mjs`.
3. Quotas : 30 messages/appareil/jour (compteur `shvil:<appareil>` séparé du correcteur), plafond global commun 600/jour. Modèle : `claude-haiku-5-5` (`core.mjs`).

## Tests
`npm run test:shvil` · `CHROME=/opt/pw-browsers/chromium npm run e2e:shvil` (S24 + ordinateur, réponse de Claude **simulée**, coupure réseau, carnet avec photo).
