# Tableau de bord santé

Tableau de bord personnel de sommeil, de récupération, d'activité et de poids, construit comme un artefact « Dashboard » de Claude. La page lit ses données en direct auprès du connecteur athletedata (montre Fitbit via Google Health, balance Renpho). Aucune donnée de santé n'est stockée dans ce dépôt.

## Contenu de la page

- Quatre onglets : Aujourd'hui (résumé, indicateurs, signes vitaux), Sommeil, Récupération (alertes, VFC, fréquence cardiaque), Corps (activité, poids, séances).
- Résumé du jour : score de récupération, dernière nuit, VFC et fréquence cardiaque au repos en mots, effort conseillé et heure de coucher pour dormir 7 h.
- Sélecteur de période : 7, 30 ou 90 jours, avec comparaison à la période précédente de même durée.
- Six indicateurs : sommeil moyen, dernière nuit, VFC, fréquence cardiaque au repos, pas par jour, dette de sommeil.
- Alertes de récupération : jours où la VFC est à plus d'un écart-type sous sa normale sur 60 jours, ou la fréquence cardiaque au repos à plus d'un écart-type au-dessus.
- Signes vitaux de la nuit : respiration, oxygène sanguin et température de la peau, comparés à la normale.
- Sommeil par nuit et par phase, score, efficacité, temps éveillé et dette de sommeil.
- Heures de coucher et de lever selon le jour de la semaine, et effet de l'heure de coucher sur le sommeil et la VFC.
- VFC et fréquence cardiaque au repos : moyenne sur 7 jours et zone normale.
- Activité : pas et calories dépensées.
- Poids et masse grasse (balance Renpho) sur 12 mois, en livres, avec le rythme par semaine.
- Séances d'exercice de la période choisie, distance en pieds.
- Plein écran : un clic sur une tuile, un signe vital ou un graphique l'agrandit à la taille de l'écran, avec une animation.

## Démo en ligne

Une démo statique, avec des données entièrement fictives, est publiée sur GitHub Pages : https://dbeaunoyer.github.io/tableau-de-bord-sante/

Elle utilise la même page (`files/index.html`) que le tableau de bord réel. `docs/shim.js` reproduit l'API `dash` de l'artefact et `docs/mock.js` génère 180 jours de données fictives à chaque ouverture. Pour reconstruire la démo après un changement de la page : `python3 scripts/build_demo.py`.

## Structure

| Chemin | Rôle |
| --- | --- |
| `files/index.html` | La page : styles, calculs (`dash.calc`), chargeurs (`dash.loader`) et dessins (`dash.draw`). |
| `datasets/sleep*.json` | Trois appels `get_sleep` de 60 nuits (180 au total). |
| `datasets/daily*.json` | Trois appels `get_daily_metrics` de 60 jours (pas, calories, VFC, FC au repos, récupération). |
| `datasets/vitals.json` | Appel `google_health_get_vitals` sur 90 jours. |
| `datasets/exercises.json` | Appel `google_health_get_exercises` sur 90 jours. |
| `datasets/weight.json` | Appel `renpho_get_body_composition`, avec le filtre `weight_start`. |
| `dash/meta.json` | Titre et langue de la page. |
| `dash/params.json` | Valeurs par défaut de la période et des dates de début et de fin. |
| `docs/` | Démo statique publiée sur GitHub Pages (`index.html` est généré). |
| `scripts/build_demo.py` | Génère `docs/index.html` à partir de `files/index.html`. |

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
