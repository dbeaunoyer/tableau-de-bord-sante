# Tableau de bord santé

Tableau de bord personnel de sommeil, de récupération, d'activité et de poids, construit comme un artefact « Dashboard » de Claude. La page lit ses données en direct auprès du connecteur athletedata (montre Fitbit via Google Health, balance Renpho). Aucune donnée de santé n'est stockée dans ce dépôt.

## Contenu de la page

- Bannière avec l'anneau du score de récupération et le sommeil moyen sur 30 jours.
- Six indicateurs : sommeil moyen, dernière nuit, VFC, fréquence cardiaque au repos, pas par jour, dette de sommeil. Chacun est comparé aux 30 jours précédents.
- Alertes de récupération : jours où la VFC est à plus d'un écart-type sous sa normale sur 60 jours, ou la fréquence cardiaque au repos à plus d'un écart-type au-dessus.
- Dette de sommeil sur 30 jours.
- Heure de coucher, durée du sommeil et VFC de la nuit : nuages de points sur 60 nuits, droites de tendance et tableau avant/après 23 h.
- Sommeil par nuit et par phase, heures de coucher et de lever, VFC, fréquence cardiaque au repos, pas par jour.
- Poids et masse grasse (balance Renpho) sur 12 mois, en livres.
- Séances d'exercice des 7 derniers jours, distance en pieds.
- Mise en page pour téléphone : graphiques pleine largeur, infobulles au toucher, tableaux en cartes empilées.

## Structure

| Chemin | Rôle |
| --- | --- |
| `files/index.html` | La page : styles, calculs (`dash.calc`), chargeurs (`dash.loader`) et dessins (`dash.draw`). |
| `datasets/sleep.json` | Appel `get_sleep` sur 60 jours. |
| `datasets/daily.json` | Appel `get_daily_metrics` sur 60 jours (pas, VFC, FC au repos, récupération). |
| `datasets/exercises.json` | Appel `google_health_get_exercises`. |
| `datasets/weight.json` | Appel `renpho_get_body_composition`, avec le filtre `weight_start`. |
| `dash/meta.json` | Titre et langue de la page. |
| `dash/params.json` | Valeur par défaut du filtre `weight_start`. |

Les fichiers de `datasets/`, `dash/` et `files/` correspondent aux documents `datasets/<id>`, `dash/<nom>` et `files/index.html` de la base de l'artefact.

## Données

- Chaque lecture s'exécute à l'ouverture de la page, avec l'accès du lecteur au connecteur athletedata.
- Le sommeil et les mesures quotidiennes viennent de Google Health; le poids, de Renpho (une synchronisation environ par jour).
- La dette de sommeil et le score de récupération sont calculés par athletedata, pas par l'app Fitbit.

## Réglages

- Objectif de sommeil : 7 h (`HD.GOAL` dans `files/index.html`).
- Seuil d'alerte : 1 écart-type (`HD.ALERT_Z`).
- Heure de coupure du tableau avant/après : 23 h (`HD.BED_CUTOFF`).

## Limites

- Les droites de tendance montrent une association, pas une cause.
- Les alertes sont un indice de fatigue, pas un avis médical.
