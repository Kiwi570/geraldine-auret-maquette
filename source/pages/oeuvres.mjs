/* Œuvres · ouverture « salle » (trois toiles qui s'accrochent l'une après l'autre), filtres par série (gardés dans l'adresse),
   une section par série (ancre = identifiant de la série), visionneuse avec loupe, bande courte vers la boutique. */
import { html, brut } from '../../outils/gabarit.mjs';
import { oeuvreMedia, cartel } from '../gabarits/oeuvres.mjs';

export const page = { cle: 'oeuvres', fichier: 'oeuvres', imagePartage: 'oeuvres/resonances-960.webp' };

/* Chaque série a sa mise en page selon le nombre de pièces : une toile seule en grand, un duo décalé, un trio,
   une frise accrochée en quinconce, ou une pièce en vedette avec les autres autour. */
const forme = (n) => (n === 1 ? 'solo' : n === 2 ? 'duo' : n === 3 ? 'trio' : n === 4 ? 'frise' : 'vedette');
const TAILLES = { solo: '(max-width: 760px) 90vw, 44vw', duo: '(max-width: 760px) 80vw, 30vw', trio: '(max-width: 760px) 80vw, 22vw', frise: '(max-width: 760px) 44vw, 22vw', vedette: '(max-width: 760px) 44vw, 18vw' };

const ORDRE = ['cosmose', 'noir-calme-volupte', 'beyond-blue', 'resonances', 'femme-peau-bleue', 'vibrations', 'encres', 'courbes', 'objets'];

export default (c) => {
  const O = c.donnees.oeuvres;
  const series = ORDRE.map((id) => ({ id, nom: O.find((o) => o.serieId === id)?.serie, oeuvres: O.filter((o) => o.serieId === id) })).filter((s) => s.oeuvres.length);
  const tete = ['resonances', 'beyond-blue', 'cosmose-1'].map((id) => O.find((o) => o.id === id));
  return html`
<section class="o-ouverture" id="debut">
  <div class="conteneur o-ouverture-texte">
    <h1 data-anime="lignes">${c.t('oeuvres.titre')}</h1>
    <p class="o-intro" data-anime>${c.t('oeuvres.texte')}</p>
    <p class="o-actions" data-anime><a class="bouton" href="#series" data-action-principale>${c.t('oeuvres.action')}</a> <span class="o-info" data-info-cle>${c.t('oeuvres.info')}</span></p>
  </div>
  <div class="o-mur" data-effet="accrochage-salle">
    <span class="o-cimaise" aria-hidden="true"></span>
    ${tete.map((o, i) => html`<div class="o-toile"${i === 1 ? html` data-iris-centre` : ''} style="--i:${i}">${oeuvreMedia(c, o, { priorite: i === 1, sizes: '(max-width: 760px) 40vw, 26vw' })}</div>`)}
  </div>
</section>

<nav class="o-filtres conteneur" id="series" aria-label="${c.s('oeuvres.filtres')}">
  <ul>
    <li><button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('oeuvres.tout')}</button></li>
    ${series.map((s) => html`<li><button type="button" class="filtre" data-filtre="${s.id}" aria-pressed="false">${s.nom}</button></li>`)}
  </ul>
</nav>

${series.map((s, k) => html`<section class="o-serie o-serie--${forme(s.oeuvres.length)}${k % 2 ? ' o-serie--b o-serie--inverse' : ''}" id="${s.id}" data-serie="${s.id}">
  <div class="conteneur o-serie-grille">
    <header class="o-serie-tete">
      <p class="o-serie-n">${String(k + 1).padStart(2, '0')}</p>
      <h2 data-anime="lignes">${s.nom}</h2>
      <p>${c.t(`oeuvres.serie.${s.id}`)}</p>
    </header>
    <ul class="o-liste" data-anime="cascade">
      ${s.oeuvres.map((o, j) => html`<li class="o-carte">
        <button type="button" class="o-ouvrir" data-voir="${o.id}" aria-label="${c.s('oeuvres.ouvrir')} : ${o.titre}">
          <span class="o-cadre">${oeuvreMedia(c, o, { sizes: forme(s.oeuvres.length) === 'vedette' && j === 0 ? '(max-width: 760px) 90vw, 36vw' : TAILLES[forme(s.oeuvres.length)] })}</span>
        </button>
        <h3>${o.titre}</h3>
        <p class="o-cartel" data-effet="cartel">${cartel(c, o, { court: true })}</p>
        <p class="o-dispo">${o.boutique && o.categorie !== 'bois' ? c.lien('boutique', { params: `oeuvre=${o.id}`, ancre: 'mur', classe: 'lien-fleche', texte: html`${c.t('oeuvres.mur')}<span class="visuellement-cache"> : ${o.titre}</span>` }) : o.boutique ? c.lien('boutique', { ancre: `piece-${o.id}`, classe: 'lien-fleche', texte: html`${c.t('oeuvres.panier')}<span class="visuellement-cache"> : ${o.titre}</span>` }) : c.lien('contact', { params: `sujet=acquisition&oeuvre=${o.id}`, classe: 'lien-fleche', texte: html`${c.t('oeuvres.demander')}<span class="visuellement-cache"> : ${o.titre}</span>` })}</p>
      </li>`)}
    </ul>
  </div>
</section>`)}

<section class="o-fin" id="acquerir">
  <div class="conteneur o-fin-carte">
    <svg class="o-fin-trait" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace"><path d="M4 14 C 90 4, 200 22, 396 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
    <h2 data-anime="lignes">${c.t('oeuvres.finTitre')}</h2>
    <p data-anime>${c.t('oeuvres.finTexte')}</p>
    <p class="o-fin-actions">${c.lien('boutique', { classe: 'bouton', texte: c.t('oeuvres.finBoutique') })} ${c.lien('contact', { params: 'sujet=acquisition', classe: 'bouton bouton--contour', texte: c.t('oeuvres.finEcrire') })}</p>
  </div>
</section>

<div class="visionneuse" id="visionneuse" role="dialog" aria-modal="true" aria-label="${c.s('oeuvres.visionneuse')}" hidden data-recouvrement>
  <div class="v-scene">
    <figure class="v-figure"><div class="v-image" data-loupe-zone><span class="v-loupe" aria-hidden="true"></span></div></figure>
    <div class="v-texte">
      <p class="v-serie" data-v-serie></p>
      <h2 class="v-titre" data-v-titre></h2>
      <p class="v-cartel" data-v-cartel></p>
      <p class="v-aide"><span class="aide-souris">${c.t('oeuvres.loupe')}</span><span class="aide-tactile">${c.t('oeuvres.loupeTactile')}</span></p>
      <p class="v-action" data-v-action></p>
    </div>
  </div>
  <button type="button" class="v-btn v-fermer" data-v-fermer>${c.t('oeuvres.fermer')}</button>
  <button type="button" class="v-btn v-prec" data-v-prec aria-label="${c.s('oeuvres.precedente')}">←</button>
  <button type="button" class="v-btn v-suiv" data-v-suiv aria-label="${c.s('oeuvres.suivante')}">→</button>
</div>
<script type="application/json" id="donnees-oeuvres">${brut(JSON.stringify(O.map((o) => ({ id: o.id, titre: o.titre, serie: o.serie, dims: o.dimensions, tech: o.technique, prix: o.prix, boutique: o.boutique }))).replace(/</g, '\\u003c'))}</script>
`;
};
