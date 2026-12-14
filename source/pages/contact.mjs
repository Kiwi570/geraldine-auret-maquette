/* Contact · ouverture courte (titre, e-mail en grand, rayon de lumière sur le mur), formulaire simulé dont l'objet et l'œuvre
   sont préremplis par l'adresse (?sujet=acquisition&oeuvre=…), atelier et réseaux. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'artiste/portrait-pierre-1333.webp' };

export default (c) => {
  const sujets = Object.keys(c.donnees.sujets);
  return html`
<section class="c-ouverture" id="debut">
  <div class="conteneur c-ouverture-grille">
    <div class="c-texte">
      <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
      <p data-anime class="masque-ecran-tres-bas">${c.t('contact.texte')}</p>
      <p class="c-email" data-info-cle><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <p data-anime><a class="bouton" href="#formulaire" data-action-principale>${c.t('contact.action')}</a></p>
    </div>
    ${c.media({ nom: 'artiste/portrait-pierre', alt: c.s('contact.portraitAlt'), priorite: true, classe: 'c-lumiere', sizes: '(max-width: 760px) 100vw, 44vw', cadrage: '50% 40%', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  </div>
</section>

<section class="c-form-section" id="formulaire">
  <div class="conteneur c-form-grille">
    <h2 data-anime="lignes">${c.t('contact.formTitre')}</h2>
    <div class="c-form-cadre" data-effet="envoi-trait">
      <form data-formulaire class="formulaire" action="#" novalidate>
        <fieldset class="c-sujets"><legend>${c.t('contact.objet')}</legend>
          ${sujets.map((k, i) => html`<label class="choix"><input type="radio" name="sujet" value="${k}"${i === sujets.length - 1 ? brut(' checked') : ''}><span>${c.donnees.sujets[k]}</span></label>`)}
        </fieldset>
        <div class="champ"><label for="f-oeuvre">${c.t('contact.oeuvre')}</label>
          <select id="f-oeuvre" name="oeuvre"><option value="">${c.t('contact.aucune')}</option>${c.donnees.oeuvres.map((o) => html`<option value="${o.id}">${o.titre}</option>`)}</select></div>
        <div class="c-deux">
          <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-email">${c.t('contact.emailChamp')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
        <label class="c-case"><input type="checkbox" name="lettre"> <span>${c.t('contact.lettre')}</span></label>
        <p class="mention-donnees" id="donnees">${c.t('contact.donnees')}</p>
        <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
      <svg class="c-trait" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true" data-visuel><path d="M4 26 C 130 6, 260 36, 380 18 S 540 8, 596 22" pathLength="1"/></svg>
    </div>
  </div>
</section>

<section class="c-atelier fond-encre" id="atelier">
  <div class="conteneur c-atelier-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.atelier')}</h2>
      <p data-anime>${c.t('contact.atelierTexte')}</p>
      <p class="c-direct" data-anime>${c.t('contact.ecrireDirect')} <a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
    <div>
      <h3>${c.t('contact.reseaux')}</h3>
      <ul class="c-reseaux" data-anime="cascade">${(c.site.reseaux || []).map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>`)}</ul>
    </div>
  </div>
</section>
`;
};
