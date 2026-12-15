/* Effets des pages intérieures : œuvres (salle, cartels, filtres, visionneuse et loupe), boutique (compte des jours, filtres,
   panier simulé, envol, voir au mur à l'échelle), artiste (frise), actualités (en ce moment, filtres), contact (trait). */
import { boucle, suivre, lacher, quand } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lire = (id) => { try { return JSON.parse($(`#${id}`).textContent); } catch { return []; } };
const fmt = (n) => `${new Intl.NumberFormat('fr-FR').format(n)} €`;
const plusGrande = (img) => {
  if (!img) return '';
  const s = (img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')).filter((x) => x[0]);
  s.sort((a, b) => parseInt(b[1]) - parseInt(a[1]));
  return s[0] ? s[0][0] : img.currentSrc || img.src;
};

/* Fenêtre plein écran : focus gardé, Échap, retour du focus, bande de la barre de défilement suivie. */
function fenetre(el, { fermer }) {
  let avant = null;
  const piege = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', el).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const p = f[0], d = f[f.length - 1];
    if (e.shiftKey && document.activeElement === p) { e.preventDefault(); d.focus(); }
    else if (!e.shiftKey && document.activeElement === d) { e.preventDefault(); p.focus(); }
  };
  return {
    ouvrir(cible) {
      avant = document.activeElement;
      el.hidden = false;
      document.documentElement.classList.add('defilement-bloque');
      try { suivre(el); } catch {}
      el.addEventListener('keydown', piege);
      (cible || $('button, a', el))?.focus();
    },
    fermer() {
      el.hidden = true;
      document.documentElement.classList.remove('defilement-bloque');
      try { lacher(el); } catch {}
      el.removeEventListener('keydown', piege);
      avant && avant.focus && avant.focus();
    },
  };
}

/* ================= ŒUVRES ================= */
/* Longueur des fils : du haut de chaque toile jusqu'à la cimaise (mesurée sans les transformations en cours). */
export function fils(mur, sel) {
  const cimaise = $('.o-cimaise, .s-cimaise, .b-cimaise', mur);
  if (!cimaise) return;
  const mesurer = () => $$(sel, mur).forEach((t) => {
    let y = 0, n = t;
    while (n && n !== mur) { y += n.offsetTop; n = n.offsetParent; }
    t.style.setProperty('--fil', `${Math.max(0, y - cimaise.offsetTop - cimaise.offsetHeight)}px`);
  });
  mesurer();
  new ResizeObserver(mesurer).observe(mur);
}
export function balancer(sel) {
  $$(sel).forEach((t) => {
    t.addEventListener('pointerdown', () => { t.classList.remove('balance'); void t.offsetWidth; t.classList.add('balance'); });
    t.addEventListener('animationend', () => t.classList.remove('balance'));
  });
}
function pageOeuvres() {
  if (!$('.o-ouverture')) return;
  /* Ouverture : les trois toiles s'accrochent l'une après l'autre ; touchée, une toile se balance sur son fil. */
  fils($('.o-mur'), '.o-toile');
  balancer('.o-toile');
  window.__pageIntro = (tl, t0) => { tl.fromTo('.o-toile', { rotate: (i) => [2.5, -2, 2][i], y: -16 }, { rotate: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', stagger: 0.12 }, t0); };
  window.__pageArrivee = () => { gsap && gsap.fromTo('.o-toile', { rotate: (i) => [2.5, -2, 2][i], y: -16 }, { rotate: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', stagger: 0.12, delay: 0.1 }); };
  if (gsap && ST()) {
    /* La cimaise et ses toiles remontent ensemble, un peu moins vite que la page. */
    gsap.fromTo('.o-mur > *', { y: 0 }, { y: -36, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.o-ouverture', start: 'top top', end: 'bottom top', scrub: true } });
    /* Cartels : le filet d'outremer se trace quand l'œuvre entre. */
    $$('.o-serie').forEach((sec) => {
      const cartels = $$('[data-effet="cartel"]', sec);
      cartels.forEach((c) => c.style.setProperty('--c', '0'));
      let joue = false;
      ST().create({ trigger: sec, start: 'top 75%', onEnter() { if (joue) return; joue = true; gsap.to(cartels, { '--c': 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }); } });
    });
  }
  /* Filtres par série, gardés dans l'adresse. */
  const boutons = $$('.o-filtres .filtre');
  const appliquer = (id, ecrire = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === id)));
    $$('.o-serie').forEach((s) => s.classList.toggle('cachee', id !== 'tout' && s.dataset.serie !== id));
    if (ecrire) { const u = new URL(location.href); if (id === 'tout') u.searchParams.delete('serie'); else u.searchParams.set('serie', id); history.replaceState(history.state, '', u); }
    ST() && ST().refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => {
    appliquer(b.dataset.filtre);
    const cible = $('#series'); if (cible && cible.getBoundingClientRect().top < 0) window.scrollTo({ top: window.scrollY + cible.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0) });
  }));
  const p = new URLSearchParams(location.search).get('serie');
  if (p && boutons.some((b) => b.dataset.filtre === p)) appliquer(p, false);

  /* Visionneuse et loupe. */
  const V = $('#visionneuse');
  if (!V) return;
  const D = lire('donnees-oeuvres');
  const zone = $('[data-loupe-zone]', V), loupe = $('.v-loupe', V);
  let img = null;
  const assurer = () => { if (!img) { img = document.createElement('img'); img.alt = ''; zone.prepend(img); } return img; };
  let liste = [], i = 0;
  const f = fenetre(V, { fermer: () => fermer() });
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const montrer = (k, sens = 0) => {
    i = (k + liste.length) % liste.length;
    const bouton = liste[i], id = bouton.dataset.voir, o = D.find((x) => x.id === id) || {};
    /* Coup de pinceau : l'ancienne toile reste dessous le temps que la nouvelle se peigne par-dessus. */
    if (sens && img && img.src && !reduit && !V.hidden) {
      $$('.v-ancienne', zone).forEach((n) => n.remove());
      const ancienne = img.cloneNode(); ancienne.className = 'v-ancienne'; ancienne.alt = '';
      const r = img.getBoundingClientRect(); ancienne.style.width = `${r.width}px`; ancienne.style.height = `${r.height}px`;
      zone.prepend(ancienne);
      img.classList.remove('coup', 'retour'); void img.offsetWidth;
      img.classList.add('coup'); if (sens < 0) img.classList.add('retour');
      const fin = () => { ancienne.remove(); img.classList.remove('coup', 'retour'); img.removeEventListener('animationend', fin); };
      img.addEventListener('animationend', fin);
      setTimeout(fin, 1400);
    }
    assurer(); img.src = plusGrande($('img', bouton)); img.alt = o.titre || '';
    $('[data-v-serie]', V).textContent = o.serie || '';
    $('[data-v-titre]', V).textContent = o.titre || '';
    $('[data-v-cartel]', V).textContent = [o.dims, o.tech, o.prix ? fmt(o.prix) : 'Prix sur demande'].filter(Boolean).join(' · ');
    const a = $('[data-v-action]', V);
    a.textContent = '';
    const lien = document.createElement('a');
    lien.className = 'bouton';
    lien.href = o.boutique ? `/boutique?oeuvre=${id}#mur` : `/contact?sujet=acquisition&oeuvre=${id}`;
    lien.textContent = o.boutique ? 'Voir au mur, dans la boutique' : 'Demander à l’artiste';
    a.append(lien);
    history.replaceState(history.state, '', `#voir-${id}`);
  };
  const ouvrir = (bouton) => { liste = $$('.o-ouvrir').filter((b) => b.offsetParent !== null); montrer(liste.indexOf(bouton)); f.ouvrir($('[data-v-fermer]', V)); };
  const fermer = () => { zone.classList.remove('loupe-active'); f.fermer(); history.replaceState(history.state, '', location.pathname + location.search); };
  $$('.o-ouvrir').forEach((b) => b.addEventListener('click', () => ouvrir(b)));
  $('[data-v-fermer]', V).addEventListener('click', fermer);
  $('[data-v-prec]', V).addEventListener('click', () => montrer(i - 1, -1));
  $('[data-v-suiv]', V).addEventListener('click', () => montrer(i + 1, 1));
  V.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') montrer(i - 1, -1); if (e.key === 'ArrowRight') montrer(i + 1, 1); });
  let x0 = null;
  V.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  V.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60 && !zone.classList.contains('loupe-active')) montrer(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); x0 = null; });
  const placer = (cx, cy) => {
    if (!img) return;
    const r = img.getBoundingClientRect(), zr = zone.getBoundingClientRect();
    const x = Math.min(Math.max(cx - r.left, 0), r.width), y = Math.min(Math.max(cy - r.top, 0), r.height);
    const Z = 2.6, L = loupe.offsetWidth;
    loupe.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    loupe.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    loupe.style.backgroundPosition = `${-(x * Z - L / 2)}px ${-(y * Z - L / 2)}px`;
    loupe.style.transform = `translate(${r.left - zr.left + x - L / 2}px, ${r.top - zr.top + y - L / 2}px)`;
  };
  zone.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; zone.classList.add('loupe-active'); placer(e.clientX, e.clientY); });
  zone.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') zone.classList.remove('loupe-active'); });
  zone.addEventListener('click', (e) => { if (e.pointerType === 'mouse') return; zone.classList.toggle('loupe-active'); placer(e.clientX, e.clientY); });
  const h = location.hash.match(/^#voir-(.+)$/);
  if (h) { const b = $(`.o-ouvrir[data-voir="${CSS.escape(h[1])}"]`); if (b) quand('pret', () => ouvrir(b)); }
}

/* ================= BOUTIQUE ================= */
const CLE = 'ga:panier';
const lirePanier = () => { try { const v = JSON.parse(localStorage.getItem(CLE) || '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { try { localStorage.removeItem(CLE); } catch {} return []; } };
const ecrirePanier = (v) => { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch {} };

function pageBoutique() {
  if (!$('.b-ouverture')) return;
  const D = lire('donnees-boutique');
  /* Compte des jours : les chiffres tournent jusqu'au nombre de jours restants. */
  const nb = $('.b-affiche [data-jours]');
  const cible = nb ? +nb.textContent : 0;
  const compter = (d = 0) => { if (!gsap || !nb) return; const o = { v: Math.min(99, cible + 40) }; gsap.to(o, { v: cible, duration: 1.4, delay: d, ease: 'power3.out', onUpdate: () => { nb.textContent = String(Math.round(o.v)); } }); };
  /* La vitrine : les pièces s'accrochent l'une après l'autre, puis se balancent quand on les survole ou les touche. */
  const vitrine = $('.b-vitrine');
  if (vitrine) {
    fils(vitrine, '.b-v-piece'); balancer('.b-v-piece');
    /* Au défilement, la cimaise et ses pièces remontent ensemble, un peu moins vite que la page. */
    if (gsap && ST()) gsap.fromTo($$('.b-vitrine > *'), { y: 0 }, { y: -40, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.b-ouverture', start: 'top top', end: 'bottom top', scrub: true } });
  }
  const accrocher = { rotate: (i) => [2.2, -1.8, 1.4, -2.4, 1.8, -1.5][i % 6], y: -14 };
  window.__pageIntro = (tl, t0) => {
    tl.call(() => compter(0), null, t0);
    if (gsap) tl.fromTo('.b-v-piece', accrocher, { rotate: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', stagger: 0.08 }, t0 + 0.1);
  };
  window.__pageArrivee = () => { compter(0.15); gsap && gsap.fromTo('.b-v-piece', accrocher, { rotate: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', stagger: 0.08, delay: 0.1 }); };
  if (gsap && ST()) gsap.fromTo('.b-date', { y: 0 }, { y: -36, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.b-ouverture', start: 'top top', end: 'bottom top', scrub: true } });

  /* Filtres. */
  const filtres = $$('.b-filtres .filtre');
  const filtrer = (k) => {
    filtres.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === k)));
    $$('.b-carte').forEach((c) => c.classList.toggle('cachee', k !== 'tout' && c.dataset.categorie !== k));
    const u = new URL(location.href); if (k === 'tout') u.searchParams.delete('type'); else u.searchParams.set('type', k); history.replaceState(history.state, '', u);
    if (gsap) gsap.fromTo($$('.b-carte:not(.cachee)'), { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.03, clearProps: 'opacity' });
    ST() && ST().refresh();
  };
  filtres.forEach((b) => b.addEventListener('click', () => filtrer(b.dataset.cat)));
  const t = new URLSearchParams(location.search).get('type');
  if (t && filtres.some((b) => b.dataset.cat === t)) filtrer(t);

  /* Panier simulé : une seule source (localStorage), identique dans tous les onglets. */
  const P = $('#panier'), btnP = $('[data-panier-ouvrir]');
  const f = fenetre(P, { fermer: () => { f.fermer(); btnP.setAttribute('aria-expanded', 'false'); } });
  const rendre = () => {
    const ids = lirePanier().filter((id) => D.some((o) => o.id === id));
    $('[data-panier-nb]').textContent = String(ids.length);
    const ul = $('[data-panier-liste]'); ul.textContent = '';
    let total = 0;
    ids.forEach((id) => {
      const o = D.find((x) => x.id === id); total += o.prix;
      const li = document.createElement('li');
      const n = document.createElement('span'); n.textContent = `${o.titre} · ${o.dims}`;
      const p = document.createElement('strong'); p.textContent = fmt(o.prix); p.dataset.prix = '';
      const r = document.createElement('button'); r.type = 'button'; r.textContent = o.retirer; r.setAttribute('aria-label', `${o.retirer} : ${o.titre}`);
      r.addEventListener('click', () => { ecrirePanier(lirePanier().filter((x) => x !== id)); rendre(); });
      li.append(n, p, r); ul.append(li);
    });
    $('[data-panier-vide]').hidden = ids.length > 0;
    $('[data-panier-total]').textContent = fmt(total);
    $('[data-panier-commander]').disabled = ids.length === 0;
    $$('[data-ajouter]').forEach((b) => { const dans = ids.includes(b.dataset.ajouter); b.classList.toggle('ajoute', dans); b.textContent = dans ? 'Dans le panier' : 'Ajouter au panier'; });
  };
  const envol = (depuis) => {
    if (!gsap || !depuis) return;
    const src = $('img', depuis)?.currentSrc; if (!src) return;
    const r = depuis.getBoundingClientRect(), c = btnP.getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'envol'; el.setAttribute('aria-hidden', 'true');
    const im = document.createElement('img'); im.src = src; im.alt = ''; el.append(im); document.body.append(el);
    gsap.fromTo(el, { left: r.left + r.width / 2 - 32, top: r.top + r.height / 2 - 40, scale: 1.6, opacity: 1 },
      { left: c.left + c.width / 2 - 32, top: c.top - 10, scale: 0.4, opacity: 0.2, duration: 0.8, ease: 'power2.in', onComplete: () => { el.remove(); gsap.fromTo(btnP, { scale: 1.15 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }); } });
  };
  const ajouter = (id, depuis) => {
    const v = lirePanier();
    if (!v.includes(id)) { v.push(id); ecrirePanier(v); envol(depuis); }
    rendre();
  };
  $$('[data-ajouter]').forEach((b) => b.addEventListener('click', () => ajouter(b.dataset.ajouter, b.closest('.b-carte')?.querySelector('.b-cadre'))));
  btnP.addEventListener('click', () => { btnP.setAttribute('aria-expanded', 'true'); $('[data-panier-message]').hidden = true; f.ouvrir($('[data-panier-fermer]', P)); });
  $('[data-panier-fermer]', P).addEventListener('click', () => { f.fermer(); btnP.setAttribute('aria-expanded', 'false'); });
  $('[data-panier-commander]', P).addEventListener('click', (e) => {
    e.currentTarget.disabled = true;
    ecrirePanier([]); rendre();
    const m = $('[data-panier-message]', P); m.hidden = false; m.focus();
  });
  window.addEventListener('storage', (e) => { if (e.key === CLE) rendre(); });
  rendre();

  /* Voir au mur : la pièce à sa vraie taille sur un mur de 4 m (250 cm de haut), au-dessus d'un canapé de 2 m. */
  const salon = $('[data-mur-salon]'), choix = $('[data-mur-choix]'), oeuvre = $('[data-mur-oeuvre]'), mimg = $('[data-mur-img]');
  const MUR = 400;
  const poser = (id, anime = true) => {
    const o = D.find((x) => x.id === id && $(`option[value="${CSS.escape(x.id)}"]`, choix)) || D.find((x) => x.id === 'cosmose-4');
    choix.value = o.id;
    const carte = $(`#piece-${CSS.escape(o.id)} img`);
    mimg.src = plusGrande(carte); mimg.alt = '';
    oeuvre.style.setProperty('--lo', `${(o.l / MUR) * 100}%`);
    $('[data-mur-titre]').textContent = o.titre;
    $('[data-mur-dims]').textContent = o.dims;
    const cm = (v) => `${new Intl.NumberFormat('fr-FR').format(v)} cm`;
    $('[data-cote-l]').textContent = cm(o.l); $('[data-cote-h]').textContent = cm(o.h);
    $('[data-mur-prix]').textContent = fmt(o.prix);
    $('[data-mur-ajouter]').dataset.id = o.id;
    if (anime && gsap) gsap.fromTo(mimg, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
  };
  choix.addEventListener('change', () => poser(choix.value));
  $$('input[name="couleur-mur"]').forEach((r) => r.addEventListener('change', () => { salon.dataset.couleur = r.value; }));
  $('[data-mur-ajouter]').addEventListener('click', (e) => ajouter(e.currentTarget.dataset.id, oeuvre));
  $$('[data-voir-mur]').forEach((b) => b.addEventListener('click', () => {
    poser(b.dataset.voirMur);
    const m = $('#mur'); window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0), behavior: 'auto' });
    choix.focus({ preventScroll: true });
  }));
  const demande = new URLSearchParams(location.search).get('oeuvre');
  poser(demande && $(`option[value="${CSS.escape(demande)}"]`, choix) ? demande : 'cosmose-4', false);
  if (gsap && ST()) {
    gsap.fromTo('[data-regle]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#mur', start: 'top 80%', end: 'center 50%', scrub: true } });
    gsap.fromTo('.b-canape', { y: 30 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '#mur', start: 'top 90%', end: 'center 50%', scrub: true } });
  }
}

/* ================= L'ARTISTE ================= */
/* Expositions : survoler (ou toucher) une ville marquée d'un point montre la photo de l'accrochage. */
function apercuVilles() {
  const liste = $('[data-villes-apercu]');
  if (!liste) return;
  const sec = liste.closest('section'), ap = $('.a-apercu', sec), photos = $$('.a-apercu-photo', ap), villes = $$('.a-ville', liste);
  if (!ap || !photos.length) return;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, y = 0, cx = 0, cy = 0, vx = 0, suit = false;
  const placer = (px, py) => { const r = sec.getBoundingClientRect(); x = px - r.left + 24; y = py - r.top - ap.offsetWidth * 0.6; };
  const montrer = (k) => {
    photos.forEach((p) => p.classList.toggle('active', p.dataset.k === String(k)));
    const actif = photos.find((p) => p.dataset.k === String(k));
    if (actif) ap.style.height = `${actif.offsetHeight}px`;
    ap.classList.add('visible');
  };
  const cacher = () => { ap.classList.remove('visible'); villes.forEach((v) => v.setAttribute('aria-pressed', 'false')); };
  /* Près de la ville : à sa droite s'il y a la place, sinon juste en dessous (téléphone). */
  const pres = (v) => {
    const r = v.getBoundingClientRect(), s = sec.getBoundingClientRect(), w = ap.offsetWidth;
    if (r.right + 12 + w < s.right - 16) { placer(r.right - 12, r.top + r.height / 2); return; }
    x = Math.min(Math.max(16, r.left - s.left + r.width / 2 - w / 2), s.width - w - 16);
    y = r.bottom - s.top + 10;
  };
  boucle(ap, () => {
    const k = reduit ? 1 : 0.16;
    const dx = (x - cx) * k; cx += dx; cy += (y - cy) * k; vx = vx * 0.85 + dx * 0.15;
    ap.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) rotate(${Math.max(-8, Math.min(8, vx * 0.6)).toFixed(2)}deg)`;
  });
  villes.forEach((v) => {
    v.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; placer(e.clientX, e.clientY); if (!suit) { cx = x; cy = y; } suit = true; montrer(v.dataset.apercu); });
    v.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') placer(e.clientX, e.clientY); });
    v.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { suit = false; cacher(); } });
    v.addEventListener('focus', () => { pres(v); cx = x; cy = y; montrer(v.dataset.apercu); });
    v.addEventListener('blur', cacher);
    v.addEventListener('click', () => {
      const deja = v.getAttribute('aria-pressed') === 'true';
      cacher();
      if (!deja) { v.setAttribute('aria-pressed', 'true'); pres(v); cx = x; cy = y; montrer(v.dataset.apercu); }
    });
  });
  addEventListener('scroll', () => { if (!suit) cacher(); }, { passive: true });
}
function pageArtiste() {
  const frise = $('[data-effet="frise"]');
  if (!frise || !gsap || !ST()) return;
  const jalons = $$('.frise-jalon', frise);
  frise.style.setProperty('--frise', '0');
  ST().create({ trigger: frise, start: 'top 75%', end: 'bottom 55%', scrub: 0.4, onUpdate(st) {
    frise.style.setProperty('--frise', st.progress.toFixed(3));
    jalons.forEach((j, k) => j.classList.toggle('atteint', st.progress >= k / (jalons.length - 1) - 0.02));
  } });
}

/* ================= ACTUALITÉS ================= */
function pageActualites() {
  /* Éventail : les tirages sont empilés, puis s'ouvrent à l'arrivée sur la page ; un tirage touché passe devant. */
  const ev = $('[data-effet="eventail"]');
  if (ev) {
    ev.classList.add('ferme');
    const ouvrir = () => ev.classList.remove('ferme');
    window.__pageIntro = (tl, t0) => { tl.call(ouvrir, null, t0 + 0.15); };
    window.__pageArrivee = () => setTimeout(ouvrir, 150);
    window.__pageFinal = ouvrir;
    /* Au défilement, l'éventail s'ouvre un peu plus et remonte. */
    if (gsap && ST()) gsap.fromTo(ev, { '--ecart': 0 }, { '--ecart': 1, ease: 'none', scrollTrigger: { trigger: '.n-ouverture', start: 'top top', end: 'bottom top', scrub: true } });
    $$('.n-pola', ev).forEach((p) => p.addEventListener('click', () => {
      const deja = p.classList.contains('devant');
      $$('.n-pola', ev).forEach((q) => q.classList.remove('devant'));
      if (!deja) p.classList.add('devant');
    }));
  }
  const m = $('[data-effet="maintenant"]');
  if (m) $$('.n-pouls', m).forEach((p, k) => boucle(p, (dt, t) => {
    const s = (Math.sin(t * 2.4 + k) + 1) / 2;
    p.style.transform = `scale(${(0.8 + 0.5 * s).toFixed(3)})`; p.style.opacity = (0.55 + 0.45 * s).toFixed(3);
  }));
  const filtres = $$('.n-agenda .filtre');
  const filtrer = (k) => {
    filtres.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === k)));
    $$('.n-actu').forEach((a) => a.classList.toggle('cachee', k !== 'tout' && a.dataset.type !== k));
    const u = new URL(location.href); if (k === 'tout') u.searchParams.delete('type'); else u.searchParams.set('type', k); history.replaceState(history.state, '', u);
    if (gsap) gsap.fromTo($$('.n-actu:not(.cachee)'), { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.03, clearProps: 'opacity' });
    ST() && ST().refresh();
  };
  filtres.forEach((b) => b.addEventListener('click', () => filtrer(b.dataset.type)));
  const t = new URLSearchParams(location.search).get('type');
  if (t && filtres.some((b) => b.dataset.type === t)) filtrer(t);
}

/* ================= CONTACT ================= */
function pageContact() {
  const cadre = $('[data-effet="envoi-trait"]');
  if (!cadre || !gsap || !ST()) return;
  const trait = $('.c-trait', cadre);
  gsap.fromTo(trait, { '--trace': 1 }, { '--trace': 0, ease: 'none', scrollTrigger: { trigger: cadre, start: 'top 85%', end: 'top 35%', scrub: true } });
  const form = $('form', cadre);
  form.addEventListener('submit', () => setTimeout(() => {
    const msg = $('[data-message-envoi]', form);
    if (msg && !msg.hidden) gsap.timeline().to(trait, { '--trace': -1, duration: 0.7, ease: 'power2.in' }).set(trait, { '--trace': 1 }).to(trait, { '--trace': 0, duration: 0.8, ease: 'power2.out' });
  }, 30));
}

export function initPages() {
  try { pageOeuvres(); } catch (e) { console.error('[pages] œuvres', e); }
  try { pageBoutique(); } catch (e) { console.error('[pages] boutique', e); }
  try { pageArtiste(); } catch (e) { console.error('[pages] artiste', e); }
  try { apercuVilles(); } catch (e) { console.error('[pages] aperçu des villes', e); }
  try { pageActualites(); } catch (e) { console.error('[pages] actualités', e); }
  try { pageContact(); } catch (e) { console.error('[pages] contact', e); }
}
