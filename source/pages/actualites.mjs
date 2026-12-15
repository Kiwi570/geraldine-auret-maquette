/* Actualités · ouverture « grand titre puis bandeau » (où voir les toiles maintenant), agenda à statuts automatiques
   (filtres dans l'adresse), journal d'atelier, lettre d'information simulée. */
import { html } from '../../outils/gabarit.mjs';
import { statutDate } from '../gabarits/oeuvres.mjs';

export const page = { cle: 'actualites', fichier: 'actualites', imagePartage: 'oeuvres/femme-peau-bleue-1440.webp' };

export default (c) => {
  const A = c.donnees.agenda;
  const maintenant = A.filter((a) => ['noel-2026', 'mougins', 'silence'].includes(a.id));
  const types = ['exposition', 'salon', 'galerie'];
  /* Photos réelles des accrochages (celles du site actuel), en tirages posés en éventail ; reprises sur les cartes de l'agenda. */
  const P = Object.fromEntries(c.donnees.parcours.filter((e) => e.photo).map((e) => [e.photo, e.photoAlt]));
  const POLAS = ['photos/intercontinental', 'photos/art-de-claire', 'photos/new-york'].map((nom) => ({ nom, alt: P[nom] }));
  const PHOTO = { 'beyond-blue': 'photos/intercontinental', mougins: 'photos/art-de-claire', 'new-york': 'photos/new-york' };
  return html`
<section class="n-ouverture" id="debut">
  <div class="conteneur n-ouverture-grille">
    <div class="n-ouverture-texte">
      <h1 class="n-titre" data-anime="lignes">${c.t('actualites.titre')}</h1>
      <p class="n-intro" data-anime>${c.t('actualites.texte')}</p>
      <p class="n-actions" data-anime><a class="bouton" href="#agenda" data-action-principale>${c.t('actualites.action')}</a> <span class="n-info" data-info-cle>${c.t('actualites.info')}</span></p>
    </div>
    <div class="n-eventail" role="group" aria-label="${c.s('actualites.eventail')}" data-effet="eventail">
      ${POLAS.map((p, i) => html`<figure class="n-pola n-pola--${i + 1}">${c.media({ nom: p.nom, alt: p.alt, sizes: '(max-width: 760px) 40vw, 18vw' })}<figcaption>${c.t(`actualites.pola${i + 1}`)}</figcaption></figure>`)}
    </div>
  </div>
  <div class="n-bandeau" data-iris-centre>
    <p class="n-bandeau-titre">${c.t('actualites.maintenant')}</p>
    <ul class="n-maintenant" data-effet="maintenant">
      ${maintenant.map((a, i) => html`<li style="--i:${i}"><span class="n-pouls" aria-hidden="true"></span><strong>${a.titre}</strong><span>${a.lieu}</span><span class="n-quand">${a.dates}</span></li>`)}
    </ul>
  </div>
</section>

<section class="n-agenda" id="agenda">
  <div class="conteneur">
    <div class="n-agenda-tete">
      <h2 data-anime="lignes">${c.t('actualites.agenda')}</h2>
      <ul class="b-filtres" aria-label="${c.s('actualites.filtres')}">
        <li><button type="button" class="filtre" data-type="tout" aria-pressed="true">${c.t('actualites.tout')}</button></li>
        ${types.map((k) => html`<li><button type="button" class="filtre" data-type="${k}" aria-pressed="false">${c.t(`actualites.${k}`)}</button></li>`)}
      </ul>
    </div>
    <ol class="n-liste" data-effet="tampon-termine">
      ${A.filter((a) => a.type !== 'boutique').map((a) => html`<li class="actu n-actu${PHOTO[a.id] ? ' n-actu--photo' : ''}" data-type="${a.type}" data-debut="${a.debut || ''}" data-fin="${a.fin || ''}"${a.passe ? html` data-passe` : ''}>
        ${PHOTO[a.id] ? c.media({ nom: PHOTO[a.id], alt: P[PHOTO[a.id]], classe: 'n-actu-photo', sizes: '(max-width: 760px) 92vw, 30vw' }) : ''}
        <p class="actu-dates">${a.dates}</p>
        <h3>${a.titre}</h3>
        <p class="actu-lieu">${a.lieu}</p>
        <span class="tampon" data-statut>${statutDate(c, a)}</span>
      </li>`)}
    </ol>
  </div>
</section>

<section class="n-journal" id="journal">
  <div class="conteneur n-journal-grille">
    <div>
      <h2 data-anime="lignes">${c.t('actualites.journal')}</h2>
      <p data-anime>${c.t('actualites.journalTexte')}</p>
    </div>
    <ol class="n-sujets" data-anime="cascade">${c.donnees.journal.map((s, i) => html`<li><span class="n-sujet-n">${String(i + 1).padStart(2, '0')}</span> ${s}</li>`)}</ol>
  </div>
</section>

<section class="n-lettre fond-encre" id="lettre">
  <div class="conteneur n-lettre-grille">
    <div>
      <h2 data-anime="lignes">${c.t('actualites.lettre')}</h2>
      <p data-anime>${c.t('actualites.lettreTexte')}</p>
    </div>
    <form class="n-form" data-formulaire action="#" novalidate>
      <div class="champ"><label for="l-email">${c.t('actualites.email')}</label><input id="l-email" name="email" type="email" autocomplete="email" required></div>
      <p class="mention-donnees">${c.t('actualites.donnees')}</p>
      <button type="submit" class="bouton bouton--clair">${c.t('actualites.inscrire')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
    <svg class="n-lettre-trait" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace"><path d="M4 18 C 120 4, 260 28, 380 14 S 540 8, 596 16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
  </div>
</section>
`;
};
