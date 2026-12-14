# Rapport d’audit

Projet : `geraldine-auret-maquette` · 14/12/2026 19:31:51 · 7 min · 7 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261214-192441-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **20**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (273), balayage (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-185314-standard | standard | toutes | toutes | 13 | 29 | 1 | échecs |
| 20261214-191737-standard-cible-partiel | standard | /,/404,/actualites,/boutique,/contact,/oeuvres,/artiste | fichiers, mesures, mouvement | 4 | 19 | 0 | échecs |
| **20261214-192441-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 3 | 20 | 0 | échecs |

## Échecs

### texte coupé (3)

- **texte coupé** — `/` — section#parcours > div.parcours-collant > div.parcours-panneau:nth-of-type(2) > h2.parcours-titre « LE TRAIT D'OUTREMER » — coupé par section#parcours > div.parcours-collant « Montpellier Elne Marseille Mougins Lille New York  » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/` — div.parcours-collant > div.parcours-panneau:nth-of-type(2) > p.parcours-suite:nth-of-type(2) > a.lien-fleche « Toutes les expositions » — coupé par section#parcours > div.parcours-collant « Montpellier Elne Marseille Mougins Lille New York  » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(3) > g.carte-ville-in > text — coupé par section#parcours > div.parcours-collant > div.parcours-carte:nth-of-type(1) « Montpellier Elne Marseille Mougins Lille New York » _(320×568 sansJs, 375×667 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `actualites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (17)

- **section sans visuel** — `/` — section#actualites « ACTUALITÉS Jusqu'au 10 janvier 2027 BOUTIQUE DE NO » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#acquerir « ACQUÉRIR, EXPOSER, COLLABORER Pour une toile qui n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#debut « ACTUALITÉS Où voir les toiles en ce moment, et ce  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, +30)_
- **section sans visuel** — `/actualites` — section#agenda « L'AGENDA Tout Expositions Salons Galeries Septembr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#journal « LE JOURNAL D'ATELIER Les articles du site actuel s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#lettre « LA LETTRE D'INFORMATION Les prochaines expositions » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/actualites` — section#debut « ACTUALITÉS Voir l'agenda En ce moment : la Boutiqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/artiste` — section#parcours « LE PARCOURS L'ADOLESCENCE La passion de l'art, déj » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/artiste` — section#expositions « EXPOSITIONS Expositions personnelles · 2020 à 2026 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/artiste` — section#boutique-noel « LA BOUTIQUE DE NOËL EST OUVERTE Encres, toiles et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/boutique` — section#debut « 10.01.2027 ENCORE 27 JOURS BOUTIQUE DE NOËL 15 piè » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, +30)_
- **section sans visuel** — `/boutique` — section#mur « VOIR AU MUR Chaque pièce à sa vraie taille, sur un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_
- **section sans visuel** — `/boutique` — section#hors-boutique « UNE ŒUVRE HORS BOUTIQUE ? Pour une toile exposée o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/boutique` — section#debut « 10.01.2027 ENCORE 27 JOURS BOUTIQUE DE NOËL Voir l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Objet Acquérir une œuvre Exposer ses » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#atelier « L'ATELIER À Montpellier, dans le sud de la France. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/oeuvres` — section#acquerir « UNE TOILE VOUS ATTEND PEUT-ÊTRE Les pièces disponi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/artiste` — section#debut > div.a-ouverture-texte:nth-of-type(2) > p.a-info:nth-of-type(3) « Atelier à Montpellier · première exposition à 17 a » _(844×390 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 48 min de travail pour 85 min de budget, 164 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 11 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /actualites : aucune section épinglée ou plein écran.
- Tient dans l'écran /artiste : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /oeuvres : aucune section épinglée ou plein écran.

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
