/* Œuvres : image entière (jamais recadrée, jamais filtrée), cartel, prix, statut d'une date. */
import { html } from '../../outils/gabarit.mjs';

export function oeuvreMedia(c, o, { sizes = '30vw', priorite = false, classe = '', attrs = '' } = {}) {
  if (!o) return '';
  return c.media({ nom: `oeuvres/${o.id}`, alt: o.alt || o.titre, ratio: o.ratio || undefined, sizes, priorite, classe: `oeuvre-media ${classe}`.trim(), attrs });
}

export const prix = (c, o) => (o.prix ? `${new Intl.NumberFormat('fr-FR').format(o.prix)} €` : c.s('commun.prixDemande'));

export function cartel(c, o, { court = false } = {}) {
  const morceaux = [!court ? o.titre : null, o.dimensions, o.technique].filter(Boolean);
  const sep = morceaux.length ? ' · ' : '';
  return html`${morceaux.join(' · ')}${o.prix ? html`${sep}<span data-prix>${prix(c, o)}</span>` : html`${sep}${c.t('commun.prixDemande')}`}`;
}

/* Statut d'une date de l'agenda, calculé à la génération (le script le recalcule à l'ouverture de la page). */
export function statutDate(c, a) {
  const auj = new Date().toISOString().slice(0, 10);
  if (a.passe) return c.s('commun.termine');
  if (a.fin && a.fin < auj) return c.s('commun.termine');
  if (a.debut && a.debut > auj) return c.s('commun.aVenir');
  if (a.debut || a.fin) return c.s('commun.enCours');
  return c.s('commun.enPermanence');
}
