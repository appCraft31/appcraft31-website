#!/usr/bin/env node
/**
 * Signale à Bing (et aux autres moteurs IndexNow : Yandex, Seznam, Naver…)
 * les pages du site, sans attendre leur prochain passage.
 *
 * Pourquoi : ChatGPT Search et Copilot interrogent l'index de Bing. Une page
 * que Bing n'a pas encore vue n'existe pas pour eux.
 *
 * La clé est le fichier `public/<clé>.txt`, servi à la racine du site : c'est
 * lui qui prouve aux moteurs que l'envoi vient bien du propriétaire du domaine.
 * À lancer **après** un déploiement en production, une fois la clé en ligne.
 *
 * Usage :
 *   node scripts/indexnow.mjs                    # toutes les URLs du sitemap en ligne
 *   node scripts/indexnow.mjs /apps/tengo.html   # seulement ces chemins
 *   node scripts/indexnow.mjs --dry              # affiche sans rien envoyer
 */

import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const HOST = 'appcraft31.app';
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const paths = args.filter((a) => !a.startsWith('--'));

const keys = readdirSync(join(ROOT, 'public')).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (keys.length !== 1) {
  console.error(`✗ Une seule clé IndexNow attendue dans public/, trouvé : ${keys.length}.`);
  process.exit(1);
}
const key = keys[0].replace(/\.txt$/, '');
const keyLocation = `${SITE}/${key}.txt`;

// La clé doit être en ligne avant l'envoi, sinon les moteurs rejettent tout.
const keyRes = await fetch(keyLocation);
const served = keyRes.ok ? (await keyRes.text()).trim() : '';
if (served !== key) {
  console.error(`✗ ${keyLocation} ne sert pas la clé (HTTP ${keyRes.status}). Déployez d'abord.`);
  process.exit(1);
}

let urlList;
if (paths.length) {
  urlList = paths.map((p) => `${SITE}${p.startsWith('/') ? p : `/${p}`}`);
} else {
  // Le sitemap en ligne, pages principales et versions traduites (hreflang).
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const found = [
    ...xml.matchAll(/<loc>([^<]+)<\/loc>/g),
    ...xml.matchAll(/<xhtml:link[^>]+href="([^"]+)"/g),
  ].map((m) => m[1].replace(/&amp;/g, '&'));
  urlList = [...new Set(found)].filter((u) => u.startsWith(SITE));
}

console.log(`${urlList.length} URL(s) à signaler, clé ${keyLocation}`);
if (dry) {
  for (const u of urlList) console.log(`  ${u}`);
  process.exit(0);
}

// Une requête accepte jusqu'à 10 000 URLs : le site entier tient en une seule.
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});

// 200 : reçu ; 202 : reçu, clé en cours de vérification. Le reste est une erreur.
if (res.status === 200 || res.status === 202) {
  console.log(`✓ IndexNow a accepté l'envoi (HTTP ${res.status}).`);
} else {
  console.error(`✗ IndexNow a refusé l'envoi (HTTP ${res.status}) : ${await res.text()}`);
  process.exit(1);
}
