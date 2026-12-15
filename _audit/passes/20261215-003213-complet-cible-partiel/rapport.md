# Rapport d’audit

Projet : `geraldine-auret-maquette` · 15/12/2026 00:44:27 · 12 min · 5 page(s) · audit complet ciblé sur /,/oeuvres,/boutique,/actualites,/artiste (étapes : mesures, parcours, mouvement)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261215-003213-complet-cible-partiel` · version ?v=3
- Échecs : **2**
- À regarder : **9**
- Non lancé : **0**
- Contrôles passés : mesures (195), balayage (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), mouvement (10), effets du plan (18), souris immobile (2)

## Passes de cette version (?v=3)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261215-000431-standard | standard | toutes | toutes | 21 | 15 | 1 | échecs |
| 20261215-003000-standard-cible-partiel | standard | /,/actualites,/artiste,/boutique,/oeuvres | fichiers, mesures | 0 | 10 | 0 | complet |
| **20261215-003213-complet-cible-partiel** (celle-ci) | complet | /,/oeuvres,/boutique,/actualites,/artiste | mesures, parcours, mouvement | 2 | 9 | 0 | échecs |

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — section#parcours > div.parcours-collant > div.parcours-panneau:nth-of-type(2) > h2.parcours-titre « LE TRAIT D'OUTREMER » — coupé par section#parcours > div.parcours-collant « Montpellier Marseille Elne Mougins Lille New York  » _(1280×720 normal, 1280×720 sansWebgl)_
- **texte coupé** — `/` — div.parcours-collant > div.parcours-panneau:nth-of-type(2) > p.parcours-suite:nth-of-type(2) > a.lien-fleche « Toutes les expositions » — coupé par section#parcours > div.parcours-collant « Montpellier Marseille Elne Mougins Lille New York  » _(1280×720 normal, 1280×720 sansWebgl)_

## À regarder

### section sans visuel (8)

- **section sans visuel** — `/` — section#actualites « ACTUALITÉS Jusqu'au 10 janvier 2027 BOUTIQUE DE NO » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#acquerir « ACQUÉRIR, EXPOSER, COLLABORER Pour une toile qui n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#journal « LE JOURNAL D'ATELIER Les articles du site actuel s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#lettre « LA LETTRE D'INFORMATION Les prochaines expositions » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/artiste` — section#parcours « LE PARCOURS L'ADOLESCENCE La passion de l'art, déj » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/artiste` — section#boutique-noel « LA BOUTIQUE DE NOËL EST OUVERTE Encres, toiles et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/boutique` — section#hors-boutique « UNE ŒUVRE HORS BOUTIQUE ? Pour une toile exposée o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/oeuvres` — section#acquerir « UNE TOILE VOUS ATTEND PEUT-ÊTRE Les pièces disponi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/boutique` — écran différent à la même position après rechargement (4.9 %), voir comparaisons/rechargement-boutique-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /actualites 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /artiste 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /boutique 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /oeuvres 1366×768 : 11 section(s) sur 11 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /actualites 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /artiste 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /boutique 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /oeuvres 390×844 : 11 section(s) sur 11 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
