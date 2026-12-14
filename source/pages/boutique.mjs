/* Boutique de Noël · ouverture « affiche » (la date de fin en très grand, le compte des jours, « dès 360 € »),
   catalogue filtrable avec panier simulé, outil « voir au mur » à l'échelle, garanties, carte de fin. */
import { html, brut } from '../../outils/gabarit.mjs';
import { oeuvreMedia, prix } from '../gabarits/oeuvres.mjs';

export const page = { cle: 'boutique', fichier: 'boutique', imagePartage: 'oeuvres/cosmose-5-721.webp' };

const jours = () => Math.max(0, Math.round((Date.UTC(2027, 0, 10) - Date.parse(new Date().toISOString().slice(0, 10))) / 86400000));

export default (c) => {
  const B = c.donnees.oeuvres.filter((o) => o.boutique);
  const cats = ['toile', 'encre', 'bois'];
  return html`
<section class="b-ouverture" id="debut">
  <div class="conteneur b-ouverture-grille">
    <div class="b-affiche" data-iris-centre data-effet="compte-noel">
      <p class="b-date" aria-hidden="true">${c.t('boutique.date')}</p>
      <p class="b-jours"><span class="b-restant">${c.t('boutique.restant')}</span> <span class="b-nombre" data-jours>${jours()}</span> <span>${c.t('boutique.jours')}</span></p>
    </div>
    <div class="b-texte">
      <h1 data-anime="lignes">${c.t('boutique.titre')}</h1>
      <p data-anime>${c.t('boutique.texte')}</p>
      <p class="b-actions" data-anime><a class="bouton" href="#catalogue" data-action-principale>${c.t('boutique.action')}</a> <span class="b-prix-appel" data-info-cle>${c.t('boutique.info')}</span></p>
    </div>
  </div>
</section>

<section class="b-catalogue" id="catalogue">
  <div class="conteneur">
    <div class="b-cat-tete">
      <h2 data-anime="lignes">${c.t('boutique.catalogue')}</h2>
      <ul class="b-filtres" aria-label="${c.s('boutique.filtres')}">
        <li><button type="button" class="filtre" data-cat="tout" aria-pressed="true">${c.t('boutique.tout')}</button></li>
        ${cats.map((k) => html`<li><button type="button" class="filtre" data-cat="${k}" aria-pressed="false">${c.t(`boutique.${k}`)}</button></li>`)}
      </ul>
    </div>
    <ul class="b-grille" data-anime="cascade">
      ${B.map((o) => html`<li class="b-carte" data-categorie="${o.categorie}" id="piece-${o.id}">
        <div class="b-cadre">${oeuvreMedia(c, o, { sizes: '(max-width: 760px) 45vw, 22vw' })}</div>
        <h3>${o.titre}</h3>
        <p class="b-cartel">${o.dimensions} · ${o.technique}</p>
        <p class="b-prix" data-prix>${prix(c, o)}</p>
        <p class="b-boutons">
          <button type="button" class="bouton b-ajouter" data-ajouter="${o.id}" aria-label="${c.s('boutique.ajouter')} : ${o.titre}">${c.t('boutique.ajouter')}</button>
          ${o.categorie !== 'bois' ? html`<button type="button" class="lien-fleche b-voir" data-voir-mur="${o.id}">${c.t('boutique.mur')}<span class="visuellement-cache"> : ${o.titre}</span></button>` : ''}
        </p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="b-mur" id="mur" data-effet="echelle">
  <div class="conteneur b-mur-grille">
    <div class="b-mur-texte">
      <h2 data-anime="lignes">${c.t('boutique.murTitre')}</h2>
      <p data-anime>${c.t('boutique.murTexte')}</p>
      <div class="champ"><label for="mur-piece">${c.t('boutique.murChoix')}</label>
        <select id="mur-piece" data-mur-choix>${B.filter((o) => o.categorie !== 'bois').map((o) => html`<option value="${o.id}" data-l="${o.l}" data-h="${o.h}">${o.titre} · ${o.dimensions}</option>`)}</select></div>
      <fieldset class="b-couleurs"><legend>${c.t('boutique.murCouleur')}</legend>
        ${['blanc', 'lin', 'anthracite'].map((k, i) => html`<label class="pastille"><input type="radio" name="couleur-mur" value="${k}"${i === 0 ? brut(' checked') : ''}><span class="pastille-rond pastille-${k}" aria-hidden="true"></span><span class="pastille-nom">${c.t(`boutique.${k}`)}</span></label>`)}
      </fieldset>
      <p class="b-mur-info" aria-live="polite"><strong data-mur-titre></strong><br><span data-mur-dims></span> · <span data-mur-prix data-prix></span></p>
      <p><button type="button" class="bouton" data-mur-ajouter>${c.t('boutique.ajouter')}</button></p>
    </div>
    <div class="b-salon" data-mur-salon data-couleur="blanc" aria-hidden="true">
      <div class="b-salon-oeuvre" data-mur-oeuvre style="--lo:18.75%"><img alt="" data-mur-img src="/assets/images/oeuvres/cosmose-4-827.webp" width="827" height="1125"></div>
      <div class="b-canape"><span>${c.t('boutique.canape')}</span></div>
      <div class="b-regle" data-regle><span></span></div>
    </div>
  </div>
</section>

<section class="b-garanties" id="garanties">
  <div class="conteneur b-garanties-grille">
    ${c.media({ nom: 'grok/papiers', alt: c.s('boutique.papiersAlt'), classe: 'b-papiers', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h2 data-anime="lignes">${c.t('boutique.garantiesTitre')}</h2>
      <dl class="b-gar" data-anime="cascade">
        ${[1, 2, 3, 4].map((i) => html`<div><dt>${c.t(`boutique.g${i}`)}</dt><dd>${c.t(`boutique.g${i}t`)}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>

<section class="b-fin" id="hors-boutique">
  <div class="conteneur b-fin-carte">
    <h2 data-anime="lignes">${c.t('boutique.finTitre')}</h2>
    <p>${c.t('boutique.finTexte')}</p>
    ${c.lien('contact', { params: 'sujet=acquisition', classe: 'bouton bouton--clair', texte: c.t('boutique.finAction'), attrs: 'data-survol="magnetique"' })}
  </div>
</section>

<button type="button" class="b-panier-bouton" data-panier-ouvrir aria-controls="panier" aria-expanded="false">${c.t('boutique.panier')} · <span data-panier-nb>0</span></button>
<div class="panier" id="panier" role="dialog" aria-modal="true" aria-label="${c.s('boutique.panier')}" hidden data-recouvrement>
  <div class="panier-tete"><h2>${c.t('boutique.panier')}</h2><button type="button" class="bouton bouton--contour" data-panier-fermer>${c.t('boutique.fermer')}</button></div>
  <ul class="panier-liste" data-panier-liste></ul>
  <p class="panier-vide" data-panier-vide>${c.t('boutique.panierVide')}</p>
  <p class="panier-total"><span>${c.t('boutique.total')}</span> <strong data-panier-total data-prix>0 €</strong></p>
  <p class="panier-frais">${c.t('boutique.frais')}</p>
  <p><button type="button" class="bouton" data-panier-commander>${c.t('boutique.commander')}</button></p>
  <p data-panier-message role="status" tabindex="-1" hidden>${c.t('boutique.commandeSimulee')}</p>
</div>
<script type="application/json" id="donnees-boutique">${brut(JSON.stringify(B.map((o) => ({ id: o.id, titre: o.titre, dims: o.dimensions, prix: o.prix, l: o.l, h: o.h, retirer: c.s('boutique.retirer') }))).replace(/</g, '\\u003c'))}</script>
`;
};
