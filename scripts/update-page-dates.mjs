#!/usr/bin/env node
/**
 * Date de dernière modification réelle des pages, pour le `lastmod` du sitemap.
 *
 * Le sitemap ne doit annoncer un changement que s'il a eu lieu : ni la date du
 * build (elle bougerait à chaque déploiement), ni une date commune recopiée
 * sur des dizaines d'URLs. La bonne source est l'historique git des fichiers
 * qui écrivent chaque page — mais Vercel clone le dépôt en profondeur réduite,
 * où `git log` ne remonte pas assez loin. Ce script lit donc l'historique
 * complet en local et écrit `src/content/page-dates.json`, que le sitemap lit.
 *
 * À relancer après un commit qui change le texte d'une page (page-copy d'une
 * app, jeu web, page humeur, page « À propos »…), puis committer le JSON.
 * Les politiques de confidentialité gardent leur date propre
 * (`privacyUpdated` dans `src/lib/apps.ts`), les guides la leur (`updated`).
 *
 * Usage : node scripts/update-page-dates.mjs
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url);
const OUT = new URL('src/content/page-dates.json', ROOT);

/** Date (AAAA-MM-JJ) du dernier commit qui touche l'un de ces chemins. */
function lastChange(paths) {
  const existing = paths.filter((path) => existsSync(new URL(path, ROOT)));
  if (!existing.length) return null;
  const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...existing], {
    cwd: ROOT,
    encoding: 'utf8',
  }).trim();
  return out || null;
}

/** Ce qui écrit chaque page, hors gabarits communs à tout le site. */
const SOURCES = {
  home: ['src/components/home/', 'src/content/site/'],
  about: ['src/content/about.ts', 'src/components/about/'],
  mood: ['src/components/mood/', 'src/lib/mood.ts'],
  'play/tinta': ['src/components/tinta/'],
  'play/binero': ['public/play/binero/index.html', 'public/play/binero/js/strings.js'],
  'play/zellige': ['public/play/zellige/index.html', 'public/play/zellige/js/strings.js'],
  'play/meliz': ['public/play/meliz/index.html', 'public/play/meliz/js/strings.js'],
  'holdfire/event': ['public/holdfire/event/'],
};

const dates = {};
for (const [key, paths] of Object.entries(SOURCES)) {
  const date = lastChange(paths);
  if (date) dates[key] = date;
}

// Une page produit change quand ses textes changent.
const apps = {};
for (const slug of readdirSync(new URL('src/content/apps/', ROOT)).sort()) {
  const date = lastChange([`src/content/apps/${slug}/`]);
  if (date) apps[slug] = date;
}

writeFileSync(OUT, `${JSON.stringify({ pages: dates, apps }, null, 2)}\n`);
console.log(`✓ src/content/page-dates.json — ${Object.keys(dates).length} pages, ${Object.keys(apps).length} apps`);
