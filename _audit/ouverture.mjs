/* Ouverture et moment de l'accueil (v11.2). Remplace grille.mjs : la grille wouahou des versions 10 est retirée.
   Le script ne juge pas le goût : il vérifie des marques, et tout ce qu'il relève est « à regarder », jamais un échec.
   - chaque page a un objet d'ouverture [data-iris-centre], un seul : l'intro finit sur lui, le voile s'ouvre sur lui ;
   - l'intro finit sur la page (versObjet dans assets/js) ;
   - l'accueil a son moment : un élément [data-moment], un seul (SKILL.md, « Le moment de l'accueil ») ; il ne se décline
     pas sur les autres pages. Sa taille à l'écran et sa longueur se mesurent sur le film : _audit/apercu.mjs. */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const compter = (h, re) => (h.match(re) || []).length;
const OBJET = /\sdata-iris-centre(?:=["'][^"']*["'])?(?=[\s>/])/g;
const MOMENT = /\sdata-moment(?:=["'][^"']*["'])?(?=[\s>/])/g;

export function controlesOuverture(racine, pagesRel, { rapport: R, versUrl }) {
  const pages = pagesRel.map((rel) => {
    let h = '';
    try { h = readFileSync(join(racine, rel), 'utf8'); } catch {}
    const main = (h.match(/<main\b[^>]*>/i) || [''])[0];
    return { rel, url: (versUrl ? versUrl(rel) : rel) || '/', h, legale: /data-sans-effet/.test(main) || /404\.html$/.test(rel) };
  });
  const contenu = pages.filter((p) => !p.legale);
  for (const p of contenu) {
    const n = compter(p.h, OBJET);
    if (n === 0) R.regarder('ouverture : objet d’ouverture absent', 'aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran', { page: p.url });
    else if (n > 1) R.regarder('ouverture : plusieurs objets d’ouverture', `${n} éléments data-iris-centre : un seul par page`, { page: p.url });
    else R.ok('objet d’ouverture');
  }
  const lireJs = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? (f === 'vendor' || f === 'socle' ? [] : lireJs(p)) : p.endsWith('.js') ? [readFileSync(p, 'utf8')] : []; }) : []);
  if (!/\bversObjet\s*\(/.test(lireJs(join(racine, 'assets/js')).join('\n'))) R.regarder('ouverture : l’intro ne finit pas sur la page', 'versObjet(tl, …) absent de assets/js (socle : import { versObjet } de ./socle/index.js)');
  else R.ok('intro vers l’objet');

  /* Le moment : sur l'accueil de la langue principale, un seul. */
  const accueil = contenu.find((p) => p.url === '/') || contenu[0];
  if (accueil) {
    const n = compter(accueil.h, MOMENT);
    if (n === 0) R.regarder('moment de l’accueil absent', 'aucun élément data-moment sur l’accueil : le moment est la première chose construite (SKILL.md, « Le moment de l’accueil ») ; un site sobre demandé par l’utilisateur le pose sur son outil utile', { page: accueil.url });
    else if (n > 1) R.regarder('plusieurs moments sur l’accueil', `${n} éléments data-moment : un seul endroit, il ne se décline pas`, { page: accueil.url });
    else R.ok('moment de l’accueil');
  }
  return { tableau: [] };
}
