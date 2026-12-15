/* Accueil · direction « Le trait d'outremer ».
   Ordre : la toile accrochée (ouverture), la citation du souffle, la salle des séries, LE MOMENT (le trait d'outremer, à la place
   du bloc des expositions), la Boutique de Noël, l'artiste, les actualités, l'appel final (seul grand appel du site). */
import { html } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/carte.mjs';
import { oeuvreMedia, cartel, prix, statutDate } from '../gabarits/oeuvres.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'oeuvres/cosmose-1-1440.webp' };

export default (c) => {
  const O = c.donnees.oeuvres;
  const parId = (id) => O.find((o) => o.id === id);
  const etapes = c.donnees.parcours;
  const series = c.donnees.accueil.series.map(parId).filter(Boolean);
  const noel = c.donnees.accueil.noel.map(parId).filter(Boolean);
  const actus = c.donnees.agenda.filter((a) => a.accueil);
  const ouverture = parId('cosmose-1');
  return html`
<section class="ouverture ecran" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre ouv-anim">${c.t('accueil.ouverture.surtitre')}</p>
    <h1 class="ouverture-titre"><span class="ouv-ligne">${c.t('accueil.ouverture.titre1')}</span> <span class="ouv-ligne">${c.t('accueil.ouverture.titre2')}</span></h1>
    <svg class="nom-trait" viewBox="0 0 520 40" preserveAspectRatio="none" aria-hidden="true" data-visuel><path d="M6 26 C 90 8, 170 34, 260 20 S 430 6, 514 18" pathLength="1"/></svg>
    <p class="ouverture-intro ouv-anim masque-ecran-bas">${c.t('accueil.ouverture.intro')}</p>
    <p class="ouverture-actions ouv-anim">
      ${c.lien('oeuvres', { classe: 'bouton', texte: c.t('accueil.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('boutique', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.ouverture.boutique') })}
    </p>
    <p class="ouverture-info ouv-anim" data-info-cle>${c.t('accueil.ouverture.info')}</p>
  </div>
  <div class="ouverture-mur">
    ${c.media({ nom: 'grok/mur-ouverture', alt: '', priorite: true, classe: 'mur-fond', sizes: '(max-width: 760px) 100vw, 56vw' })}
    <div class="halo" data-effet="halo-souffle" aria-hidden="true"></div>
    <div class="accroche" data-iris-centre>
      ${oeuvreMedia(c, ouverture, { priorite: true, sizes: '(max-width: 760px) 70vw, 30vw', classe: 'accroche-toile' })}
    </div>
    <p class="accroche-cartel ouv-anim">${cartel(c, ouverture)}</p>
  </div>
</section>

<section class="souffle" id="souffle">
  <div class="conteneur souffle-grille">
    <blockquote class="souffle-citation" data-effet="souffle-mots">
      <p>${c.donnees.accueil.citation.replace('« ', '«\u00a0').replace(' »', '\u00a0»').split(' ').map((m, i) => html`<span class="sm" style="--i:${i}">${m}</span> `)}</p>
      <footer>${c.t('accueil.souffle.signature')}</footer>
    </blockquote>
    <div class="souffle-cote">
      ${c.media({ nom: 'grok/pigment-outremer', alt: c.s('accueil.souffle.alt'), classe: 'souffle-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
      <p class="souffle-texte" data-anime>${c.t('accueil.souffle.texte')}</p>
    </div>
  </div>
</section>

<section class="salle" id="series" data-effet="fond-teinte">
  <div class="conteneur salle-tete">
    <h2 data-anime="lignes">${c.t('accueil.series.titre')}</h2>
    <p data-anime>${c.t('accueil.series.texte')}</p>
  </div>
  <div class="salle-piste" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.series.region')}">
    <div class="salle-rail" data-effet="salle">
    <span class="s-cimaise" aria-hidden="true"></span>
    ${series.map((o) => html`<article class="salle-oeuvre" data-teinte="${o.teinte || '#dfe3ee'}">
      <div class="salle-cadre">${oeuvreMedia(c, o, { sizes: '(max-width: 760px) 70vw, 28vw' })}</div>
      <h3>${o.titre}</h3>
      <p class="salle-cartel">${cartel(c, o, { court: true })}</p>
      <p>${c.lien('oeuvres', { ancre: o.serieId, texte: html`${c.t('accueil.series.voir')} <span class="visuellement-cache">${o.serie}</span>`, classe: 'lien-fleche' })}</p>
    </article>`)}
    </div>
  </div>
</section>

<section class="parcours fond-encre" id="parcours" data-moment data-scene data-entete-cache style="--etapes:${etapes.length}">
  <div class="parcours-collant" data-collant>
    <div class="parcours-carte">
      ${carte(etapes, 'large')}
      ${carte(etapes, 'etroit')}
    </div>
    <div class="parcours-panneau">
      <h2 class="parcours-titre">${c.t('accueil.parcours.titre')}</h2>
      <p class="parcours-km" aria-hidden="true"><span class="km-valeur" data-km>0</span> <span class="km-unite">${c.t('accueil.parcours.unite')}</span></p>
      <ol class="parcours-etapes">
        ${etapes.map((e, i) => html`<li class="etape${i === 0 ? ' active' : ''}" data-etape="${i}" data-km="${e.km}" id="etape-${e.id}">
          <p class="etape-ville"><span class="etape-n">${String(i + 1).padStart(2, '0')}</span> ${e.ville} <span class="etape-dist">· ${c.t('accueil.parcours.depuis', { km: new Intl.NumberFormat('fr-FR').format(e.km) })}</span></p>
          <h3>${e.titre}</h3>
          <p class="etape-lieu">${e.lieu}</p>
          <p class="etape-texte">${e.texte}</p>
          ${e.photo ? html`<div class="etape-oeuvre">${c.media({ nom: e.photo, alt: e.photoAlt, classe: 'etape-photo', sizes: '(max-width: 760px) 30vw, 14vw' })}<p>${e.cartel}</p></div>` : e.oeuvre && parId(e.oeuvre) ? html`<div class="etape-oeuvre">${oeuvreMedia(c, parId(e.oeuvre), { sizes: '(max-width: 760px) 30vw, 12vw' })}<p>${e.cartel}</p></div>` : ''}
        </li>`)}
      </ol>
      <p class="parcours-suite">${c.lien('actualites', { ancre: 'agenda', classe: 'lien-fleche', texte: c.t('accueil.parcours.suite') })}</p>
    </div>
  </div>
</section>

<section class="noel" id="boutique-noel">
  <div class="conteneur noel-tete">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.noel.titre')}</h2>
      <p data-anime>${c.t('accueil.noel.texte')}</p>
    </div>
    <p class="noel-compte" data-compte-noel>${c.t('accueil.noel.encore')} <span class="jours" data-jours>${Math.max(0, Math.round((Date.UTC(2027, 0, 10) - Date.parse(new Date().toISOString().slice(0, 10))) / 86400000))}</span> ${c.t('accueil.noel.jours')}</p>
  </div>
  <ul class="conteneur noel-grille" data-effet="accrochage">
    ${noel.map((o, i) => html`<li class="noel-carte" style="--i:${i}">
      <div class="noel-cadre">${oeuvreMedia(c, o, { sizes: '(max-width: 760px) 45vw, 22vw' })}</div>
      <h3>${o.titre}</h3>
      <p class="noel-cartel">${o.dimensions} · ${o.technique}</p>
      <p class="noel-prix" data-prix>${prix(c, o)}</p>
      ${o.categorie !== 'bois' ? c.lien('boutique', { params: `oeuvre=${o.id}`, ancre: 'mur', classe: 'lien-fleche', texte: html`${c.t('accueil.noel.mur')}<span class="visuellement-cache"> : ${o.titre}</span>` }) : c.lien('boutique', { ancre: `piece-${o.id}`, classe: 'lien-fleche', texte: html`${c.t('accueil.noel.voir')}<span class="visuellement-cache"> : ${o.titre}</span>` })}
    </li>`)}
  </ul>
  <p class="conteneur noel-fin" data-anime>${c.lien('boutique', { classe: 'bouton', texte: c.t('accueil.noel.action') })}</p>
</section>

<section class="artiste-accueil" id="artiste">
  <div class="conteneur artiste-grille">
    <div class="artiste-portrait" data-effet="revelation-pinceau">
      ${c.media({ nom: 'artiste/portrait', alt: c.s('accueil.artiste.alt'), classe: 'portrait-media', sizes: '(max-width: 760px) 90vw, 40vw', cadrage: '50% 30%' })}
      <svg class="pinceau" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true" data-visuel><path d="M0 70 C 60 20, 120 100, 200 50 S 330 10, 400 60 L 400 120 L 0 120 Z"/></svg>
    </div>
    <div>
      <h2 data-anime="lignes">${c.t('accueil.artiste.titre')}</h2>
      <p data-anime>${c.t('accueil.artiste.texte')}</p>
      <dl class="reperes">
        <div><dt><span data-compteur="17">17</span> ${c.t('accueil.artiste.ans')}</dt><dd>${c.t('accueil.artiste.ansTexte')}</dd></div>
        <div><dt>2024</dt><dd>${c.t('accueil.artiste.nyTexte')}</dd></div>
      </dl>
      <p data-anime>${c.lien('artiste', { classe: 'lien-fleche', texte: c.t('accueil.artiste.action') })}</p>
    </div>
  </div>
</section>

<section class="actus-accueil" id="actualites">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.actus.titre')}</h2>
    <ul class="actus-liste" data-effet="tampon-termine">
      ${actus.map((a) => html`<li class="actu" data-debut="${a.debut || ''}" data-fin="${a.fin || ''}"${a.passe ? html` data-passe` : ''}>
        <p class="actu-dates">${a.dates}</p>
        <h3>${a.titre}</h3>
        <p class="actu-lieu">${a.lieu}</p>
        <span class="tampon" data-statut>${statutDate(c, a)}</span>
      </li>`)}
    </ul>
    <p data-anime>${c.lien('actualites', { classe: 'lien-fleche', texte: c.t('accueil.actus.action') })}</p>
  </div>
</section>

<section class="appel fond-encre" id="acquerir">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <div>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-email"><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <svg class="appel-trait" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true" data-visuel data-effet="trait-final"><path d="M4 18 C 120 4, 260 28, 380 14 S 540 8, 596 16" pathLength="1"/></svg>
      <p class="appel-actions">
        ${c.lien('contact', { params: 'sujet=acquisition', classe: 'bouton bouton--clair', texte: c.t('accueil.appel.ecrire'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('boutique', { classe: 'bouton bouton--contour-clair', texte: c.t('accueil.appel.boutique') })}
      </p>
    </div>
  </div>
</section>
`;
};
