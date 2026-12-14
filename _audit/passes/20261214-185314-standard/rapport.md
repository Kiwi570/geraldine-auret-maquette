# Rapport d’audit

Projet : `geraldine-auret-maquette` · 14/12/2026 19:15:01 · 22 min · 7 page(s) · audit standard

## Résumé

- Statut : **13 échec(s)**
- Passe : `20261214-185314-standard` · version ?v=1
- Échecs : **13**
- À regarder : **29**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), parcours du projet (1), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (16), souris immobile (2), vitesse (6), captures (1)

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — section#parcours > div.parcours-collant > div.parcours-panneau:nth-of-type(2) > h2.parcours-titre « LE TRAIT D'OUTREMER » — coupé par section#parcours > div.parcours-collant « Montpellier Elne Marseille Mougins Lille New York  » _(844×390 normal)_
- **texte coupé** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(2) > g.carte-ville-in > text — coupé par section#parcours > div.parcours-collant « Montpellier Elne Marseille Mougins Lille New York  » _(390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(3) > g.carte-ville-in > text — avec li#etape-marseille > p.etape-texte:nth-of-type(3) « Exposition du 3 juillet au 30 août 2025. Et au 36, » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(7) > g.carte-ville-in > text — avec li#etape-montpellier > p.etape-ville:nth-of-type(1) « 01 MONTPELLIER · 0 km » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(7) > g.carte-ville-in > text — avec li#etape-montpellier > p.etape-ville:nth-of-type(1) > span.etape-dist:nth-of-type(2) « · 0 km » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — svg.carte.carte--etroit:nth-of-type(2) > g.carte-ville:nth-of-type(7) > g.carte-ville-in > text — avec div.parcours-collant > div.parcours-panneau:nth-of-type(2) > p.parcours-km:nth-of-type(1) > span.km-unite:nth-of-type(2) « KM DEPUIS L'ATELIER » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/actualites` — section#lettre > div.conteneur.n-lettre-grille > div > h2 « LA LETTRE D'INFORMATION » — avec section#lettre > div.conteneur.n-lettre-grille > form.n-form > p.mention-donnees:nth-of-type(1) « Votre adresse ne sert qu'à envoyer la lettre ; dés » _(844×390 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div > p.introuvable-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.c-ouverture-grille > div.c-texte > p:nth-of-type(3) > a.bouton « Remplir le formulaire » _(844×390 normal)_

### image non chargée (2)

- **image non chargée** — `/boutique` — div.conteneur.b-mur-grille > div.b-salon:nth-of-type(2) > div.b-salon-oeuvre:nth-of-type(1) > img _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **image non chargée** — `/oeuvres` — div.v-scene > figure.v-figure > div.v-image > img _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/artiste` — section#boutique-noel.a-fin — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/boutique` — section#hors-boutique.b-fin — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `actualites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (18)

- **section sans visuel** — `/` — section#actualites « ACTUALITÉS Jusqu'au 10 janvier 2027 BOUTIQUE DE NO » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#acquerir « ACQUÉRIR, EXPOSER, COLLABORER Pour une toile qui n » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#parcours « Montpellier Elne Marseille Mougins Lille New York  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs)_
- **section sans visuel** — `/actualites` — section#debut « ACTUALITÉS Où voir les toiles en ce moment, et ce  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/actualites` — section#agenda « L'AGENDA Tout Expositions Salons Galeries Septembr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/actualites` — section#journal « LE JOURNAL D'ATELIER Les articles du site actuel s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/actualites` — section#lettre « LA LETTRE D'INFORMATION Les prochaines expositions » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/actualites` — section#debut « ACTUALITÉS Voir l'agenda En ce moment : la Boutiqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/artiste` — section#parcours « LE PARCOURS L'ADOLESCENCE La passion de l'art, déj » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/artiste` — section#expositions « EXPOSITIONS Expositions personnelles · 2020 à 2026 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/artiste` — section#boutique-noel « LA BOUTIQUE DE NOËL EST OUVERTE Encres, toiles et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/boutique` — section#debut « 10.01.2027 ENCORE 27 JOURS BOUTIQUE DE NOËL 15 piè » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansJs, +4)_
- **section sans visuel** — `/boutique` — section#hors-boutique « UNE ŒUVRE HORS BOUTIQUE ? Pour une toile exposée o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +5)_
- **section sans visuel** — `/boutique` — section#mur « VOIR AU MUR Chaque pièce à sa vraie taille, sur un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/boutique` — section#debut « 10.01.2027 ENCORE 27 JOURS BOUTIQUE DE NOËL Voir l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Objet Acquérir une œuvre Exposer ses » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#atelier « L'ATELIER À Montpellier, dans le sud de la France. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/oeuvres` — section#acquerir « UNE TOILE VOUS ATTEND PEUT-ÊTRE Les pièces disponi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouverture-mur:nth-of-type(2) > figure.media.mur-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.souffle-grille > div.souffle-cote > figure.media.souffle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > div.conteneur.introuvable-grille > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/boutique` — div.conteneur.b-mur-grille > div.b-salon:nth-of-type(2) > div.b-canape:nth-of-type(2) > span « CANAPÉ · 2 M » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/boutique` — section#garanties > div.conteneur.b-garanties-grille > figure.media.b-papiers > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.c-ouverture-grille > div.c-texte > p.c-email:nth-of-type(2) « contact@auret.fr » _(844×390 normal)_

### typographie française (1)

- **typographie française** — `/contact` — section#atelier > div.conteneur.c-atelier-grille > div:nth-of-type(1) > p.c-direct:nth-of-type(2) « Ou directement : contact@auret.fr » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/boutique` — écran différent à la même position après rechargement (4.8 %), voir comparaisons/rechargement-boutique-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — section#series.salle — fond-teinte : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 48 min de travail pour 85 min de budget, 164 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 11 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /actualites, /artiste, /boutique, /contact, /oeuvres.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2902 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /actualites (1366×768) : 2457 ms depuis le premier octet
- Ouverture /artiste (1366×768) : 2474 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2476 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2514 ms depuis le premier octet
- Ouverture /oeuvres (1366×768) : 2897 ms depuis le premier octet
- Ouverture / (390×844) : 2918 ms depuis le premier octet
- Ouverture /actualites (390×844) : 2433 ms depuis le premier octet
- film de l'ouverture /actualites 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /artiste (390×844) : 2509 ms depuis le premier octet
- film de l'ouverture /artiste 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (390×844) : 2481 ms depuis le premier octet
- Ouverture /contact (390×844) : 2470 ms depuis le premier octet
- Ouverture /oeuvres (390×844) : 2917 ms depuis le premier octet
- bords de l’écran /artiste 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /oeuvres 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 445 images d’intro, 22 de voile et 176 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /actualites : aucune section épinglée ou plein écran.
- Tient dans l'écran /artiste : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /oeuvres : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 493, tâche la plus longue 0 ms
- Fluidité /actualites 1366×768 (molette) : 0 % d'images lentes sur 190, tâche la plus longue 0 ms
- Fluidité /artiste 1366×768 (molette) : 0 % d'images lentes sur 183, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 0 % d'images lentes sur 292, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /oeuvres 1366×768 (molette) : 2 % d'images lentes sur 405, tâche la plus longue 57 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1363, tâche la plus longue 0 ms
- Fluidité /actualites 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- Fluidité /artiste 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /oeuvres 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /actualites 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /artiste 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement /boutique 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /oeuvres 1366×768 : 11 section(s) sur 11 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /actualites 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /artiste 390×844 : 4 section(s) sur 5 bougent au défilement
- mouvement /boutique 390×844 : 4 section(s) sur 5 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /oeuvres 390×844 : 11 section(s) sur 11 bougent au défilement
- Vitesse / : 0.63 s de calcul au chargement (téléphone ralenti).
- Vitesse /actualites : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /artiste : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /oeuvres : 0.62 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/actualites,/boutique,/contact,/oeuvres,/artiste --seulement=fichiers,mesures,mouvement
```
