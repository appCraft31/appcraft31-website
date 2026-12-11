#!/usr/bin/env node
/**
 * Version anglaise statique des jeux web : public/play/<jeu>/en.html.
 *
 * Les jeux (`index.html`) sont rédigés en français et se traduisent dans le
 * navigateur (`data-i18n`). Un robot qui n'exécute pas JavaScript — c'est le
 * cas d'OAI-SearchBot, de PerplexityBot et, souvent, de Bingbot — ne voyait
 * donc que du français, y compris à l'adresse anglaise déclarée (`?lang=en`),
 * dont le canonique désignait en plus la page française.
 *
 * Ce script écrit la page anglaise à partir de la française : textes
 * `data-i18n` remplacés par ceux de `js/strings.js`, `<html lang="en">`,
 * métadonnées et JSON-LD en anglais, liens vers les pages anglaises du site.
 * Le jeu lui-même est le même fichier (`js/main.js`), forcé en anglais par
 * `data-lang="en"`.
 *
 * Usage : node scripts/build-play-locales.mjs          (écrit les fichiers)
 *         node scripts/build-play-locales.mjs --check  (échoue s'ils sont périmés)
 *
 * À relancer après toute retouche d'un `index.html` ou d'un `strings.js`.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const ROOT = new URL('../public/play/', import.meta.url);
const SITE = 'https://appcraft31.app';
const check = process.argv.includes('--check');

/** Ce qui n'est pas porté par `data-i18n` : métadonnées et quelques libellés fixes. */
const GAMES = {
  binero: {
    title: 'Takuzu online for free — Binero daily grid, no sign-up',
    description:
      'Play Binero (Takuzu, Binairo) online for free: a new 10×10 grid every day with a single solution, the same as in the app. Right in your browser, nothing to download, no sign-up.',
    ogTitle: 'Binero online — the free daily grid',
    ogDescription:
      'Takuzu online: as many 0s as 1s, never three alike in a row. A new 10×10 grid every day, the same as in the app, playable in your browser.',
    jsonDescription:
      'Free Takuzu (Binairo) playable in the browser: a 10×10 daily grid with a single solution, the same as in the Binero app, with nothing to download and no sign-up.',
  },
  zellige: {
    title: 'Tectonic online for free — Suguru daily grid | Zellige',
    description:
      'Play Tectonic (Suguru) online for free: a 12×12 grid every day with a single solution, the same for everyone. Right in your browser, nothing to download, no sign-up. Story mode is in the iPhone and Android app.',
    ogTitle: 'Tectonic online — the free daily grid',
    ogDescription:
      'Suguru in glazed tiles: blocks, digits from 1 to 5, never two alike side by side. A Zellige daily grid, playable in your browser.',
    jsonDescription:
      'Free Tectonic (Suguru) playable in the browser: one 12×12 grid a day with a single solution, the same for everyone, with nothing to download and no sign-up. Story mode, leaderboards and offline play are in the iPhone and Android app.',
  },
  meliz: {
    title: 'Word search online for free — Mêliz daily grid, no sign-up',
    description:
      'Play word search online for free: a new grid every day, the same for every player. A hidden-words game right in your browser, nothing to download, no sign-up.',
    ogTitle: 'Free online word search — play Mêliz',
    ogDescription: 'One free word search grid a day, playable right in your browser.',
    jsonDescription:
      'Free word search playable in the browser: one grid a day, the same for every player, with nothing to download and no sign-up.',
  },
};

/** Libellés français écrits en dur dans les pages (hors `data-i18n`). */
const FIXED = [
  ['À propos du jeu →', 'About the game →'],
  ['"name": "Jouer en ligne"', '"name": "Play online"'],
  ['id="daily-play" type="button">Jouer</button>', 'id="daily-play" type="button">Play</button>'],
  ['alt="Disponible sur Google Play"', 'alt="Get it on Google Play"'],
  ['alt="Télécharger dans l’App Store"', 'alt="Download on the App Store"'],
];

const escapeHtml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function setMeta(html, pattern, value) {
  if (!pattern.test(html)) return html;
  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

async function build(game) {
  const dir = new URL(`${game}/`, ROOT);
  const source = readFileSync(new URL('index.html', dir), 'utf8');
  const { STRINGS } = await import(new URL('js/strings.js', dir));
  const en = STRINGS.en;
  const meta = GAMES[game];
  const fr = `${SITE}/play/${game}/`;
  const enUrl = `${SITE}/play/${game}/en.html`;

  let html = source;

  // 1. Textes traduits : éléments feuilles, comme les remplit `applyI18n`.
  html = html.replace(
    /(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (whole, open, _tag, key, _inner, close) => (en[key] ? `${open}${escapeHtml(en[key])}${close}` : whole),
  );

  // Attributs `alt` traduits (`data-i18n-alt`).
  html = html.replace(/<img\b[^>]*\bdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) =>
    en[key] ? tag.replace(/(?<![-\w])alt="[^"]*"/, `alt="${escapeHtml(en[key])}"`) : tag,
  );

  // 2. Langue de la page, forcée pour le jeu.
  html = html.replace(/<html lang="fr"[^>]*>/, '<html lang="en" data-lang="en">');

  // 3. Métadonnées.
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = setMeta(html, /(<meta name="description" content=")[^"]*(")/, meta.description);
  html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, meta.ogTitle);
  html = setMeta(html, /(<meta property="og:description" content=")[^"]*(")/, meta.ogDescription);
  html = setMeta(html, /(<meta name="twitter:title" content=")[^"]*(")/, meta.ogTitle);
  html = setMeta(html, /(<meta name="twitter:description" content=")[^"]*(")/, meta.ogDescription);
  html = html.replace(/<meta name="keywords"[^>]*>\s*/, '');
  html = html.replace(`<link rel="canonical" href="${fr}" />`, `<link rel="canonical" href="${enUrl}" />`);
  html = html.replace(`<meta property="og:url" content="${fr}" />`, `<meta property="og:url" content="${enUrl}" />`);
  html = html.replace('<meta property="og:locale" content="fr_FR" />', '<meta property="og:locale" content="en_US" />');
  html = html.replace('<meta property="og:locale:alternate" content="en_US" />', '<meta property="og:locale:alternate" content="fr_FR" />');

  // 4. Liens vers le site : pages anglaises.
  html = html.replaceAll(`href="/fr/apps/${game}.html"`, `href="/apps/${game}.html"`);
  html = html.replace('class="ac31-gamebar-brand" href="/fr.html"', 'class="ac31-gamebar-brand" href="/"');
  html = html.replace(/href="[^"]*" data-href-en="([^"]*)"/g, 'href="$1" data-href-en="$1"');
  for (const [from, to] of FIXED) html = html.replaceAll(from, to);

  // 5. JSON-LD : langue, adresses, description et FAQ anglaises.
  html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
    const data = JSON.parse(json);
    for (const node of data['@graph'] ?? [data]) {
      if (node.inLanguage) node.inLanguage = 'en';
      if (node.url === fr) node.url = enUrl;
      if (node['@id']?.startsWith(fr)) node['@id'] = node['@id'].replace(fr, enUrl);
      if (node.description) node.description = meta.jsonDescription;
      if (node.isBasedOn?.url) node.isBasedOn.url = node.isBasedOn.url.replace(`${SITE}/fr/apps/`, `${SITE}/apps/`);
      if (node['@type'] === 'BreadcrumbList') {
        for (const item of node.itemListElement) {
          item.item = item.item
            .replace(`${SITE}/fr.html`, `${SITE}/`)
            .replace(`${SITE}/fr/apps/`, `${SITE}/apps/`)
            .replace(fr, enUrl);
        }
      }
      if (node['@type'] === 'FAQPage') {
        node.mainEntity = node.mainEntity.map((entry, i) => ({
          ...entry,
          name: en[`seo.q${i + 1}`] ?? entry.name,
          acceptedAnswer: { ...entry.acceptedAnswer, text: en[`seo.a${i + 1}`] ?? entry.acceptedAnswer.text },
        }));
      }
    }
    return `${open}\n${JSON.stringify(data, null, 2).replace(/</g, '\\u003c')}\n  ${close}`;
  });

  const banner = '<!-- Écrit par scripts/build-play-locales.mjs depuis index.html : ne pas modifier à la main. -->\n';
  return html.replace(/^<!doctype html>\n?/i, (doctype) => `${doctype}${banner}`);
}

let stale = 0;
for (const game of Object.keys(GAMES)) {
  const target = new URL(`${game}/en.html`, ROOT);
  const html = await build(game);
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (check) {
    if (current !== html) {
      console.error(`✗ public/play/${game}/en.html est périmé — lancer node scripts/build-play-locales.mjs`);
      stale++;
    }
    continue;
  }
  writeFileSync(target, html);
  // Repérage des restes de français : accents dans le texte visible.
  const leftovers = html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /[àâçéèêëîïôûùœ]/i.test(line.replace(/Mêliz/g, '')));
  console.log(`✓ public/play/${game}/en.html${leftovers.length ? ` — ${leftovers.length} ligne(s) encore accentuée(s) :` : ''}`);
  for (const line of leftovers.slice(0, 12)) console.log(`    ${line.slice(0, 110)}`);
}
if (check) {
  if (stale) process.exit(1);
  console.log('✓ versions anglaises des jeux web à jour');
}
