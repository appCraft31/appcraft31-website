/**
 * Relève la version en ligne, la date de dernière mise à jour, le prix, les
 * langues, l'iOS minimum, la prise en charge de l'iPad et la classification
 * d'âge de chaque app sur l'App Store (API publique iTunes Lookup), et les écrit dans
 * `src/content/store-versions.json`.
 *
 * Le site est un export statique : ces données sont figées au moment où ce
 * script tourne, pas au build (un build ne doit pas dépendre du réseau).
 * À relancer après chaque sortie : `npm run update:versions`.
 *
 * Seul l'App Store est interrogé : Google Play n'offre pas d'API publique
 * équivalente. Une app uniquement sur Android n'a donc pas d'entrée, et sa
 * page n'affiche ni version ni date plutôt qu'une valeur devinée.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const registry = readFileSync(new URL('../src/lib/apps.ts', import.meta.url), 'utf8');
const entries = [...registry.matchAll(/slug: '([a-z0-9-]+)'[\s\S]*?(?=\n  \{|\n\];)/g)]
  .map(([block, slug]) => ({ slug, id: block.match(/ios: '[^']*\/id(\d+)/)?.[1] }))
  .filter((e) => e.id);

const out = {};
for (const { slug, id } of entries) {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=fr`);
  const app = (await res.json()).results?.[0];
  if (!app?.version || !app.currentVersionReleaseDate) {
    console.warn(`· ${slug} : introuvable sur l'App Store (id ${id})`);
    continue;
  }
  out[slug] = {
    version: app.version,
    updated: app.currentVersionReleaseDate.slice(0, 10),
    // Faits de la fiche, repris tels quels par la fiche technique des pages
    // produit et par le JSON-LD : rien n'y est déduit ni arrondi.
    storeName: app.trackName,
    price: app.price ?? null,
    // Attention : un jeu Unity ou Godot sans `CFBundleLocalizations` n'annonce
    // que sa langue de développement, quelles que soient ses traductions réelles.
    languages: [...new Set((app.languageCodesISO2A ?? []).map((code) => code.toLowerCase()))].sort(),
    minimumOs: app.minimumOsVersion ?? null,
    // `supportedDevices` liste l'iPad même pour une app iPhone seule (mode
    // compatibilité) : seule la mention `iosUniversal` dit qu'elle est conçue pour lui.
    ipad: (app.features ?? []).includes('iosUniversal'),
    contentRating: app.contentAdvisoryRating ?? null,
  };
  console.log(`✓ ${slug} ${app.version} (${out[slug].updated}) · ${out[slug].languages.length} langues`);
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(
  new URL('../src/content/store-versions.json', import.meta.url),
  `${JSON.stringify(sorted, null, 2)}\n`,
);
console.log(`\n${Object.keys(sorted).length} apps relevées.`);
