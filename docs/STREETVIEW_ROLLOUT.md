# תצפיות — programme de visites à distance

Source canonique des lieux : `public/views/views.json` (783 lieux au lancement).
Visites réellement disponibles : `public/streetview/tours.json`.
File de travail : `public/streetview/progress.json`.

Une tâche de production est programmée du 14 au 28 décembre 2026 inclus, chaque matin (heure de Jérusalem). Objectif utilisateur : au moins 5–10 nouveaux lieux prêts par jour, avec ambition de couvrir le filtre entier en quinze jours. Le volume restant exige en réalité 53 lieux prêts par jour. Cette cadence et la couverture complète ne sont pas garanties ; les bilans doivent donner le volume livré et le retard réel.

La file est initialement ordonnée près de la visite déjà disponible à Jérusalem. Les dates sont une affectation prévue, jamais une preuve de travail effectué. Une seule visite est prête au lancement : מצפור רחבעם, quatre ancres partagées, image de décembre 2011.

## Passage au statut ready

- Une vraie image correspond au point de vue, avec son identifiant et sa date vérifiés.
- Les bâtiments sont identifiés et les repères placés puis contrôlés visuellement dans cette image.
- Les ancres partagées, les noms hébreux et les sources sont dans les fichiers du projet ; une sauvegarde locale ne suffit pas.
- Les tests appropriés passent ; la PR est fusionnée et la publication est vérifiée.
- La preuve et la date sont enregistrées dans le registre. Les nouveaux tours apparaissent automatiquement dans le menu תצפיות ; leurs liens utilisent `map.html?f=views&sv=ID_DU_TOUR`.

Utiliser pending, no_panorama, unsuitable_view, needs_review ou blocked lorsque ready ne s'applique pas. Ne pas transformer un résultat de recherche, une image au niveau de la rue, une direction GPS ou un bâtiment non reconnu en visite annotée validée. Aucun besoin de présence, de caméra ou de GPS côté visiteur. Ne pas enregistrer de copie des photos Google dans le dépôt.
