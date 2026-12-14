/* Page introuvable : un cadre vide, sur le mur. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <p class="surtitre">404</p>
      <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
      <p data-info-cle>${c.t('introuvable.texte')}</p>
      <p class="introuvable-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('oeuvres', { classe: 'bouton bouton--contour', texte: c.t('introuvable.oeuvres') })}</p>
    </div>
    ${c.media({ nom: 'grok/cadre-vide', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  </div>
</section>
`;
