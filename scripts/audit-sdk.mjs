#!/usr/bin/env node
/**
 * Audit des SDK réellement présents dans chaque app.
 *
 * Les politiques de confidentialité du site décrivent ce que les apps font de
 * vos données. Écrire « pas de publicité » sur une app qui charge AdMob, c'est
 * une déclaration fausse dans un document juridique — et un motif de refus au
 * store. Ce script va donc lire le code, plutôt que de se fier au souvenir.
 *
 * Usage : node scripts/audit-sdk.mjs [--json]
 */

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join } from 'node:path';

const PROJECTS = join(homedir(), 'StudioProjects');

/**
 * slug du site → dossier du projet, relatif à `~/StudioProjects` ou absolu
 * quand le projet vit ailleurs (Elastic Hero est sur le disque Appcraft).
 */
const SOURCES = {
  // Ghost Hunt (Unity 6), encore dans le dossier des projets en cours.
  ghosthunt: join('En_developpement', 'GhostHunt'),
  trefonds: join('En_developpement', 'Trefonds'),
  // Rangement de ~/StudioProjects par distribution (novembre 2026) :
  // `AppStore/` (iOS seul), `Multistore/` (iOS et Android), `PlayStore/`,
  // `En_developpement/`. tenGO, Binero et Zellige y sont des projets Unity.
  // Fioles & Poisons (jeu Godot 4.7), en vente sur l'App Store depuis novembre 2026.
  fioleetpoison: join('Multistore', 'FioleEtPoisons'),
  // La 1.1 en ligne est la version Godot ; la 2.0 Unity d'AppStore/vroomics n'est pas publiée.
  vroomics: join('Archives', 'Vroomics', 'godot'),
  perfectdemolition: join('AppStore', 'PerfectDemolition'),
  capsulecollector: join('Multistore', 'Capsule_collector'),
  elastichero: join('AppStore', 'Elastic_Hero'),
  // Ding! 2.0 (Unity, dépôt `ding-unity`) ; la 1.0 Flutter est dans Archives/Ding/flutter.
  ding: join('Multistore', 'ding_Unity'),
  // Glowmi 3.x : le jeu Unity, embarqué sur iOS par l'app hôte d'AppStore/Glowmi.
  glowmi: join('Multistore', 'Glowmi', 'unity'),
  zellige: join('Multistore', 'Zellige'),
  pixelcraft: join('Multistore', 'pixel_art'),
  remindo: join('Multistore', 'Remindo'),
  holdfire: join('Multistore', 'Hold_fire'),
  sudoku: join('Multistore', 'sudoku'),
  // Talon 2.0 est le portage Unity ; le dépôt Flutter (`solitaire`) est la 1.3.3, remplacée.
  talon: join('Multistore', 'Talon'),
  tinta: join('AppStore', 'Tinta'),
  binero: join('Multistore', 'binero'),
  glyphe: join('AppStore', 'glyphe'),
  // Zenkuro 2.0 (Unity, à la racine du dépôt) ; l'app Swift est dans Archives/Zenkuro.
  zenkuro: join('Multistore', 'zenkuro'),
  contree: join('AppStore', 'Contree'),
  keeply: join('AppStore', 'Keeply'),
  combo: join('AppStore', 'squareLink'),
  randompix: join('Multistore', 'randompix'),
  graviwords: join('AppStore', 'GraviWord'),
  // Orbis 3.0 (Unity) remplace l'app Swift d'AppStore/Orbis.
  orbis: join('En_developpement', 'Orbis_Unity'),
  tengo: join('Multistore', 'tenGO'),
  meliz: join('Multistore', 'meliz'),
  motfleche: join('AppStore', 'mot_fleche'),
  shizuku: join('AppStore', 'timer_café'),
  poddroid: join('PlayStore', 'poddroid'),
  ecopompe: join('Multistore', 'Ecopompe'),
};

/** Marqueurs recherchés dans le code, par catégorie. */
const MARKERS = {
  // `RewardedAd` et `InterstitialAd` seuls ne prouvent rien : ce sont aussi
  // les noms qu'une app donne à sa propre abstraction quand elle prépare une
  // régie sans en intégrer aucune. Un SDK réellement lié se nomme, lui.
  ads: 'AdMob|GADMobileAds|google_mobile_ads|GoogleMobileAds|com\\.google\\.android\\.gms\\.ads|play-services-ads|AppLovin|applovin|admob',
  // `UnityEngine.Purchasing` : Unity IAP (tenGO, Binero et Zellige en C#).
  purchases: 'in_app_purchase|StoreKit|SKProduct|Purchases\\.|RevenueCat|purchaseProduct|UnityEngine\\.Purchasing',
  // `collect.analytics.unity3d.com` : Unity Analytics en REST (Vroomics).
  analytics: 'FirebaseAnalytics|Crashlytics|Sentry|firebase_analytics|Amplitude|Mixpanel|collect\\.analytics\\.unity3d\\.com',
  // `HTTPRequest` et `PacketPeerUDP` : le réseau d'un jeu Godot (Vroomics).
  // `\bfetch` : sans la borne, `LevelGen.prefetch(` (Fioles & Poisons) comptait
  // pour une requête réseau.
  // `Firebase.Firestore` et `UnityWebRequest` : le réseau d'une app Unity
  // (les duels de tenGO passent par Firestore).
  network: 'URLSession|http\\.get|Dio\\(|dart:io.*HttpClient|\\bfetch\\(|Alamofire|HTTPRequest\\.new|PacketPeerUDP|Firebase\\.Firestore|UnityWebRequest',
  // `player-auth.services.api.unity.com` : l'authentification Unity Gaming
  // Services appelée en REST depuis le GDScript (Vroomics).
  // `Social.localUser` : Game Center vu d'Unity ; `Firebase.Auth` : la connexion
  // anonyme des duels de tenGO.
  accounts: 'GameCenter|GKLocalPlayer|SignInWithApple|FirebaseAuth|Firebase\\.Auth|GoogleSignIn|Social\\.localUser|player-auth\\.services\\.api\\.unity\\.com',
  // `update_consent_info` / `request_tracking_authorization` : UMP et ATT
  // vus du greffon godot-admob.
  consent: 'ConsentInformation|UMPConsent|ATTrackingManager|AppTrackingTransparency|update_consent_info|request_tracking_authorization',
};

/**
 * Les projets n'ont pas tous la même arborescence (Flutter `lib/`, Xcode
 * `Contree/`, `EcoPompe_iOS/`…). On balaie donc tout le projet, en écartant
 * ce qui n'est pas du code source écrit à la main.
 */
// Unity : `Library`, `Temp`, `Logs`, `obj` et `Builds` (projets Xcode et
// Gradle exportés) sont générés.
const EXCLUDED = ['build', 'DerivedData', 'Pods', 'node_modules', '.git', '.dart_tool', 'Carthage', '.godot', 'addons', 'Library', 'Temp', 'Logs', 'obj', 'Builds', 'vendor'];

function scan(projectDir, pattern) {
  try {
    const out = execFileSync(
      '/usr/bin/grep',
      [
        '-rEl',
        ...EXCLUDED.flatMap((d) => ['--exclude-dir', d]),
        // Fichiers AppleDouble (`._x.dart`) qu'un disque externe sème à côté
        // de chaque source : des métadonnées, pas du code.
        '--exclude=._*',
        '--include=*.dart',
        '--include=*.swift',
        '--include=*.kt',
        '--include=*.java',
        '--include=*.yaml',
        '--include=*.gradle',
        '--include=*.kts',
        // Unity (tenGO, Binero, Zellige) : le code C# des Assets.
        '--include=*.cs',
        '--include=*.pbxproj',
        // Godot (Perfect Demolition) : GDScript, et project.godot qui déclare
        // AdMob et sa médiation. Les greffons tiers (`addons/`) sont exclus.
        '--include=*.gd',
        '--include=*.godot',
        // export_presets.cfg : greffons activés à l'export (AdMob chez
        // Vroomics). Les .cfg des greffons restent exclus avec `addons/`.
        '--include=*.cfg',
        pattern,
        projectDir,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    );
    return out.split('\n').filter(Boolean).length;
  } catch {
    return 0; // grep sort en 1 quand il ne trouve rien
  }
}

const results = {};

for (const [slug, dir] of Object.entries(SOURCES)) {
  if (!dir) {
    results[slug] = { error: 'projet source non identifié' };
    continue;
  }
  const projectDir = isAbsolute(dir) ? dir : join(PROJECTS, dir);
  if (!existsSync(projectDir)) {
    results[slug] = { error: `dossier absent : ${dir}` };
    continue;
  }
  const hits = {};
  for (const [key, pattern] of Object.entries(MARKERS)) hits[key] = scan(projectDir, pattern);
  results[slug] = { source: dir, hits };
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(results, null, 2));
} else {
  const cols = Object.keys(MARKERS);
  console.log(`${'slug'.padEnd(12)} ${cols.map((c) => c.slice(0, 8).padEnd(9)).join('')}source`);
  console.log('─'.repeat(78));
  for (const [slug, r] of Object.entries(results)) {
    if (r.error) {
      console.log(`${slug.padEnd(12)} ⚠ ${r.error}`);
      continue;
    }
    const cells = cols.map((c) => (r.hits[c] ? `✓ ${r.hits[c]}`.padEnd(9) : '·'.padEnd(9)));
    console.log(`${slug.padEnd(12)} ${cells.join('')}${r.source}`);
  }
  console.log('\nLes chiffres sont des nombres de fichiers concernés, pas des preuves :');
  console.log('relire le code avant d\'écrire une politique de confidentialité.');
}
