# Géraldine Auret · maquette v2

Maquette du nouveau site de Géraldine Auret, peintre abstraite installée à Montpellier. Site actuel : www.geraldine-auret.fr (Wix).
Adresse de la maquette : https://geraldine-auret-maquette.vercel.app

Direction « Le trait d'outremer » : fond blanc bleuté de galerie, noir d'encre, accent bleu outremer ; titres en Jost (capitales espacées), texte en Albert Sans.
Pages : accueil, œuvres, boutique, l'artiste, actualités, contact, page introuvable.
Moment de l'accueil : un trait d'encre outremer relie, au défilement, les lieux où les toiles ont été montrées (Montpellier, Marseille, Elne, Mougins, Lille, New York, du plus proche au plus lointain), avec la distance depuis l'atelier ; la carte suit le trait.

## Ce que la cliente doit fournir

### Obligatoire avant la mise en ligne
- Mentions légales : à compléter (éditrice, SIRET, adresse de contact).
- Politique de confidentialité : à compléter (formulaire de contact, lettre d'information).
- Conditions générales de vente : à compléter (le site actuel en a ; à reprendre et vérifier).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse lue le 14 décembre 2026 dans les documents juridiques de vercel.com).
- Crédits : la mention « Illustration générée » accompagne les images créées par IA (murs, pigment, papiers, cadre vide). Elle reste sur le site final.

### À confirmer
- L'e-mail : la boutique du site actuel donne contact@auret.fr, alors que le domaine est geraldine-auret.fr. La maquette affiche contact@auret.fr.
- La Boutique de Noël : « livraison offerte en France métropolitaine pour certaines œuvres jusqu'au 10 janvier 27 ». La maquette lit 10 janvier 2027 et ne dit pas quelles œuvres : préciser lesquelles.
- Hauteur et largeur des œuvres : la maquette lit les dimensions comme « hauteur × largeur » (102 × 73 cm = 102 cm de haut) d'après les photos. L'outil « Voir au mur » et la vitrine à l'échelle de la boutique s'en servent.
- Disponibilité : aucune pièce n'est marquée vendue sur le site actuel ; la maquette les présente toutes comme disponibles.

### Retiré ou remplacé faute d'information
- Galerie (page Œuvres) : ni année, ni dimensions, ni technique pour RÉSONANCES, VIBRATIONS, UNE FEMME À LA PEAU BLEUE, VORTEX BLEU, les œuvres de série sans titre et le vase : affichés « Prix sur demande », sans dimensions. Fournir titre, dimensions, technique, année et disponibilité.
- Œuvres sans titre sur le site actuel, désignées par les mots de son propre texte : « Toile issue de « Résonances » », « Monochrome bleu », « Fond blanc et bleu outremer », « Noire, crème et sépia ».
- Expositions : l'année de « Au cœur des caves » (Domaine Sol Payré, Elne) n'est pas indiquée ; les dates exactes de Solid'Art 2026 et de la sélection chez Art de Claire Galerie non plus. La maquette n'en invente aucune.
- Lille (« Volutes oniriques ») : aucune photo de l'exposition ; l'étape du trait d'outremer n'a pas d'image.
- Journal d'atelier (page Actualités) : seuls les sujets des articles sont listés ; les textes sont à reprendre.
- Adresse de l'atelier, horaires, visites : absents du site actuel, donc absents de la maquette.
- Photos d'ambiance de COSMOSE #4 et #5 : le site actuel ne les montre que dans des intérieurs mis en scène ; la maquette découpe la toile encadrée dans ces images. Des photos de face, sur fond neutre, en haute définition, seraient meilleures (BEYOND BLUE aussi : 720 px seulement).
- Correspondance « Noir, calme et volupté #1 / #2 » : reprise des textes alternatifs du site actuel, à vérifier.

## Ce qui est simulé (à retirer ou brancher à la mise en ligne définitive)
- Panier et commande : simulés, rien n'est payé ; à brancher sur la vraie boutique (Wix, Shopify, Stripe…).
- Formulaire de contact et lettre d'information : simulés, rien n'est envoyé.
- Consigne noindex : dans chaque page (`source/gabarits/commun.mjs`) et dans `vercel.json` (X-Robots-Tag). À retirer.
- Mentions « à compléter » du pied de page : à remplacer par les vraies pages.

## À garder
- La mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; œuvres : `donnees/oeuvres.json` ; expositions : `donnees/parcours.json`, `donnees/agenda.json`, `donnees/expositions.json`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les pages HTML à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## Images sources
Le zip ne contient que les images dérivées (`recu/site/cosmose-4.jpg`, `cosmose-5.jpg`, les `*-net.png` détourés, `logo.svg`). Les originaux sont dans `~/Downloads/geraldine-auret-recu` (images du site) et dans le zip Grok ; pour relancer `produire.mjs`, les recopier dans `recu/site/` et `recu/grok/`. Le dossier `recu/` n'est pas envoyé sur GitHub (`.gitignore`).
