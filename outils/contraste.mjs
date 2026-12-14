/* Contraste entre deux couleurs (WCAG), à lancer dès la planche des directions, avant de construire.
   node outils/contraste.mjs "#E5332A" "#ffffff"            un couple : texte du bouton sur la couleur d'accent
   node outils/contraste.mjs "#E5332A" "#ffffff" "#1d1a17"  une couleur contre plusieurs
   Pourquoi (v11.2, leçons esnatation et newpears-regie) : un accent choisi à l'œil a donné 24 échecs de contraste au premier
   audit (texte blanc à 4,34:1 sur un rouge vif). Seuils : 4,5:1 pour le texte, 3:1 pour les grands titres et l'interface ;
   viser 4,8:1 pour les boutons, pour garder une marge. Code de sortie 1 si un couple est sous 4,5:1. */
const lin = (c) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const rvb = (h) => {
  let x = String(h).trim().replace(/^#/, '');
  if (x.length === 3) x = [...x].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(x)) { console.error(`couleur illisible : ${h} (attendu : #rrggbb)`); process.exit(2); }
  return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
};
const lum = (h) => { const [r, v, b] = rvb(h).map(lin); return 0.2126 * r + 0.7152 * v + 0.0722 * b; };
export const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

if (process.argv[1] && process.argv[1].endsWith('contraste.mjs') && process.argv[2] === '--css') {
  /* node outils/contraste.mjs --css assets/css/site.css : toutes les couleurs déclarées en variables (--nom: #rrggbb), deux
     à deux. À lancer dès que la palette est posée (v11.2.2 : le contraste était la première cause d'échec au premier audit,
     58 sur 219 dans six projets). Lecture : « texte » dès 4,5:1 ; « grand » de 3 à 4,5:1 (grands titres, icônes, jamais un
     texte courant, un lien ni un bouton) ; « non » en dessous. */
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(process.argv[3] || 'assets/css/site.css', 'utf8');
  const vars = new Map();
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-f]{3}(?:[0-9a-f]{3})?)\s*[;}]/gi)) if (!vars.has(m[1])) vars.set(m[1], m[2]);
  const noms = [...vars.keys()];
  if (noms.length < 2) { console.error('moins de deux couleurs en variables dans ce fichier'); process.exit(2); }
  console.log(`${noms.length} couleurs : ${noms.map((n) => `${n} ${vars.get(n)}`).join(' · ')}`);
  for (let i = 0; i < noms.length; i++) for (let j = i + 1; j < noms.length; j++) {
    const r = contraste(vars.get(noms[i]), vars.get(noms[j]));
    if (r < 1.15) continue;
    console.log(`${r >= 4.5 ? 'texte' : r >= 3 ? 'grand' : 'non  '}  ${r.toFixed(2).replace('.', ',').padStart(5)}:1  ${noms[i]} / ${noms[j]}`);
  }
  process.exit(0);
}
if (process.argv[1] && process.argv[1].endsWith('contraste.mjs')) {
  const [base, ...autres] = process.argv.slice(2);
  if (!base || !autres.length) { console.error('usage : node outils/contraste.mjs "#accent" "#texte" ["#autre" …]'); process.exit(2); }
  let sous = false;
  for (const c of autres) {
    const r = contraste(base, c);
    const avis = r >= 4.8 ? 'bon pour un bouton et du texte' : r >= 4.5 ? 'juste pour du texte (4,5:1), sans marge' : r >= 3 ? 'grands titres et interface seulement (3:1) : pas pour un bouton ni du texte' : 'insuffisant';
    if (r < 4.5) sous = true;
    console.log(`${base} / ${c} : ${r.toFixed(2).replace('.', ',')}:1 · ${avis}`);
  }
  process.exit(sous ? 1 : 0);
}
