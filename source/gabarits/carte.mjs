/* Carte du moment « Le trait d'outremer » : calculée à la génération, depuis les longitudes et latitudes de donnees/parcours.json.
   Deux géométries : « large » (ordinateur, tablette en paysage) et « etroit » (téléphone, tablette en portrait), choisies en CSS.
   La carte est décorative (aria-hidden) : les informations sont dans les fiches HTML à côté. */
import { html } from '../../outils/gabarit.mjs';

/* Contour simplifié de la France métropolitaine (longitude, latitude). */
const FRANCE = [
  [2.37, 51.04], [2.9, 50.72], [3.6, 50.48], [4.2, 50.3], [4.85, 50.15], [5.8, 49.55], [6.35, 49.47], [7.0, 49.12], [7.6, 49.05], [8.2, 48.97],
  [7.8, 48.4], [7.55, 47.62], [6.85, 47.42], [6.1, 46.9], [6.0, 46.4], [6.15, 46.2], [6.8, 45.95], [7.05, 45.4], [6.65, 45.1], [6.95, 44.65],
  [7.0, 44.2], [7.5, 43.8], [7.0, 43.55], [6.6, 43.15], [5.9, 43.08], [5.35, 43.21], [4.8, 43.35], [4.1, 43.48], [3.5, 43.28], [3.05, 42.92],
  [3.17, 42.43], [2.5, 42.35], [1.7, 42.5], [0.7, 42.78], [-0.3, 42.82], [-1.4, 43.25], [-1.8, 43.38], [-1.45, 44.5], [-1.25, 45.6], [-1.2, 46.2],
  [-2.1, 46.9], [-2.5, 47.3], [-3.5, 47.7], [-4.4, 47.95], [-4.75, 48.35], [-4.0, 48.7], [-3.0, 48.82], [-2.0, 48.62], [-1.6, 48.72], [-1.9, 49.7],
  [-1.25, 49.66], [-1.1, 49.36], [0.2, 49.45], [1.4, 50.1], [1.6, 50.82], [2.37, 51.04],
];

const GEOMETRIES = {
  large: { w: 1040, h: 780, s: 84, x0: 330, y0: 40, ny: [70, 470], trait: 8, police: 20,
    /* Caméra de chaque étape : le sud resserré, puis la France, puis l'Atlantique. */
    cameras: [[690, 560, 360, 270], [690, 560, 360, 270], [690, 560, 360, 270], [690, 535, 440, 330], [290, 10, 840, 630], [0, 0, 1040, 780]] },
  etroit: { w: 600, h: 760, s: 62, x0: 18, y0: 200, ny: [60, 64], trait: 7, police: 22,
    cameras: [[318, 618, 190, 158], [318, 618, 190, 158], [318, 618, 190, 158], [316, 584, 262, 218], [-35, 196, 670, 560], [-180, 10, 960, 800]] },
};

const r = (n) => Math.round(n * 10) / 10;

function projeter(g) {
  const k = Math.cos((46.5 * Math.PI) / 180);
  return ([lon, lat]) => [g.x0 + (lon + 5) * k * g.s, g.y0 + (51.2 - lat) * g.s];
}

/* Segment au pinceau : une courbe qui s'arque d'un côté puis de l'autre, comme un geste. */
function segment(a, b, i, g, atlantique) {
  if (atlantique) {
    const [ax, ay] = a, [bx, by] = b;
    const c1 = g === GEOMETRIES.large ? [ax - 160, ay - 60] : [ax - 30, ay - 150];
    const c2 = g === GEOMETRIES.large ? [bx + 180, by - 380] : [bx + 220, by + 4];
    return `M${r(ax)} ${r(ay)} C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(bx)} ${r(by)}`;
  }
  const [ax, ay] = a, [bx, by] = b;
  const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1;
  const sens = i % 2 ? 1 : -1, bombe = Math.min(120, l * 0.45) * sens;
  const cx = mx + (-dy / l) * bombe, cy = my + (dx / l) * bombe;
  return `M${r(ax)} ${r(ay)} Q${r(cx)} ${r(cy)} ${r(bx)} ${r(by)}`;
}

export function carte(etapes, nom) {
  const g = GEOMETRIES[nom];
  const p = projeter(g);
  const contour = 'M' + FRANCE.map((pt) => p(pt).map(r).join(' ')).join(' L') + ' Z';
  const points = etapes.map((e) => (e.id === 'new-york' ? g.ny : p([e.lon, e.lat])));
  const segments = points.slice(1).map((b, i) => segment(points[i], b, i, g, etapes[i + 1].id === 'new-york'));
  /* L'Atlantique : quelques ondes au trait fin, entre New York et la côte. */
  const ondes = nom === 'large'
    ? [[110, 600], [180, 650], [240, 570]].map(([x, y]) => `M${x} ${y} q 14 -10 28 0 t 28 0 t 28 0`)
    : [[40, 170], [110, 200], [60, 235]].map(([x, y]) => `M${x} ${y} q 12 -9 24 0 t 24 0 t 24 0`);
  return html`<svg class="carte carte--${nom}" viewBox="0 0 ${g.w} ${g.h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" data-visuel data-cameras="${JSON.stringify(g.cameras)}" data-largeur="${g.w}" style="--z:1">
  <path class="carte-pays" d="${contour}"/>
  ${ondes.map((d) => html`<path class="carte-onde" d="${d}"/>`)}
  <g class="carte-traits">
    ${segments.map((d, i) => html`<path class="carte-trait-soie" d="${d}" data-segment="${i}" pathLength="1" style="--ep:${g.trait * 0.35}px"/><path class="carte-trait" d="${d}" data-segment="${i}" pathLength="1" style="--ep:${g.trait}px"/>`)}
  </g>
  ${points.map(([x, y], i) => {
    const e = etapes[i];
    const P = { montpellier: [-14, -14, 'end'], elne: [-12, 26, 'end'], marseille: nom === 'large' ? [6, 32, 'start'] : [-4, 36, 'middle'], mougins: [0, -20, 'middle'], lille: [16, 6, 'start'], 'new-york': [16, 6, 'start'] }[e.id] || [16, 6, 'start'];
    const [dx, dy, anc] = P;
    return html`<g class="carte-ville" data-ville="${i}" transform="translate(${r(x)} ${r(y)})"><g class="carte-ville-in"><circle class="carte-onde-ville" r="${g.trait * 1.6}"/><circle class="carte-point" r="${g.trait * 0.8}"/><text x="${dx}" y="${dy}" text-anchor="${anc}" style="font-size:${g.police}px">${e.ville}</text></g></g>`;
  })}
</svg>`;
}

