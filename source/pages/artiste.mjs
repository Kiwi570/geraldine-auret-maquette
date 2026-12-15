/* L'artiste · ouverture scindée (portrait et citation), démarche en trois mots, frise du parcours, expositions, bande de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'artiste', fichier: 'artiste', imagePartage: 'artiste/atelier-1199.webp' };

/* Villes dont une photo d'accrochage existe (photos du site actuel) : la photo apparaît au survol ou au toucher. */
const VILLES_PHOTO = { Marseille: 'photos/intercontinental', Mougins: 'photos/art-de-claire', 'New York': 'photos/new-york' };

export default (c) => {
  const E = c.donnees.expositions;
  const alts = Object.fromEntries(c.donnees.parcours.filter((e) => e.photo).map((e) => [e.photo, e.photoAlt]));
  const PH = Object.fromEntries(Object.entries(VILLES_PHOTO).map(([v, nom], k) => [v, { nom, k, alt: alts[nom] }]));
  return html`
<section class="a-ouverture" id="debut">
  <div class="a-portrait" data-iris-centre>
    ${c.media({ nom: 'artiste/atelier', alt: c.s('artiste.alt'), priorite: true, classe: 'a-portrait-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
  </div>
  <div class="a-ouverture-texte">
    <h1 data-anime="lignes">${c.t('artiste.titre')}</h1>
    <blockquote class="a-citation" data-anime><p>${c.t('artiste.citation')}</p></blockquote>
    <p data-anime class="masque-ecran-bas">${c.t('artiste.texte')}</p>
    <p class="a-actions" data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('artiste.action'), attrs: 'data-action-principale' })}</p>
    <p class="a-info" data-info-cle>${c.t('artiste.info')}</p>
  </div>
</section>

<section class="a-demarche" id="demarche">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('artiste.demarche')}</h2>
    <div class="a-demarche-grille">
      ${c.media({ nom: 'photos/geste', alt: c.s('artiste.gesteAlt'), classe: 'a-pinceaux', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-anime="rideau"' })}
      <dl class="a-trois" data-anime="cascade">
        ${['geste', 'souffle', 'outremer'].map((k) => html`<div><dt>${c.t(`artiste.${k}`)}</dt><dd>${c.t(`artiste.${k}T`)}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>

<section class="a-parcours fond-encre" id="parcours">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('artiste.parcours')}</h2>
    <ol class="frise" data-effet="frise">
      <li class="frise-ligne" aria-hidden="true"><span></span></li>
      ${[1, 2, 3, 4, 5].map((i) => html`<li class="frise-jalon" style="--i:${i}"><p class="frise-quand">${c.t(`artiste.p${i}`)}</p><p>${c.t(`artiste.p${i}t`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="a-expos" id="expositions">
  <div class="conteneur a-expos-grille">
    <h2 data-anime="lignes">${c.t('artiste.expos')}</h2>
    <div>
      <div><h3>${c.t('artiste.persos')}</h3>
      <ul class="a-villes" data-anime="cascade" data-villes-apercu>${E.persos.map((v) => (PH[v] ? html`<li><button type="button" class="a-ville" data-apercu="${PH[v].k}" aria-pressed="false">${v}<span class="visuellement-cache"> : ${PH[v].alt}</span></button></li>` : html`<li>${v}</li>`))}</ul>
      <p class="a-villes-aide"><span class="aide-souris">${c.t('artiste.villesAide')}</span><span class="aide-tactile">${c.t('artiste.villesAideTactile')}</span></p>
      <div class="a-apercu" aria-hidden="true">${Object.values(PH).map((p) => c.media({ nom: p.nom, alt: '', classe: 'a-apercu-photo', sizes: '280px', attrs: `data-k="${p.k}"` }))}</div></div>
      <div><h3>${c.t('artiste.salons')}</h3>
      <ul class="a-salons" data-anime="cascade">${E.salons.map((s) => html`<li><strong>${s.nom}</strong> <span>${s.ville}</span></li>`)}</ul></div>
    </div>
  </div>
</section>

<section class="a-fin" id="boutique-noel">
  <div class="conteneur a-fin-bande" data-anime="cascade">
    <p class="a-fin-titre">${c.t('artiste.finTitre')}</p>
    <p>${c.t('artiste.finTexte')}</p>
    ${c.lien('boutique', { classe: 'bouton', texte: c.t('artiste.finAction') })}
  </div>
</section>
`;
};
