#!/usr/bin/env node
/* Aperçu de l'accueil : ce que l'utilisateur verra vraiment en ligne, en mouvement.
   Une capture ne montre ni l'intro, ni le voile, ni une scène qui se construit au défilement : un aperçu en captures
   était validé, puis jugé « trop sage » une fois en ligne (Agence AE, lydiacourtois : une v2 entière chacun).
   Ce script filme la page comme un visiteur qui arrive et la parcourt, sur ordinateur et sur téléphone, et fait une
   planche de captures, avec en tête la vitrine du projet (ou le palmarès des ouvertures de la bibliothèque).

   node _audit/apercu.mjs [--page /] [--vitrine _suivi/vitrine.jpg] [--duree 24]
     --page      page filmée (l'accueil par défaut)
     --vitrine   vitrine du projet (node _biblio/outils/vitrine.mjs), mise en tête de la planche : à dépasser, pas à imiter.
                 Elle remplace le palmarès des ouvertures, qui montrait les six mêmes débuts de site à chaque projet.
     --palmares  ancienne option, encore lue : une planche quelconque mise en tête (la barre à dépasser)
     --duree     durée visée du défilement, en secondes (20 par défaut ; l'intro et les pauses s'ajoutent : 30 à 40 s en tout)
     --racine    racine du site (par défaut le dossier parent de _audit)
     --sortie    dossier de sortie (par défaut _audit/apercu)
   Résultat : accueil-ordinateur.mp4 (1440×900), accueil-telephone.mp4 (390×844, tactile), planche.jpg,
   images-ordinateur.jpg et images-telephone.jpg (32 images réparties sur tout le film, une toutes les 1,5 s au plus, pour le regard du directeur artistique),
   vides.json (écrans presque vides et hauteur de l'accueil en écrans), premier-ecran.json (part du premier écran qui
   bouge seule en 2 s après l'intro, A REGARDER sous 8 % ; et part qui réagit à la souris, pour information).
   Écrans vides (11 novembre 2026) : sur les Jardins de l'Hacienda, une nappe vide puis un grand aplat brun (v5), une petite
   arche sur un aplat beige (v2), 14 écrans d'accueil pour 8 à 10 prévus. Personne ne l'avait mesuré. Une seconde passe, sans
   film, défile par demi-écran et mesure la part de chaque écran sans rien à voir (aplats, cadres vides) : au-delà de 70 %,
   l'écran est « presque vide », montré sur la planche avec sa position dans la page.
   Les films commencent à l'arrivée sur le site : l'intro y est jouée comme pour un vrai visiteur. Ils finissent par un
   passage de page par le menu (le voile, puis l'arrivée sur la page suivante), capturé sur la planche.
   Le moment et la main (v11.2.4, 7 décembre 2026) : le film ne faisait que défiler. Un moment qui répond à la main n'y montrait
   que son état de repos, et une scène au défilement y paraissait toujours plus vivante : une raison de plus pour que tous les
   moments soient des scènes collantes. Arrivé sur le moment ([data-moment]), le film s'arrête, balaie le moment au pointeur
   (au doigt sur téléphone), touche jusqu'à trois de ses boutons, puis reste immobile 4 secondes (leçon chateau-de-gandillac :
   un moment qui se pose à l'arrêt ne se voyait jamais), avec une capture après le geste et une après l'arrêt. moment.json dit
   aussi ce qui change tout seul, au geste et à l'arrêt. Les gestes d'un projet peuvent être donnés dans _audit/config.json :
   "momentGestes": ["#lotus button:nth-of-type(2)", "#lotus button:nth-of-type(5)"] (sélecteurs touchés dans l'ordre). */
import { createRequire } from 'node:module';
import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, renameSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { demarrerServeur } from './serveur.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
/* sharp pour mesurer les écrans vides : celui de la machine, sinon celui que _biblio/preparer.mjs a relié ; sans lui, pas de mesure. */
let sharp = null;
for (const m of ['sharp', join(dirname(fileURLToPath(import.meta.url)), '..', '_biblio', 'node_modules', 'sharp')]) { try { sharp = require(m); break; } catch {} }
const ici = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const page0 = opt('page', '/');
const vitrine = opt('vitrine', '');
const palmares = vitrine || opt('palmares', '');
const titreTete = vitrine ? 'Vitrine de ce projet (le niveau à dépasser, jamais l’idée ni la mise en page à reprendre)' : 'Palmarès des ouvertures de la bibliothèque : la barre à dépasser';
const duree = Math.max(8, parseFloat(opt('duree', '20')) || 20);
const SEUIL_VIDE = 0.7;
const PREMIER_MIN_PLANCHE = 8;
const racine = resolve(opt('racine', join(ici, '..')));
const sortie = resolve(opt('sortie', join(ici, 'apercu')));
rmSync(sortie, { recursive: true, force: true });
mkdirSync(join(sortie, 'brut'), { recursive: true });
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

const serveur = await demarrerServeur(racine);
const nav = await chromium.launch();
const captures = [];

async function pret(page) {
  try { await page.waitForFunction(() => document.documentElement.classList.contains('pret') || (window.__socle && window.__socle.pret), null, { timeout: 12000 }); }
  catch { await attendre(3000); }
}

/* Géométrie du moment dans la page : son haut, sa hauteur (celle du .pin-spacer pour une scène épinglée par GSAP). */
const geometrieMoment = (page) => page.evaluate(() => {
  const els = [...document.querySelectorAll('[data-moment]')];
  if (!els.length) return { nombre: 0 };
  const boite = els[0].closest('.pin-spacer') || els[0];
  const r = boite.getBoundingClientRect();
  return { nombre: els.length, haut: r.top + scrollY, hauteur: r.height };
});
let gestesConfig = [];
try { const c = JSON.parse(readFileSync(join(ici, 'config.json'), 'utf8')); if (Array.isArray(c.momentGestes)) gestesConfig = c.momentGestes.map(String); } catch {}
/* Touche le moment comme un visiteur : un balayage en travers, puis jusqu'à trois de ses boutons. Jamais un lien qui quitte la
   page, jamais un envoi de formulaire. Renvoie ce qui a été fait. */
async function toucherMoment(page, { w, h, tactile }) {
  const fait = { balayage: false, boutons: 0, cibles: [] };
  const zone = await page.evaluate(() => {
    const el = document.querySelector('[data-moment]'); if (!el) return null;
    const r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const g = Math.max(r.left, 0), d = Math.min(r.right, W), ht = Math.max(r.top, 0), b = Math.min(r.bottom, H);
    return d - g > 40 && b - ht > 40 ? { g, d, h: ht, b } : null;
  });
  if (!zone) return fait;
  const points = [];
  for (let i = 0; i <= 16; i++) { const t = i / 16; points.push([zone.g + (zone.d - zone.g) * (0.2 + 0.6 * t), zone.h + (zone.b - zone.h) * (0.5 + 0.16 * Math.sin(t * Math.PI * 2))]); }
  try {
    if (tactile) {
      const cdp = await page.context().newCDPSession(page);
      const pt = ([x, y]) => [{ x: Math.round(x), y: Math.round(y) }];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(points[0]) });
      for (const p of points.slice(1)) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(p) }); await attendre(40); }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach().catch(() => {});
    } else for (const [x, y] of points) { await page.mouse.move(Math.round(x), Math.round(y)); await attendre(45); }
    fait.balayage = true;
  } catch { /* le balayage n'est pas possible ici : on touche quand même les boutons */ }
  await attendre(500);
  /* Boutons du moment visibles à l'écran : ceux du projet (config), sinon les trois premiers, répartis. */
  const cibles = await page.evaluate((donnes) => {
    const el = document.querySelector('[data-moment]'), W = innerWidth, H = innerHeight;
    const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && r.left >= 0 && r.right <= W && r.top >= 0 && r.bottom <= H && getComputedStyle(e).visibility !== 'hidden' && !e.disabled; };
    let l;
    if (donnes.length) l = donnes.map((s) => { try { return document.querySelector(s); } catch { return null; } }).filter((e) => e && visible(e));
    else {
      l = [...el.querySelectorAll('button:not([type="submit"]), [role="button"], [role="tab"], input[type="range"], input[type="radio"], input[type="checkbox"], summary, a[href^="#"]')].filter(visible);
      if (l.length > 3) l = [l[0], l[Math.floor(l.length / 2)], l[l.length - 1]];
    }
    return l.map((e) => { const r = e.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), nom: (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 30) }; });
  }, gestesConfig);
  for (const c of cibles) {
    try { if (tactile) await page.touchscreen.tap(c.x, c.y); else { await page.mouse.move(c.x, c.y); await attendre(120); await page.mouse.click(c.x, c.y); } fait.boutons++; fait.cibles.push(c.nom); } catch {}
    await attendre(900);
  }
  return fait;
}

async function filmer({ nom, w, h, tactile }) {
  const dossier = join(sortie, 'brut', nom);
  mkdirSync(dossier, { recursive: true });
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: tactile, hasTouch: tactile, locale: 'fr-FR', recordVideo: { dir: dossier, size: { width: w, height: h } } });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(String(e).split('\n')[0]));
  const t0 = Date.now();
  await page.goto(serveur.adresse + page0, { waitUntil: 'load' });
  await pret(page);
  const intro = (Date.now() - t0) / 1000;
  await attendre(1400);
  const prendre = async (etiquette) => { const f = join(sortie, `${nom}-${captures.length}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); captures.push({ f, etiquette: `${nom === 'ordinateur' ? 'Ordinateur 1440×900' : 'Téléphone 390×844'} · ${etiquette}`, nom }); };
  await prendre('arrivée');
  /* Défilement régulier jusqu'en bas, comme un visiteur qui lit vite : molette sur ordinateur, glissé sur téléphone.
     Les sections épinglées consomment du défilement : elles se jouent pendant le film. */
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const pas = tactile ? 48 : 90;
  const n = Math.max(1, Math.ceil(total / pas));
  const delai = Math.min(160, Math.max(25, (duree * 1000) / n));
  const reperes = tactile ? [0.3, 0.6] : [0.25, 0.5, 0.75];
  /* Le moment : au milieu de sa scène (ou centré, s'il tient dans l'écran), le film s'arrête, le touche, puis ne bouge plus 4 s. */
  const geo = await geometrieMoment(page).catch(() => ({ nombre: 0 }));
  const yMoment = geo.nombre ? Math.max(0, Math.round(geo.hauteur > h ? geo.haut + (geo.hauteur - h) * 0.5 : geo.haut - (h - geo.hauteur) / 2)) : null;
  let gestes = null;
  let k = 0;
  for (let i = 0; i < n; i++) {
    if (tactile) await page.evaluate((p) => scrollBy(0, p), pas); else await page.mouse.wheel(0, pas);
    await attendre(delai);
    if (yMoment != null && !gestes && (await page.evaluate(() => scrollY)) >= Math.min(yMoment, total - 2)) {
      await attendre(900);
      gestes = await toucherMoment(page, { w, h, tactile });
      await attendre(400); await prendre(`le moment, après le geste (${gestes.boutons} bouton(s) touché(s)${gestes.balayage ? ', un balayage' : ''})`);
      await attendre(4000); await prendre('le moment, après 4 s sans bouger');
      if (!tactile) await page.mouse.move(w / 2, h / 2);
    }
    if (k < reperes.length && i / n >= reperes[k]) { await attendre(500); await prendre(`${Math.round(reperes[k] * 100)} % de la page`); k++; }
  }
  await attendre(1500);
  /* Fin du film : un passage de page par le menu, pour montrer le voile et l'arrivée sur la page suivante (audit externe du
     10 novembre 2026 : le film s'arrêtait avant toute navigation, le voile n'y figurait jamais). */
  let passage = null;
  try {
    await page.evaluate(() => scrollTo(0, 0)); await attendre(1000);
    if (tactile) { const b = page.locator('[data-menu-bouton]').first(); if ((await b.count()) && (await b.isVisible())) { await b.click({ timeout: 3000 }); await attendre(800); } }
    const lien = await page.evaluateHandle(() => [...document.querySelectorAll('header a[href], nav a[href], [data-menu] a[href]')].find((a) => {
      const r = a.getBoundingClientRect(), u = new URL(a.href, location.href);
      return r.width > 2 && r.height > 2 && r.top >= 0 && r.bottom <= innerHeight && u.origin === location.origin && u.pathname !== location.pathname && !a.target;
    }) || null);
    if (await lien.evaluate((x) => !!x)) {
      const cible = await lien.evaluate((x) => new URL(x.href).pathname);
      await lien.asElement().click({ timeout: 3000 });
      await attendre(700); await prendre(`voile vers ${cible}`);
      await attendre(2200); await prendre(`arrivée sur ${cible}`);
      passage = cible;
    }
  } catch { /* pas de lien de menu visible : le film s'arrête sur l'accueil */ }
  const video = page.video();
  await ctx.close();
  const brut = await video.path();
  const mp4 = join(sortie, `accueil-${nom}.mp4`);
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-vf', `scale=${Math.min(w, 1280)}:-2`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  } catch { renameSync(brut, mp4.replace(/\.mp4$/, '.webm')); }
  return { nom, intro: Math.round(intro * 10) / 10, defilement: Math.round((n * delai) / 100) / 10, passage, erreurs, gestes, fichier: existsSync(mp4) ? mp4 : mp4.replace(/\.mp4$/, '.webm') };
}

/* Écrans presque vides : on défile par demi-écran, chaque écran est réduit en niveaux de gris et découpé en cases ; une case
   sans contraste (écart type < 4 sur 255) est vide. L'en-tête et la barre du bas du téléphone ne comptent pas. */
async function mesurerVides({ nom, w, h, tactile }) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: tactile, hasTouch: tactile, locale: 'fr-FR' });
  const page = await ctx.newPage();
  const res = { nom, ecrans: 0, echantillons: 0, vides: [] };
  try {
    await page.goto(serveur.adresse + page0, { waitUntil: 'load' });
    await pret(page); await attendre(1400);
    const { total, haut, bas } = await page.evaluate(() => {
      const fixes = [...document.querySelectorAll('body *')].filter((e) => { const cs = getComputedStyle(e); return (cs.position === 'fixed' || cs.position === 'sticky') && e.offsetWidth > innerWidth * 0.6 && e.offsetHeight < innerHeight * 0.2; });
      let haut = 0, bas = 0;
      for (const e of fixes) { const r = e.getBoundingClientRect(); if (r.top <= 2) haut = Math.max(haut, r.bottom); else if (r.bottom >= innerHeight - 2) bas = Math.max(bas, innerHeight - r.top); }
      return { total: document.documentElement.scrollHeight - innerHeight, haut, bas };
    });
    res.ecrans = Math.round(((total + h) / h) * 10) / 10;
    const L = 160, H = Math.round((L * h) / w), C = 10;
    const y0 = Math.round((haut / h) * H), y1 = H - Math.round((bas / h) * H);
    let y = 0, i = 0;
    while (y <= total + 1 && i < 80) {
      /* Le pied de page (petits textes espacés sur un fond uni) n'est pas un écran vide : sur Hanamizuki, seul faux signal. */
      const pied = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('footer, [data-pied]')].map((f) => { const r = f.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / innerHeight; })));
      const buf = pied > 0.4 ? null : await page.screenshot({ type: 'jpeg', quality: 60 });
      if (buf) {
        const { data } = await sharp(buf).resize(L, H, { fit: 'fill' }).greyscale().raw().toBuffer({ resolveWithObject: true });
        let cases = 0, vides = 0;
        for (let cy = y0; cy + C <= y1; cy += C) for (let cx = 0; cx + C <= L; cx += C) {
          let s = 0, s2 = 0;
          for (let yy = cy; yy < cy + C; yy++) for (let xx = cx; xx < cx + C; xx++) { const v = data[yy * L + xx]; s += v; s2 += v * v; }
          const n = C * C, ec = Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2));
          cases++; if (ec < 4) vides++;
        }
        const part = cases ? vides / cases : 0;
        res.echantillons++;
        if (part >= SEUIL_VIDE) {
          const f = join(sortie, `vide-${nom}-${i}.jpg`);
          await sharp(buf).resize(tactile ? 260 : 480).jpeg({ quality: 70 }).toFile(f);
          res.vides.push({ position: Math.round((y / Math.max(1, total)) * 100), part: Math.round(part * 100), f });
        }
      }
      const pas = Math.round(h * 0.5);
      if (tactile) await page.evaluate((p) => scrollBy(0, p), pas);
      else for (let k = 0; k < 5; k++) { await page.mouse.wheel(0, pas / 5); await attendre(40); }
      await attendre(450);
      y = await page.evaluate(() => scrollY);
      if (y >= total - 1 && i > 0 && res.dernier === y) break;
      res.dernier = y; i++;
    }
  } finally { delete res.dernier; await ctx.close(); }
  return res;
}

/* Vie du premier écran (12 novembre 2026, Artisan Sandero) : l'effet signature, une tuile de 200 px dans un coin, passait
   inaperçu ; le premier écran restait une photo immobile sous un titre. On mesure, après l'intro, la part de l'écran qui
   bouge toute seule en deux secondes, puis (sur ordinateur) celle qui réagit quand la souris traverse l'écran. */
async function mesurerPremierEcran({ nom, w, h, tactile }) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: tactile, hasTouch: tactile, locale: 'fr-FR' });
  const page = await ctx.newPage();
  const L = 160, H = Math.round((L * h) / w), C = 8;
  const gris = async () => (await sharp(await page.screenshot({ type: 'jpeg', quality: 70 })).resize(L, H, { fit: 'fill' }).greyscale().raw().toBuffer());
  const cases = (a, b, acc) => {
    for (let cy = 0; cy + C <= H; cy += C) for (let cx = 0; cx + C <= L; cx += C) {
      let d = 0;
      for (let y = cy; y < cy + C; y++) for (let x = cx; x < cx + C; x++) d += Math.abs(a[y * L + x] - b[y * L + x]);
      if (d / (C * C) > 6) acc.add(cy * L + cx);
    }
    return acc;
  };
  const total = Math.floor(H / C) * Math.floor(L / C);
  try {
    await page.goto(serveur.adresse + page0, { waitUntil: 'load' });
    await pret(page);
    /* L'intro doit être finie : html.pret arrive avant elle, et ses derniers instants comptaient comme du mouvement. */
    try { await page.waitForFunction(() => { const c = document.documentElement.classList; return c.contains('intro-finie') || c.contains('voile-leve') || (window.__socle && /jouee|retour|secours/.test(window.__socle.intro || '')); }, null, { timeout: 9000 }); } catch {}
    await attendre(1200);
    /* La souris garée au bord avant la mesure : un relief qui suit la souris met environ une seconde à se poser. */
    if (!tactile) { await page.mouse.move(2, Math.round(h / 2)); await attendre(1300); }
    let prec = await gris();
    const seul = new Set();
    for (let i = 0; i < 3; i++) { await attendre(700); const g = await gris(); cases(prec, g, seul); prec = g; }
    const souris = new Set();
    if (!tactile) {
      for (let i = 0; i <= 14; i++) { await page.mouse.move(Math.round(w * (0.15 + 0.05 * i)), Math.round(h * (0.35 + 0.02 * i))); await attendre(45); }
      await attendre(250);
      cases(prec, await gris(), souris);
      for (const c of seul) souris.delete(c);
    }
    return { nom, seul: Math.round((seul.size / total) * 100), souris: Math.round((souris.size / total) * 100) };
  } catch { return { nom, seul: null, souris: null }; }
  finally { await ctx.close(); }
}

/* Le moment de l'accueil (v11.2) : l'élément [data-moment]. On mesure sur ordinateur et sur téléphone la part de l'écran qu'il
   occupe quand on est dessus, la longueur de sa scène en écrans, s'il reste en place pendant qu'on défile (scène épinglée
   ou collante) et la part de l'écran qui change entre le début et la fin de la scène. Rien n'est bloquant : ces chiffres
   aident à répondre aux trois questions du moment avant d'envoyer l'aperçu. */
async function mesurerMoment({ nom, w, h, tactile }) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: tactile, hasTouch: tactile, locale: 'fr-FR' });
  const page = await ctx.newPage();
  const res = { nom, nombre: 0, part: null, longueur: null, epingle: null, change: null, seul: null, main: null, arret: null, gestes: null };
  const L = 160, H = Math.round((L * h) / w), C = 8;
  const gris = async () => (await sharp(await page.screenshot({ type: 'jpeg', quality: 70 })).resize(L, H, { fit: 'fill' }).greyscale().raw().toBuffer());
  try {
    await page.goto(serveur.adresse + page0, { waitUntil: 'load' });
    await pret(page); await attendre(1400);
    const geo = await geometrieMoment(page);
    res.nombre = geo.nombre;
    if (!geo.nombre) return res;
    res.longueur = Math.round((geo.hauteur / h) * 10) / 10;
    const course = Math.max(0, geo.hauteur - h);
    const aller = async (t) => {
      const y = Math.max(0, Math.round(course ? geo.haut + course * t : geo.haut - (h - geo.hauteur) / 2));
      const d = y - (await page.evaluate(() => scrollY)), k = Math.max(1, Math.round(Math.abs(d) / 160));
      if (tactile) await page.evaluate((yy) => scrollTo(0, yy), y);
      else { await page.mouse.move(w / 2, h / 2); for (let i = 0; i < k; i++) { await page.mouse.wheel(0, d / k); await attendre(20); } }
      await attendre(900);
      return page.evaluate(() => {
        const el = document.querySelector('[data-moment]'), W = innerWidth, Hh = innerHeight;
        const vis = (r) => Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, Hh) - Math.max(r.top, 0)) / (W * Hh);
        const grands = [el, ...el.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width * r.height >= 0.35 * W * Hh; });
        return { part: vis(el.getBoundingClientRect()), hauts: grands.map((e, i) => [i, Math.round(e.getBoundingClientRect().top)]) };
      });
    };
    const ecart = (g1, g2) => { let cases = 0, changees = 0;
      for (let cy = 0; cy + C <= H; cy += C) for (let cx = 0; cx + C <= L; cx += C) { let d = 0; for (let y = cy; y < cy + C; y++) for (let x = cx; x < cx + C; x++) d += Math.abs(g1[y * L + x] - g2[y * L + x]); cases++; if (d / (C * C) > 6) changees++; }
      return Math.round((100 * changees) / cases); };
    const a = await aller(0.12); const ga = await gris();
    const m = await aller(0.5);
    /* Ce qui fait avancer le moment (v11.2.4), mesuré au milieu de la scène : ce qui change tout seul en 2 s sans rien toucher,
       ce qui change au geste (balayage, boutons), puis ce qui change encore après 4 s sans bouger. */
    if (!tactile) await page.mouse.move(2, 2);
    await attendre(600);
    const g0 = await gris(); await attendre(2000); const g1 = await gris();
    res.seul = ecart(g0, g1);
    res.gestes = await toucherMoment(page, { w, h, tactile });
    await attendre(500);
    const g2 = await gris();
    res.main = ecart(g1, g2);
    await attendre(4000);
    res.arret = ecart(g2, await gris());
    const b = await aller(0.88); const gb = await gris();
    res.part = Math.round(100 * Math.max(a.part, m.part, b.part));
    if (course > 0.5 * h) {
      const hautsB = new Map(b.hauts);
      res.epingle = a.hauts.some(([i, y]) => hautsB.has(i) && Math.abs(hautsB.get(i) - y) <= 3);
      res.change = ecart(ga, gb);
    }
  } catch (err) { res.erreur = String((err && err.message) || err).split('\n')[0]; }
  finally { await ctx.close(); }
  return res;
}

const films = [];
const vides = [];
const premier = [];
const moments = [];
/* Plafond de l'accueil en écrans (v11.2) : 10 sur ordinateur, 14 quand le moment est une scène épinglée sur plusieurs étapes
   (au moins deux écrans de scène) ; 14 sur téléphone, 16 avec une telle scène. */
const plafond = (nomEcran) => {
  const m = moments.find((x) => x.nom === nomEcran);
  const scene = !!(m && m.epingle && m.longueur >= 2);
  return nomEcran === 'ordinateur' ? (scene ? 14 : 10) : (scene ? 16 : 14);
};
try {
  films.push(await filmer({ nom: 'ordinateur', w: 1440, h: 900, tactile: false }));
  films.push(await filmer({ nom: 'telephone', w: 390, h: 844, tactile: true }));
  if (sharp) {
    premier.push(await mesurerPremierEcran({ nom: 'ordinateur', w: 1440, h: 900, tactile: false }));
    premier.push(await mesurerPremierEcran({ nom: 'telephone', w: 390, h: 844, tactile: true }));
    vides.push(await mesurerVides({ nom: 'ordinateur', w: 1440, h: 900, tactile: false }));
    vides.push(await mesurerVides({ nom: 'telephone', w: 390, h: 844, tactile: true }));
    moments.push(await mesurerMoment({ nom: 'ordinateur', w: 1440, h: 900, tactile: false }));
    moments.push(await mesurerMoment({ nom: 'telephone', w: 390, h: 844, tactile: true }));
    /* Petit téléphone (v11.2.4, leçons clarisse-de-suremain et chateaudelaforest) : un moment mesuré à 390×844 seulement s'est
       retrouvé écrasé à 25 px de haut à 320×568, un autre n'occupait qu'un quart de l'écran. */
    moments.push(await mesurerMoment({ nom: 'petit-telephone', w: 320, h: 568, tactile: true }));
  } else console.log('  sharp introuvable : écrans vides non mesurés (lancer node _biblio/preparer.mjs)');

  /* Planche : palmarès en tête (si fourni), puis les captures ordinateur et téléphone. */
  const img = (f) => `data:image/jpeg;base64,${readFileSync(f).toString('base64')}`;
  const ord = captures.filter((c) => c.nom === 'ordinateur'), tel = captures.filter((c) => c.nom === 'telephone');
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:28px;background:#1b1b1b;color:#eee;font:15px/1.4 system-ui,sans-serif;width:1744px}
    h2{font-size:17px;font-weight:600;margin:0 0 10px;color:#fff} section{margin-bottom:26px}
    .r{display:flex;gap:14px;align-items:flex-start} figure{margin:0} figcaption{color:#aaa;font-size:13px;margin-top:6px}
    .o img{width:${Math.floor((1744 - 14 * (ord.length - 1)) / ord.length)}px;display:block;border-radius:6px}
    .t img{height:520px;display:block;border-radius:6px} .p img{width:1744px;display:block;border-radius:6px}</style>
    ${palmares && existsSync(palmares) ? `<section class="p"><h2>${titreTete}</h2><img src="${img(palmares)}"></section>` : ''}
    <section class="o"><h2>Accueil sur ordinateur</h2><div class="r">${ord.map((c) => `<figure><img src="${img(c.f)}"><figcaption>${c.etiquette}</figcaption></figure>`).join('')}</div></section>
    <section class="t"><h2>Accueil sur téléphone</h2><div class="r">${tel.map((c) => `<figure><img src="${img(c.f)}"><figcaption>${c.etiquette}</figcaption></figure>`).join('')}</div></section>
    ${premier.filter((p) => p.seul != null).length ? `<section class="v"><h2>Premier écran après l’intro : ${premier.filter((p) => p.seul != null).map((p) => `${p.nom === 'ordinateur' ? 'ordinateur' : 'téléphone'} ${p.seul} % bouge seul${p.nom === 'ordinateur' ? `, ${p.souris} % réagit à la souris` : ''}`).join(' · ')}${premier.some((p) => p.seul != null && p.seul < PREMIER_MIN_PLANCHE) ? ' (rien ne bouge seul)' : ''}</h2></section>` : ''}
    ${vides.map((v) => `<section class="v"><h2>${v.nom === 'ordinateur' ? 'Ordinateur' : 'Téléphone'} : accueil de ${String(v.ecrans).replace('.', ',')} écrans${v.ecrans > plafond(v.nom) ? ' (trop long)' : ''} · ${v.vides.length ? `${v.vides.length} écran(s) presque vide(s) sur ${v.echantillons}` : `aucun écran presque vide sur ${v.echantillons}`}</h2>${v.vides.length ? `<div class="r" style="flex-wrap:wrap">${v.vides.slice(0, 8).map((x) => `<figure><img style="width:${v.nom === 'ordinateur' ? 330 : 150}px;display:block;border-radius:6px;outline:3px solid #e0533d" src="${img(x.f)}"><figcaption>à ${x.position} % de la page · ${x.part} % vide</figcaption></figure>`).join('')}</div>` : ''}</section>`).join('')}`;
  const ctx = await nav.newContext({ viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  await pg.setContent(html, { waitUntil: 'load' });
  await pg.screenshot({ path: join(sortie, 'planche.jpg'), type: 'jpeg', quality: 80, fullPage: true });
  await ctx.close();
} finally {
  await nav.close();
  serveur.fermer && serveur.fermer();
}
rmSync(join(sortie, 'brut'), { recursive: true, force: true });
for (const f of readdirSync(sortie)) if (/^(ordinateur|telephone)-\d+\.jpg$/.test(f) || /^vide-/.test(f)) rmSync(join(sortie, f));
/* Une image du film toutes les 1,5 s, en mosaïque : ce que le regard du directeur artistique lit sans ouvrir la vidéo. */
for (const f of films) {
  if (!/\.mp4$/.test(f.fichier)) continue;
  /* Tout le film tient dans les 32 cases : une image toutes les 1,5 s, ou plus espacées si le film est long (Hanamizuki :
     un film de plus de 48 s perdait sa fin). */
  let fps = 2 / 3;
  try { const d = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f.fichier]).toString()); if (d > 0) fps = Math.min(2 / 3, 31 / d); } catch {}
  try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', f.fichier, '-vf', `fps=${fps.toFixed(4)},scale=${f.nom === 'ordinateur' ? 480 : 200}:-2,tile=${f.nom === 'ordinateur' ? '4x8' : '8x4'}:padding=6:color=0x1b1b1b`, '-frames:v', '1', '-q:v', '4', join(sortie, `images-${f.nom}.jpg`)]); } catch {}
}
writeFileSync(join(sortie, 'premier-ecran.json'), JSON.stringify(premier, null, 1));
writeFileSync(join(sortie, 'moment.json'), JSON.stringify(moments, null, 1));
writeFileSync(join(sortie, 'vides.json'), JSON.stringify(vides.map(({ nom, ecrans, echantillons, vides: v }) => ({ nom, ecrans, echantillons, vides: v.map(({ position, part }) => ({ position, part })) })), null, 1));
console.log(`Aperçu de ${page0} · dossier ${sortie}`);
for (const f of films) console.log(`  ${f.nom} : intro ${f.intro} s, défilement ${f.defilement} s, ${f.passage ? `voile vers ${f.passage}` : 'aucun passage de page (pas de lien de menu visible)'} · ${f.fichier.split('/').pop()} (${Math.round(statSync(f.fichier).size / 1024)} Ko)${f.erreurs.length ? ` · erreurs : ${f.erreurs.join(' | ')}` : ''}`);
const nomTete = vitrine ? 'vitrine' : 'palmarès', laTete = vitrine ? 'la vitrine' : 'le palmarès';
console.log(`  planche.jpg${palmares ? (existsSync(palmares) ? ` (avec ${laTete} en tête)` : ` (${nomTete} introuvable : ${palmares})`) : ''}`);
/* Réglé le 12 novembre 2026 sur Artisan Sandero (0 % sur ordinateur), Hanamizuki (5 %) et deux Hacienda (0 et 11 %) : la part
   qui réagit à la souris compte un relief de toute la photo (65 % chez Sandero), elle est donnée pour information seulement. */
const PREMIER_MIN = 8;
const annonceMoment = () => { try { const j = JSON.parse(readFileSync(join(ici, 'journal.json'), 'utf8')); const v = (j.versions || [])[(j.versions || []).length - 1]; return String((v && v.moment && v.moment.avance) || '').toLowerCase(); } catch { return ''; } };
for (const p of premier) {
  if (p.seul == null) continue;
  console.log(`  ${p.nom} : premier écran, ${p.seul} % bouge seul en 2 s${p.nom === 'ordinateur' ? `, ${p.souris} % réagit à la souris` : ''}${p.seul < PREMIER_MIN ? ' : A REGARDER, rien ne bouge seul après l’intro (une petite boucle discrète tirée du métier est attendue)' : ''}`);
}
for (const m of moments) {
  const ecran = m.nom === 'ordinateur' ? 'ordinateur' : m.nom === 'petit-telephone' ? 'petit téléphone (320×568)' : 'téléphone';
  if (m.erreur) { console.log(`  ${ecran} : moment non mesuré (${m.erreur})`); continue; }
  if (!m.nombre) { console.log(`  ${ecran} : A REGARDER, aucun élément data-moment sur cette page (le moment de l’accueil se construit en premier)`); continue; }
  const seuil = m.nom === 'telephone' ? 80 : 60;
  /* Ce que le journal annonce (moment.avance : défilement, main, tout seul) est comparé à ce qui est mesuré. */
  const annonce = annonceMoment();
  const dit = [m.seul != null ? `${m.seul} % de l’écran change tout seul en 2 s` : '', m.main != null ? `${m.main} % au geste (${m.gestes ? `${m.gestes.boutons} bouton(s) touché(s)${m.gestes.balayage ? ', un balayage' : ''}` : 'aucun geste'})` : '', m.arret != null ? `${m.arret} % après 4 s sans bouger` : ''].filter(Boolean).join(', ');
  if (dit) console.log(`  ${ecran} : au milieu du moment, ${dit}${m.seul != null && m.seul >= 10 ? ' (il bouge déjà seul : le chiffre « au geste » ne dit pas ce que la main ajoute, regarder le film)' : ''}${/main/.test(annonce) && !/d[ée]filement/.test(annonce) && m.main != null && m.main < 3 ? ' · A REGARDER : annoncé « à la main », presque rien ne change au geste' : ''}${/seul/.test(annonce) && m.seul != null && m.seul < 3 ? ' · A REGARDER : annoncé « joue tout seul », presque rien ne bouge seul' : ''}`);
  console.log(`  ${ecran} : le moment occupe ${m.part} % de l’écran, scène de ${String(m.longueur).replace('.', ',')} écran(s)${m.epingle == null ? '' : m.epingle ? `, en place pendant le défilement, ${m.change} % de l’écran change du début à la fin` : ', défile avec la page'}${m.nombre > 1 ? ` · A REGARDER : ${m.nombre} éléments data-moment, un seul attendu` : ''}${m.part < seuil ? ` · A REGARDER : moins de ${seuil} % de l’écran (un objet dans une colonne n’est pas un moment)` : ''}${m.epingle && m.change != null && m.change < 10 ? ' · A REGARDER : presque rien ne change pendant la scène' : ''}`);
}
for (const v of vides) {
  const long = v.ecrans > plafond(v.nom);
  console.log(`  ${v.nom} : accueil de ${v.ecrans} écrans de défilement, scènes épinglées comprises${long ? ` : A REGARDER, long (${plafond(v.nom)} au plus ici ; chaque écran doit valoir son défilement)` : ''} · ${v.vides.length ? `A REGARDER : ${v.vides.length} écran(s) presque vide(s) sur ${v.echantillons}, à ${v.vides.map((x) => x.position + ' %').join(', ')} de la page` : `aucun écran presque vide sur ${v.echantillons}`}`);
}
console.log(`  images-ordinateur.jpg, images-telephone.jpg (le film en mosaïque), vides.json, moment.json`);
for (const f of films) if (f.gestes) console.log(`  ${f.nom} : sur le moment, le film s’arrête, ${f.gestes.balayage ? 'balaie au ' + (f.nom === 'telephone' ? 'doigt' : 'pointeur') : 'ne peut pas balayer'}, touche ${f.gestes.boutons} bouton(s)${f.gestes.cibles.length ? ` (${f.gestes.cibles.join(' · ')})` : ''}, puis attend 4 s`);
console.log('  Les trois questions du moment, à vérifier sur le film du TÉLÉPHONE : occupe-t-il l’écran ? avance-t-il comme la direction l’annonce (au défilement, à la main ou tout seul) ? la phrase « Le visiteur voit ou essaie… Il comprend… Il peut ensuite… » est-elle vraie ?');
console.log('  À regarder soi-même avant de l’envoyer, à côté de la planche des favorites (_suivi/favoris.jpg) : l’accueil est-il à leur niveau, sans leur ressembler ?');
process.exit(0);
