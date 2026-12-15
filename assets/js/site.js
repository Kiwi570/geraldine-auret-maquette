/* Géraldine Auret · effets propres au projet. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=3';
import { initPages, fils, balancer } from './pages.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordi = () => window.matchMedia('(min-width: 761px)').matches;

/* Date du jour à Montpellier (AAAA-MM-JJ), jamais celle du fuseau du visiteur. */
export function aujourdhui() {
  const p = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  return p.slice(0, 10);
}

/* ---------- Ouverture de l'accueil ---------- */
const ouv = () => $('.ouverture');
function ouvertureFinale() {
  document.documentElement.classList.add('ouv-finie');
  if (!gsap) return;
  gsap.set('.ouv-ligne, .ouv-anim', { clearProps: 'clipPath,opacity,transform' });
  gsap.set('.nom-trait path', { strokeDashoffset: 0 });
}
function animerOuverture(tl, t0) {
  tl.fromTo('.ouv-ligne', { clipPath: 'inset(-0.3em 100% -0.3em -0.3em)' }, { clipPath: 'inset(-0.3em -0.3em -0.3em -0.3em)', duration: 0.8, stagger: 0.14, ease: 'power3.inOut' }, t0)
    .fromTo('.nom-trait path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, t0 + 0.25)
    .fromTo('.ouv-anim', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, t0 + 0.35)
    .fromTo('.accroche-toile', { rotate: 2.2, y: -10 }, { rotate: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' }, t0)
    .call(ouvertureFinale, null, t0 + 1.25);
  return tl;
}

/* Lumière de galerie qui respire sur le mur, jamais sur la toile. */
function haloSouffle() {
  const h = $('[data-effet="halo-souffle"]');
  if (!h) return;
  const mur = h.closest('.ouverture-mur');
  boucle(h, (dt, t) => {
    /* Un souffle de 4 s : la lumière s'ouvre et se referme, et glisse un peu sur le mur. */
    const s = 0.5 + 0.5 * Math.sin((t * Math.PI * 2) / 4);
    h.style.opacity = (0.1 + 0.9 * s).toFixed(3);
    h.style.transform = `translate3d(${(Math.sin(t / 2.5) * 12).toFixed(2)}%, ${(Math.cos(t / 3) * 4).toFixed(2)}%, 0) scale(${(0.8 + 0.35 * s).toFixed(3)})`;
    mur.style.setProperty('--s', s.toFixed(3));
  });
}

/* ---------- La citation au rythme d'un souffle ---------- */
function souffleMots() {
  const bloc = $('[data-effet="souffle-mots"]');
  if (!bloc || !ST()) return;
  const mots = $$('.sm', bloc);
  const n = mots.length;
  ST().create({
    trigger: bloc, start: 'top 85%', end: 'bottom 30%', scrub: true,
    onUpdate(st) {
      const front = st.progress * (n + 6) - 3;
      mots.forEach((m, i) => {
        const d = Math.abs(i - front);
        const v = d < 3 ? (1 - d / 3) : 0;
        m.style.setProperty('--onde', v.toFixed(3));
      });
    },
  });
}

/* ---------- La salle des séries : la rangée glisse, le fond prend la teinte de la toile ---------- */
function melanger(hex, base, part) {
  const a = hex.replace('#', ''), b = base.replace('#', '');
  const c = (s, i) => parseInt(s.slice(i, i + 2), 16);
  return '#' + [0, 2, 4].map((i) => Math.round(c(a, i) * part + c(b, i) * (1 - part)).toString(16).padStart(2, '0')).join('');
}
function salle() {
  const sec = $('[data-effet="fond-teinte"]');
  if (!sec || !gsap || !ST()) return;
  const rail = $('.salle-rail', sec), oeuvres = $$('.salle-oeuvre', sec);
  fils(rail, '.salle-cadre .oeuvre-media');
  balancer('.salle-cadre .oeuvre-media');
  const teintes = oeuvres.map((o) => melanger(o.dataset.teinte || '#dfe3ee', '#E3E8F1', 0.18));
  /* La teinte glisse d'une toile à l'autre avec le défilement de la section, sur ordinateur comme sur téléphone. */
  const teinter = (p) => {
    const f = Math.min(teintes.length - 1, Math.max(0, p * (teintes.length - 1)));
    const i = Math.floor(f), k = f - i, j = Math.min(teintes.length - 1, i + 1);
    sec.style.setProperty('--fond-salle', melanger(teintes[j], teintes[i], k));
  };
  teinter(0);
  ST().create({ trigger: sec, start: 'top 70%', end: 'bottom 20%', scrub: true, onUpdate: (st) => teinter(st.progress) });
  ST().matchMedia({
    '(min-width: 761px)': () => {
      const course = () => Math.max(0, rail.scrollWidth - document.documentElement.clientWidth + 2 * (parseFloat(getComputedStyle(sec).getPropertyValue('--gouttiere')) || 32));
      const tw = gsap.fromTo(rail, { x: 0 }, { x: () => -course(), ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: sec, start: 'top 70%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true } });
      return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(rail, { clearProps: 'transform' }); };
    },
    '(max-width: 760px)': () => {
      /* Sur téléphone, les toiles oscillent doucement sur leurs fils pendant le défilement. */
      const tw = gsap.fromTo($$('.salle-cadre .oeuvre-media', sec), { rotation: (i) => (i % 2 ? -1.2 : 1.2) }, { rotation: (i) => (i % 2 ? 1.2 : -1.2), ease: 'sine.inOut', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); };
    },
  });
}

/* ---------- LE MOMENT : le trait d'outremer ---------- */
/* Au défilement, le trait relie les lieux d'exposition, du plus proche de l'atelier au plus lointain ; la caméra de la carte
   suit le trait (le sud, puis la France, puis l'Atlantique), et l'épaisseur des traits et des étiquettes reste la même à l'écran. */
function traitOutremer() {
  const sec = $('.parcours[data-moment]');
  if (!sec || !gsap || !ST()) return;
  const collant = $('.parcours-collant', sec);
  collant.setAttribute('data-effet', 'trait-outremer');
  const etapes = $$('.etape', sec);
  const kms = etapes.map((e) => +e.dataset.km || 0);
  const n = etapes.length, segs = n - 1;
  const valeur = $('[data-km]', sec);
  const fmt = new Intl.NumberFormat('fr-FR');
  const DEBUT = 0.5, DESSIN = 0.32, PAUSE = 0.68;
  const tl = gsap.timeline({ paused: true });
  const cartes = $$('svg.carte', sec).map((svg) => {
    const cams = JSON.parse(svg.dataset.cameras || '[]'), W = +svg.dataset.largeur || 1000;
    const inner = $$('.carte-ville-in', svg);
    const cam = { x: cams[0][0], y: cams[0][1], l: cams[0][2], h: cams[0][3] };
    const poser = () => {
      svg.setAttribute('viewBox', `${cam.x.toFixed(1)} ${cam.y.toFixed(1)} ${cam.l.toFixed(1)} ${cam.h.toFixed(1)}`);
      const z = cam.l / W;
      svg.style.setProperty('--z', z.toFixed(4));
      inner.forEach((g) => g.setAttribute('transform', `scale(${z.toFixed(4)})`));
    };
    poser();
    return { svg, cams, cam, poser };
  });
  tl.set($$('.carte-trait, .carte-trait-soie', sec), { strokeDashoffset: 1 }, 0);
  const proxy = { km: 0 };
  for (let i = 0; i < segs; i++) {
    const t = DEBUT + i * (DESSIN + PAUSE);
    const traits = $$(`.carte-trait[data-segment="${i}"], .carte-trait-soie[data-segment="${i}"]`, sec);
    tl.fromTo(traits, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: DESSIN, ease: 'power1.inOut', immediateRender: false }, t);
    tl.fromTo(proxy, { km: kms[i] }, { km: kms[i + 1], duration: DESSIN, ease: 'power1.inOut', immediateRender: false,
      onUpdate: () => { valeur.textContent = fmt.format(Math.round(proxy.km)); } }, t);
    cartes.forEach((c) => {
      const [x0, y0, l0, h0] = c.cams[i], [x1, y1, l1, h1] = c.cams[i + 1] || c.cams[i];
      if (x0 === x1 && y0 === y1 && l0 === l1) return;
      /* La caméra recule un peu avant le trait, et finit avec lui. */
      tl.fromTo(c.cam, { x: x0, y: y0, l: l0, h: h0 }, { x: x1, y: y1, l: l1, h: h1, duration: DESSIN * 1.25, ease: 'power2.inOut', immediateRender: false, onUpdate: c.poser }, t - DESSIN * 0.15);
    });
  }
  tl.to({}, { duration: PAUSE }, DEBUT + segs * (DESSIN + PAUSE) - PAUSE);
  const villes = $$('.carte-ville', sec);
  let active = 0;
  const activer = (k) => {
    if (k === active) return;
    etapes[active].classList.remove('active');
    etapes[k].classList.add('active');
    villes.forEach((v) => {
      const j = +v.dataset.ville, atteinte = j <= k;
      if (atteinte && !v.classList.contains('atteinte') && j === k) {
        const o = $('.carte-onde-ville', v);
        gsap.fromTo(o, { scale: 0.4, opacity: 0.8 }, { scale: 2.6, opacity: 0, duration: 1.1, ease: 'power2.out', transformOrigin: '50% 50%' });
      }
      v.classList.toggle('atteinte', atteinte);
    });
    /* La fiche de l'étape arrive d'un léger glissé. */
    gsap.fromTo(etapes[k], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
    active = k;
  };
  villes.forEach((v) => v.classList.toggle('atteinte', +v.dataset.ville === 0));
  ST().create({
    trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
    onUpdate(st) {
      const t = st.progress * tl.duration();
      tl.seek(t, false);
      let k = 0;
      for (let i = 0; i < segs; i++) if (t >= DEBUT + i * (DESSIN + PAUSE) + DESSIN * 0.55) k = i + 1;
      activer(k);
    },
  });
}

/* ---------- Boutique de Noël : les toiles s'accrochent, le compte des jours ---------- */
function accrochage() {
  const grille = $('[data-effet="accrochage"]');
  if (!grille || !gsap || !ST()) return;
  const cadres = $$('.noel-cadre', grille);
  let joue = false;
  gsap.set(cadres, { y: -48, rotate: 0, opacity: 0 });
  ST().create({ trigger: grille.closest('section'), start: 'top 60%', onEnter() {
    if (joue) return; joue = true;
    cadres.forEach((c, i) => {
      gsap.timeline({ delay: i * 0.12 })
        .to(c, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.in' })
        .fromTo(c, { rotate: i % 2 ? -2 : 2 }, { rotate: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)' });
    });
  } });
}
function compteNoel() {
  const el = $('[data-compte-noel]');
  if (!el) return;
  const fin = Date.UTC(2027, 0, 10), [a, m, j] = aujourdhui().split('-').map(Number);
  const jours = Math.round((fin - Date.UTC(a, m - 1, j)) / 86400000);
  const n = $('[data-jours]', el);
  if (n) n.textContent = jours >= 0 ? String(jours) : '0';
  if (jours < 0) el.closest('section')?.classList.add('noel-finie');
}

/* ---------- L'artiste : le portrait découvert d'un coup de pinceau ---------- */
function revelationPinceau() {
  const bloc = $('[data-effet="revelation-pinceau"]');
  if (!bloc || !gsap || !ST()) return;
  const media = $('.portrait-media', bloc), pinceau = $('.pinceau', bloc);
  const tl = gsap.timeline({ scrollTrigger: { trigger: bloc, start: 'top 80%', end: 'center 45%', scrub: 0.6 } });
  tl.fromTo(media, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, 0)
    .fromTo(pinceau, { yPercent: -250 }, { yPercent: 110, ease: 'none', duration: 1 }, 0);
}

/* ---------- Actualités : statuts calculés à la date du jour, tampons « Terminé » ---------- */
function statuts() {
  const auj = aujourdhui();
  $$('[data-debut], [data-fin]').forEach((li) => {
    const d = li.dataset.debut, f = li.dataset.fin, passe = li.hasAttribute('data-passe');
    const etat = passe || (f && f < auj) ? 'termine' : d && d > auj ? 'a-venir' : d || f ? 'en-cours' : 'permanent';
    li.dataset.etat = etat;
    const t = $('[data-statut]', li);
    if (t) t.textContent = { termine: 'Terminé', 'a-venir': 'À venir', 'en-cours': 'En cours', permanent: 'En ce moment' }[etat];
  });
}
function tampons() {
  const liste = $('[data-effet="tampon-termine"]');
  if (!liste || !gsap || !ST()) return;
  const t = $$('.tampon', liste);
  let joue = false;
  gsap.set(t, { scale: 1.9, opacity: 0, rotate: -6 });
  ST().create({ trigger: liste.closest('section'), start: 'top 65%', onEnter() {
    if (joue) return; joue = true;
    gsap.to(t, { scale: 1, opacity: 1, rotate: 0, duration: 0.5, ease: 'back.out(2.2)', stagger: 0.18 });
  } });
}

/* ---------- Appel final : le trait revient souligner l'adresse ---------- */
function traitFinal() {
  const svg = $('[data-effet="trait-final"]');
  if (!svg || !gsap || !ST()) return;
  gsap.fromTo($('path', svg), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none',
    scrollTrigger: { trigger: svg.closest('section'), start: 'top 75%', end: 'top 30%', scrub: 0.5 } });
}

demarrer({
  preparer() {
    statuts();
    compteNoel();
    haloSouffle();
    souffleMots();
    salle();
    traitOutremer();
    accrochage();
    revelationPinceau();
    tampons();
    traitFinal();
    initPages();
  },
  /* Intro (≈ 2,3 s) : un trait d'outremer traverse le panneau d'encre, le monogramme glisse jusqu'à la toile accrochée,
     le panneau s'ouvre en cercle depuis elle ; le nom s'écrit, le trait se pose sous lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-panneau .ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' })
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-panneau .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 1.0 });
    if (ouv()) animerOuverture(tl, 1.5);
    else tl.call(() => document.documentElement.classList.add('ouv-finie'), null, 1.5);
    if (window.__pageIntro) window.__pageIntro(tl, 1.5);
    return tl;
  },
  etatFinal() {
    ouvertureFinale();
    if (window.__pageFinal) window.__pageFinal();
  },
  arrivee() {
    if (!gsap) return;
    if (ouv()) animerOuverture(gsap.timeline(), 0.15);
    else document.documentElement.classList.add('ouv-finie');
    if (window.__pageArrivee) window.__pageArrivee();
  },
});

quand && quand('pret', () => {});
