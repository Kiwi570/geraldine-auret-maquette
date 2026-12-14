#!/usr/bin/env node
/* Journal du projet : les heures sont écrites par la machine, jamais à la main.

   node _audit/journal.mjs debut "analyse"          ferme l'étape en cours, puis ouvre celle-ci (reconnue par ses premiers mots)
   node _audit/journal.mjs fin                      ferme l'étape en cours
   node _audit/journal.mjs attente "images Grok"    l'utilisateur doit répondre ou envoyer quelque chose : l'attente commence
   node _audit/journal.mjs reprise ["images Grok"]  la réponse est arrivée : ferme cette attente (toutes, sans nom)
   node _audit/journal.mjs moment --famille "le geste" --avance main --forme "sur place" --phrase "Le visiteur …"
   node _audit/journal.mjs wouhaou 2                la note de l'utilisateur (1 à 3), jamais celle de Claude
   node _audit/journal.mjs                          l'état : étapes, durées, attentes, ce qui cloche
   Options : --budget 15 (minutes prévues pour une étape nouvelle), --version 2 (sinon celle de donnees/site.json).

   Pourquoi (7 décembre 2026, skill v11.2.4). Les journaux étaient remplis à la main, après coup. Sur Provence Villa Aix, l'audit
   « commence » à 16 h 15 et « finit » à 16 h 11 : la fin avait été copiée d'une date en heure universelle (16:11Z, soit 17 h 11 à
   Paris), et la livraison n'a pas de fin. Sur Naturomana, les heures sont arrondies à la demi-minute et les étapes se
   recouvrent. Aucune durée n'était sûre. Désormais :
   - chaque heure vient de l'horloge de la machine au moment de la commande, écrite en heure de Paris avec son décalage
     (2026-12-07T17:11:12+01:00), quel que soit le fuseau de la session ; le champ « fuseau » du journal en choisit un autre ;
   - une étape ouverte ferme la précédente : deux étapes ne se recouvrent jamais ; reprendre une étape déjà fermée ouvre une
     nouvelle ligne « (suite) » ;
   - chaque étape ou attente écrite ici porte "horloge": true ; une heure écrite à la main ne l'a pas, et l'audit la signale ;
   - l'audit note lui-même ses passes (début, fin, minutes, échecs) dans audit.passesNotees, et en tire le nombre de passes,
     les minutes de passes et les échecs du premier passage : plus rien de cela ne se recopie à la main.
   Ce fichier sert aussi de module à audit.mjs (horodater, lireJournal, ecrireJournal, versionDuJournal, anomalies). */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const lire = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };

/* Heure locale du fuseau, avec son décalage : 2026-12-07T17:11:12+01:00. */
export function horodater(date = new Date(), fuseau = 'Europe/Paris') {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: fuseau, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(date).map((x) => [x.type, x.value]));
  const locale = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  const ecart = Math.round((locale - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  const signe = ecart < 0 ? '-' : '+', a = Math.abs(ecart);
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${signe}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
}
export const minutesEntre = (a, b) => { const t = (Date.parse(b) - Date.parse(a)) / 60000; return Number.isFinite(t) ? t : null; };
const ETAPES_MODELE = () => (lire(join(ici, 'journal.exemple.json'))?.versions?.[0]?.etapes || []).map((e) => ({ etape: e.etape, budget: e.budget, debut: '', fin: '' }));
const SKILL_MODELE = () => lire(join(ici, 'journal.exemple.json'))?.versions?.[0]?.skill || '';

export function lireJournal(dossierAudit = ici) {
  const f = join(dossierAudit, 'journal.json');
  return { fichier: f, journal: existsSync(f) ? lire(f) : null, illisible: existsSync(f) && !lire(f) };
}
export function ecrireJournal(fichier, journal) { writeFileSync(fichier, JSON.stringify(journal, null, 2) + '\n'); }
/* L'entrée de la version demandée ; créée (avec les étapes du modèle) si « creer ». */
export function versionDuJournal(journal, version, { creer = false } = {}) {
  journal.versions ||= [];
  let v = journal.versions.find((x) => String(x.version) === String(version));
  if (!v && creer) {
    v = { version: Number(version) || version, skill: SKILL_MODELE(), perimetre: [], etapes: String(version) === '1' ? ETAPES_MODELE() : [], attentes: [], allersRetours: 0, modules: [],
      moment: { famille: '', phrase: '', forme: '', avance: '', minutes: 0 }, wouhaou: null, audit: { niveau: '', echecsPremierPassage: null, passes: 0, minutesDePasses: 0, relances: 0, corrections: [], passesNotees: [] }, effetsRetires: [], notes: '' };
    journal.versions.push(v);
  }
  return v || null;
}
/* Ce qui rend une durée fausse ou douteuse. Renvoie des phrases ; « grave » : la durée ne peut pas être calculée. */
export function anomalies(v, fuseau = 'Europe/Paris') {
  const out = [];
  const decalageAttendu = (iso) => horodater(new Date(Date.parse(iso)), fuseau).slice(-6);
  const voir = (x, nom, genre) => {
    for (const k of ['debut', 'fin']) {
      const h = x[k]; if (!h) continue;
      if (!Number.isFinite(Date.parse(h))) { out.push({ grave: true, texte: `${genre} « ${nom} » : ${k} illisible (${h})` }); continue; }
      const m = String(h).match(/(Z|[+-]\d\d:\d\d)$/);
      if (!m) out.push({ grave: true, texte: `${genre} « ${nom} » : ${k} sans fuseau (${h})` });
      else if (m[1] === 'Z' || m[1] !== decalageAttendu(h)) out.push({ grave: false, texte: `${genre} « ${nom} » : ${k} écrit dans un autre fuseau (${h}) : ${horodater(new Date(Date.parse(h)), fuseau)} à l'heure du journal` });
    }
    if (x.debut && x.fin && minutesEntre(x.debut, x.fin) < 0) out.push({ grave: true, texte: `${genre} « ${nom} » : la fin (${x.fin}) est avant le début (${x.debut})` });
    if ((x.debut || x.fin) && !x.horloge) out.push({ grave: false, texte: `${genre} « ${nom} » : heures écrites à la main (sans "horloge") : durée à ne pas compter comme une mesure` });
  };
  const etapes = (v.etapes || []).filter((e) => e.debut);
  for (const e of v.etapes || []) voir(e, e.etape, 'étape');
  for (const a of v.attentes || []) voir(a, a.pour, 'attente');
  const tri = [...etapes].filter((e) => Number.isFinite(Date.parse(e.debut))).sort((a, b) => Date.parse(a.debut) - Date.parse(b.debut));
  tri.forEach((e, i) => {
    const suivante = tri[i + 1];
    if (!e.fin && suivante && Date.parse(suivante.debut) > Date.parse(e.debut)) out.push({ grave: true, texte: `étape « ${e.etape} » : pas de fin, alors que « ${suivante.etape} » a commencé après elle` });
    if (!e.fin && !suivante && Date.now() - Date.parse(e.debut) > 6 * 3600000) out.push({ grave: true, texte: `étape « ${e.etape} » : commencée le ${String(e.debut).slice(0, 16).replace('T', ' à ')}, jamais fermée` });
    if (e.fin && suivante && Date.parse(suivante.debut) < Date.parse(e.fin) - 1000) out.push({ grave: false, texte: `étapes « ${e.etape} » et « ${suivante.etape} » : elles se recouvrent de ${Math.round(minutesEntre(suivante.debut, e.fin))} min (le temps est compté deux fois)` });
  });
  return out;
}
/* Ce que l'audit écrit à la fin de chaque passe : la passe, puis les compteurs qui en découlent. */
export function noterPasse(v, passe) {
  v.audit ||= {};
  const l = (v.audit.passesNotees ||= []);
  l.push(passe);
  v.audit.passes = l.length;
  v.audit.minutesDePasses = Math.round(l.reduce((s, p) => s + (p.minutes || 0), 0));
  const complete = (p) => p.niveau !== 'rapide' && p.pages === 'toutes' && p.etapes === 'toutes';
  const premier = l.find(complete);
  if (premier) { v.audit.echecsPremierPassage = premier.echecs; v.audit.premierPassage = { id: premier.id, echecs: premier.echecs, parControle: premier.parControle || {} }; }
  const rapide = l.find((p) => p.niveau === 'rapide');
  if (rapide) v.audit.echecsPremierRapide = rapide.echecs;
  return v.audit;
}

/* ---------- Ligne de commande ---------- */
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const options = {}, mots = [];
  for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) { const [k, ...r] = argv[i].slice(2).split('='); options[k] = r.length ? r.join('=') : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true); } else mots.push(argv[i]); }
  const [commande, ...reste] = mots, nom = reste.join(' ').trim();
  const racine = resolve(options.racine || join(ici, '..'));
  const site = lire(join(racine, 'donnees', 'site.json')) || {};
  const config = lire(join(ici, 'config.json')) || {};
  const { fichier, journal: lu, illisible } = lireJournal(ici);
  if (illisible) { console.error(`${fichier} est illisible (JSON) : le corriger avant de continuer, rien n'a été écrit.`); process.exit(1); }
  const journal = lu || { projet: racine.split('/').pop(), client: site.nom || site.client || '', siteActuel: config.siteActuel || site.siteActuel || '', fuseau: 'Europe/Paris', versions: [] };
  const fuseau = journal.fuseau || 'Europe/Paris';
  const version = options.version || site.version || (journal.versions.length ? journal.versions[journal.versions.length - 1].version : 1);
  const maintenant = horodater(new Date(), fuseau);
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const heure = (iso) => (iso ? String(iso).slice(11, 16).replace(':', ' h ') : '—');
  const duree = (x) => { const m = x.debut && x.fin ? minutesEntre(x.debut, x.fin) : null; return m == null ? '' : `${Math.round(m)} min`; };

  if (!commande) {
    const v = versionDuJournal(journal, version);
    if (!v) { console.log(`Journal : aucune entrée pour la version ${version}. Commencer par : node _audit/journal.mjs debut "analyse"`); process.exit(0); }
    console.log(`Journal de ${journal.projet} · version ${v.version} · skill ${v.skill || '?'} · heures du fuseau ${fuseau}\n`);
    let travail = 0, budget = 0;
    for (const e of v.etapes || []) {
      const m = e.debut && e.fin ? minutesEntre(e.debut, e.fin) : null;
      if (m != null && m >= 0) { travail += m; budget += Number(e.budget) || 0; }
      console.log(`  ${e.debut ? heure(e.debut) : '  —  '} → ${e.fin ? heure(e.fin) : e.debut ? 'en cours' : '  —  '}  ${String(duree(e)).padStart(7)}  ${e.budget ? `(prévu ${e.budget})`.padEnd(11) : ''.padEnd(11)} ${e.etape}${e.debut && !e.horloge ? '   [à la main]' : ''}`);
    }
    for (const a of v.attentes || []) console.log(`  attente ${heure(a.debut)} → ${a.fin ? heure(a.fin) : 'en cours'}  ${String(duree(a)).padStart(7)}  ${a.pour}${a.debut && !a.horloge ? '   [à la main]' : ''}`);
    const att = (v.attentes || []).map((a) => (a.debut && a.fin ? minutesEntre(a.debut, a.fin) : 0)).filter((x) => x > 0).reduce((s, x) => s + x, 0);
    console.log(`\n  Travail noté : ${Math.round(travail)} min${budget ? ` pour ${budget} prévues` : ''} · attentes de l'utilisateur : ${Math.round(att)} min (Claude travaille pendant les attentes : elles ne se retranchent pas).`);
    if (v.audit?.passesNotees?.length) console.log(`  Audit : ${v.audit.passes} passe(s), ${v.audit.minutesDePasses} min de passes${v.audit.echecsPremierPassage != null ? `, ${v.audit.echecsPremierPassage} échec(s) au premier audit complet de toutes les pages` : ''} (noté par l'audit).`);
    const pb = anomalies(v, fuseau);
    const main = pb.filter((x) => /à la main/.test(x.texte)), autres = pb.filter((x) => !/à la main/.test(x.texte));
    if (pb.length) {
      console.log(`\n  ${autres.length + (main.length ? 1 : 0)} point(s) à savoir avant d'annoncer un temps :`);
      for (const x of autres) console.log(`   ${x.grave ? 'FAUX   ' : 'douteux'} · ${x.texte}`);
      if (main.length) console.log(`   douteux · ${main.length} étape(s) ou attente(s) aux heures écrites à la main (marquées [à la main]) : leurs durées ne sont pas des mesures`);
    }
    else console.log('\n  Rien à signaler : toutes les heures viennent de l\'horloge.');
    process.exit(0);
  }

  const v = versionDuJournal(journal, version, { creer: true });
  const enCours = () => (v.etapes || []).filter((e) => e.debut && !e.fin);
  const dit = [];
  if (commande === 'debut') {
    if (!nom) { console.error('usage : node _audit/journal.mjs debut "<étape>" [--budget 15]'); process.exit(1); }
    for (const e of enCours()) { e.fin = maintenant; dit.push(`fin de « ${e.etape} » (${duree(e)})`); }
    const n = norm(nom);
    const candidates = (v.etapes || []).filter((e) => { const m = norm(e.etape); return m === n || m.startsWith(n) || m.includes(n); });
    let e = candidates.find((x) => !x.debut);
    if (!e) { e = { etape: candidates.length ? `${candidates[0].etape} (suite)` : nom, budget: candidates.length ? 0 : Number(options.budget) || 0, debut: '', fin: '' }; (v.etapes ||= []).push(e); }
    e.debut = maintenant; e.fin = ''; e.horloge = true;
    if (options.budget && !candidates.length) e.budget = Number(options.budget) || 0;
    dit.push(`début de « ${e.etape} » à ${heure(maintenant)}`);
  } else if (commande === 'fin') {
    const l = enCours();
    if (!l.length) dit.push('aucune étape en cours');
    for (const e of l) { e.fin = maintenant; if (e.horloge !== true) e.horloge = false; dit.push(`fin de « ${e.etape} » à ${heure(maintenant)} (${duree(e)})`); }
  } else if (commande === 'attente') {
    if (!nom) { console.error('usage : node _audit/journal.mjs attente "<ce que l\'utilisateur doit envoyer ou décider>"'); process.exit(1); }
    (v.attentes ||= []).push({ pour: nom, debut: maintenant, fin: '', horloge: true });
    dit.push(`attente « ${nom} » ouverte à ${heure(maintenant)}`);
  } else if (commande === 'reprise') {
    const n = norm(nom), l = (v.attentes || []).filter((a) => a.debut && !a.fin && (!n || norm(a.pour).includes(n)));
    if (!l.length) dit.push('aucune attente ouverte' + (nom ? ` pour « ${nom} »` : ''));
    for (const a of l) { a.fin = maintenant; dit.push(`attente « ${a.pour} » fermée à ${heure(maintenant)} (${duree(a)})`); }
  } else if (commande === 'moment') {
    v.moment ||= {};
    for (const k of ['famille', 'phrase', 'forme', 'avance', 'place']) if (typeof options[k] === 'string') v.moment[k] = options[k];
    if (options.minutes) v.moment.minutes = Number(options.minutes) || 0;
    dit.push(`moment noté : ${['famille', 'avance', 'forme', 'place'].filter((k) => v.moment[k]).map((k) => `${k} ${v.moment[k]}`).join(' · ') || 'rien'}`);
  } else if (commande === 'wouhaou') {
    const note = Number(reste[0]);
    if (![1, 2, 3].includes(note)) { console.error('usage : node _audit/journal.mjs wouhaou <1|2|3>   (la note de l\'utilisateur, jamais celle de Claude)'); process.exit(1); }
    v.wouhaou = note; dit.push(`note wouhaou de l'utilisateur : ${note}`);
  } else { console.error(`commande inconnue : ${commande}\ncommandes : debut "<étape>", fin, attente "<pour>", reprise ["<pour>"], moment --famille … --avance … --forme … --phrase …, wouhaou <1|2|3>, ou rien pour l'état`); process.exit(1); }
  journal.fuseau ||= fuseau;
  ecrireJournal(fichier, journal);
  console.log(`Journal v${v.version} : ${dit.join(' ; ')}.`);
}
