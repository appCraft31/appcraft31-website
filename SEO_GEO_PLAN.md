# SEO & GEO d'appcraft31.app — audit et plan d'action

*Audit du 4 décembre 2026, sur le code (branche `feat/seo-geo-audit`, partie de `main` 6783d81) et sur le site en ligne. Budget : 0 €.*

L'objectif n'est pas de manipuler les réponses des moteurs ni des IA. Il s'agit de faire d'AppCraft31 une source **exacte, identifiable et utile** sur les jeux mobiles de réflexion : des pages qui répondent à de vraies questions, avec des faits vérifiables dans le code des apps.

> **Rien n'est publié.** Toutes les corrections sont locales, sur la branche `feat/seo-geo-audit`, non commitées (règle du dépôt : pas de commit sans demande explicite). La mise en production attend ta validation.

---

## 1. Résumé

| | État |
|---|---|
| Accès des robots (Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot) | ✅ 200 pour tous, contenu identique, aucun blocage CDN ni pare-feu |
| Rendu sans JavaScript | ✅ pages Next pré-rendues · ❌ versions anglaises des jeux web (corrigé) |
| Langues et hreflang | ❌ ~101 pages en anglais déclarées en ja/ko/es/de (corrigé) |
| Données structurées | 🟡 bonnes bases ; il manquait les `@id`, les faits store et les images raster (corrigé en partie) |
| `llms.txt` | ❌ périmé depuis la bascule vers l'anglais (remplacé par une version générée) |
| Performance mobile | 🟡 pages produit 95/100, **accueil 53/100** (LCP 5,4 s, TBT 1,4 s) |
| Contenus pour les requêtes informationnelles | ❌ aucun guide (3 guides × 2 langues ajoutés) |
| Mesure des sources IA | ❌ seules les campagnes UTM étaient comptées (étendu aux moteurs et aux IA) |
| Autorité hors site | ❌ quasi nulle : pas de Wikidata, pas de mention tierce, pas de fondateur nommé |

Les trois leviers les plus rentables à 0 € : **(1)** déployer les corrections de cette branche, **(2)** brancher Bing Webmaster Tools et Search Console (ChatGPT Search et Copilot s'appuient sur l'index Bing), **(3)** poursuivre les guides et les grilles imprimables, où le studio a un actif que les concurrents n'ont pas : de vrais générateurs et solveurs.

---

## 2. Audit initial, point par point

Méthode : lecture du code et du HTML produit (`out/`, 426 pages), requêtes HTTP sur le site en ligne avec les user-agents des robots, Lighthouse 12.8 en mobile sur un Mac (données de laboratoire : l'API PageSpeed avait épuisé son quota du jour, il n'y a donc pas de données terrain CrUX), relevé de l'API iTunes Lookup pour les 29 apps de l'App Store, lecture des sources Unity des apps.

| Point demandé | Constat | Preuve |
|---|---|---|
| robots.txt | `User-agent: * / Allow: /` : tout est ouvert, GPTBot compris. | `public/robots.txt` |
| sitemap.xml | Généré depuis le registre, 67 URLs avec leurs alternates, toutes en 200. Il déclarait aussi les pages en langue de repli et `?lang=en` pour les jeux web. | `src/app/(en)/sitemap.ts`, `curl` |
| OAI-SearchBot | Autorisé : 200 et 99 840 octets sur `/apps/binero.html`, comme les autres robots. | `curl -A "…OAI-SearchBot/1.3…"` |
| CDN et pare-feu | Vercel ne filtre aucun robot : réponse 200 pour les 7 user-agents testés. | idem |
| Indexabilité | 412 pages indexables sur 426. `noindex` réservé à l'outil interne et au 404. | `out/`, `src/lib/metadata.ts` |
| Canonical | Présent partout, mais auto-référent sur les pages en langue de repli (contenu anglais). | `out/ja/apps/binero.html` |
| hreflang et `lang` | Tables réciproques, mais 6 langues annoncées pour des pages rédigées en 2. Sur 30 produits, 4 ont un texte complet en ja/ko/es/de (Capsule Collector, Elastic Hero, Vroomics, Zellige), Ding en es/de et Shizuku en ja. | `src/lib/app-copy.ts`, `pageCopy` de chaque app |
| Codes HTTP et redirections | 308 propres pour `/en/…`, `/tengo.html`, `/fr`. `/apps/binero` (sans `.html`) → 404 attendu. `/play/binero` (sans barre finale) → 200, puis redirection en JavaScript. | `curl -w "%{http_code} %{redirect_url}"` |
| Titles et descriptions | Aucun manquant. 76 titres > 60 caractères, 128 descriptions > 160 (troncature, sans gravité). 36 groupes de titres identiques : ce sont les pages de repli, désormais canonicalisées. | script d'analyse de `out/` |
| H1/H2/H3 | Un H1 par page partout. Hiérarchie correcte. | `check:seo` |
| JSON-LD | `Organization`, `WebSite`, `ItemList`, `GameApplication`/`MobileApplication`, `FAQPage` et `BreadcrumbList`, sans `aggregateRating` (c'est voulu, et juste). Il manquait les `@id`, l'iOS minimum, la classification d'âge et `isAccessibleForFree`, et 14 apps avaient une image SVG, refusée par Google. | `src/lib/jsonld.ts` |
| Core Web Vitals (labo, mobile) | Accueil : performance 53, LCP 5,4 s, TBT 1 420 ms, CLS 0, 1,2 Mo. Page Binero : 95 (LCP 2,9 s). Jeu Binero : 98. Le thread principal de l'accueil passe 2,8 s en « Other » : animations CSS et DOM de 236 Ko. | Lighthouse, JSON dans le dossier scratchpad |
| Liens internes et pages orphelines | L'accueil ne lie **aucun** jeu jouable en ligne. Pages orphelines indexables : `/pixelcraft/event/`, `/randompix/event/`, `/tengo/event/` (« tenGO 3.0 », alors que la version en ligne est la 4.0.1). Les pages produit liaient le jeu web sans barre finale (`<Link>` la retirait). | `grep` sur `out/` |
| Contenu sans JavaScript | Les pages Next le sont, et les révélations au défilement restent visibles sans JS (`html:not(.js) .reveal`). Les jeux web servaient en revanche du **français statique** à l'adresse anglaise `?lang=en`, avec un canonical vers la page française. | `curl …/play/binero/?lang=en` |
| Search Console et Bing Webmaster Tools | Aucune balise ni fichier de vérification dans le dépôt (vérification DNS possible). Pas d'IndexNow. **À confirmer de ton côté.** | `grep google-site-verification\|msvalidate` |
| Cohérence site / stores | Plusieurs écarts, voir le § 3.3. | API iTunes Lookup |
| Cohérence des traductions | Pages de repli (voir plus haut). Les textes alternatifs des captures sont en français sur toutes les langues (`alt` du registre). `AGENTS.md` décrit encore le français comme langue par défaut. | `src/lib/apps.ts`, `AGENTS.md` |

Une autre session (audit GEO, PR #33, branche `feat/geo-accueil-vercel`) a travaillé en parallèle sur `vercel.json` (en-têtes de sécurité, cache long de `/_next/static`) et sur le H1 et le « About » de l'accueil. Son rapport `GEO-AUDIT-REPORT.md` (score GEO de 54/100) recoupe celui-ci ; ses constats sont repris ci-dessous quand ils ne sont pas déjà traités.

---

## 3. Problèmes détectés, avec preuves

Statuts : ✅ corrigé sur la branche · 🟡 en partie · ⏳ à faire · 👤 décision ou accès de ta part.

### 3.1 Technique

| # | Problème | Preuve | Statut |
|---|---|---|---|
| T1 | ~101 pages produit en anglais sous `/ja/`, `/ko/`, `/es/`, `/de/`, auto-canoniques et annoncées dans le hreflang : contenu dupliqué et signaux de langue faux. | `out/ja/apps/binero.html` : `<html lang="ja">`, H1 « Logic in black and white. », canonical vers elle-même. | ✅ canonical vers la langue réellement rédigée, hreflang et sitemap limités aux langues écrites (`appLangs`, `writtenAlternates`) |
| T2 | `llms.txt` écrit à la main et périmé : il annonçait les pages françaises sans préfixe et l'anglais sous `/en/`. | `public/llms.txt` | ✅ remplacé par `/llms.txt` et `/llms-full.txt`, générés depuis le registre (`src/lib/llms.ts`) |
| T3 | Jeux web : version anglaise seulement en JavaScript, invisible pour OAI-SearchBot et PerplexityBot. | `curl …/play/binero/?lang=en` → `<html lang="fr">`, canonical vers la page française | ✅ `public/play/<jeu>/en.html` statique (`scripts/build-play-locales.mjs`, contrôlé par `check:play`) ; `?lang=en` redirige vers elle |
| T4 | Lien produit → jeu web sans barre finale, qui ajoute une redirection en JavaScript avant le chargement. | `href="/play/binero"` dans `out/apps/binero.html` | ✅ `<a>` au lieu de `<Link>` |
| T5 | Liens des jeux web vers `/apps/<jeu>.html`, devenu anglais le 04/12, depuis une page française. Fil d'Ariane JSON-LD idem. | `public/play/*/index.html` | ✅ liens et JSON-LD vers `/fr/…`, localisés en JavaScript selon la langue du jeu |
| T6 | Images SVG dans le JSON-LD de 14 apps, refusées par Google pour les résultats enrichis. | `"image": ".../icons/binero.svg"` | ✅ image de partage, ou à défaut première capture WebP |
| T7 | Apps du JSON-LD sans `@id`, ni iOS minimum, classification ou `isAccessibleForFree`. | `src/lib/jsonld.ts` | ✅ `@id` stable (`…/apps/<slug>.html#app`), `softwareRequirements`, `contentRating`, `availableOnDevice`, `genre` |
| T8 | Accueil lent sur mobile : LCP 5,4 s, TBT 1,4 s, 236 Ko de HTML dont ~145 Ko de données React, CSS global de 190 Ko avec les polices japonaises. | Lighthouse ; rapport GEO § 16 | ⏳ voir § 4 (B3) |
| T9 | Pages d'événement orphelines et périmées, mais indexables. | `/tengo/event/` titre « tenGO 3.0 » | ⏳ `noindex` ou suppression |
| T10 | Aucun lien de l'accueil vers les jeux jouables et les guides. | `grep play/ out/index.html` → 0 | 🟡 colonne « Jouer en ligne · Guides » ajoutée au pied de page de toutes les pages ; bloc d'accueil à faire (après fusion de la PR #33, qui modifie `HomePage.tsx`) |
| T11 | Pas de vérification Bing ni d'IndexNow ; Search Console non vérifiable depuis le dépôt. | `grep` | 👤 |
| T12 | `www.appcraft31.app` redirige en 307 au lieu de 308. | rapport GEO § 21 | 👤 réglage du domaine dans Vercel |
| T13 | `AGENTS.md` décrit l'ancien routage (français sans préfixe). | `AGENTS.md` | ⏳ |

### 3.2 Contenu et exactitude

| # | Problème | Preuve | Statut |
|---|---|---|---|
| C1 | **Zellige web affirmait « la même grille du jour que dans l'app »** (12×12 Expert). Or l'app Unity actuelle génère une grille du jour **9×9 niveau Moyen**. Le portage web reproduit l'ancien moteur Dart (Flutter, archivé), comme le confirme `check:zellige` (« 43/43 grilles identiques au moteur Dart »). | `Zellige/unity/Assets/Zellige/Scripts/Core/Models/Difficulty.cs:181` : `Daily = new(9, 9, 0.26, …)` ; `public/play/zellige/js/engine.js` : `DAILY_DIFFICULTY` 12×12 | ✅ affirmation retirée (meta, textes fr et en, JSON-LD) · 👤 aligner le moteur web sur l'app ? |
| C2 | Binero web dit « la même grille que dans l'app » : **vrai** (le générateur Unity est un portage bit à bit du même SplitMix64 et de la même graine). | `binero_Unity/…/Core/Random.cs`, `PuzzleGenerator.DailySeed` | ✅ vérifié, rien à changer |
| C3 | Textes alternatifs des captures en français sur les pages anglaises et autres. | `alt` dans `src/lib/apps.ts` | ⏳ `alt` par langue dans le registre |
| C4 | Binero : « a daily puzzle » sur l'accueil, « 3 daily challenges » sur sa page ; EcoPompe dit « Real-time » alors que les prix sont rafraîchis toutes les 30 minutes ou plus ; « AppCraft 31 » et « AppCraft31 » cohabitent. | rapport GEO § 17 | ⏳ |
| C5 | Aucune personne identifiée derrière le studio (« I design and build mobile apps solo », sans nom), ni `founder` ou `foundingDate`. | rapport GEO § 4 | 👤 accepter ou non de nommer le fondateur |

### 3.3 Cohérence site / stores

Relevé iTunes Lookup du 04/12/2026, désormais conservé dans `src/content/store-versions.json` (`npm run update:versions`).

| App | Site | Fiche App Store | Action |
|---|---|---|---|
| Talon | « en 13 langues » | anglais seul | ajouter `CFBundleLocalizations` à l'Info.plist du build Unity |
| Vroomics | « en 15 langues » | anglais seul | idem (export Godot) |
| Mots Fléchés | jeu en français | **anglais seul** | idem : un jeu français affiché « anglais » sur l'App Store |
| PixelCraft, randompix | — | une seule langue | à vérifier dans le code |
| Zellige | 21 langues | 20 | normal : zh-Hans et zh-Hant ne font qu'un « ZH » dans l'API |

Les jeux Unity et Godot n'annoncent que leur langue de développement tant que l'Info.plist ne déclare pas `CFBundleLocalizations`. Au-delà de l'incohérence, c'est un frein à la conversion sur les vitrines étrangères. Ce correctif relève des projets d'apps, pas du site. La fiche technique du site n'affiche donc **pas** les langues de la fiche store : elle montre le nombre de langues vérifié dans le code, pour les seules apps contrôlées.

---

## 4. Actions classées par impact et effort

| | Effort faible | Effort moyen | Effort élevé |
|---|---|---|---|
| **Impact fort** | **A1** Déployer cette branche · **A2** Bing Webmaster Tools (import depuis Search Console) + sitemap · **A3** Search Console : sitemap, inspection des guides et des `en.html` · **A4** `CFBundleLocalizations` (Talon, Vroomics, Mots Fléchés) | **B1** Guides suivants (§ 5) · **B2** Bloc « Jouer en ligne » sur l'accueil · **B3** Accueil plus léger (images en `fetchpriority`, polices CJK hors du CSS global, moins de données React) | **C1** Traduire les pages produit en ja/ko/es/de, en commençant par les apps les plus téléchargées dans ces pays · **C2** Entité de marque : Wikidata, fondateur nommé, page « À propos » |
| **Impact moyen** | **A5** IndexNow (clé dans `public/`, envoi après déploiement) · **A6** `noindex` sur les pages d'événement · **A7** `alt` par langue | **B4** Tectonic à imprimer (le moteur sait générer des grilles à solution unique) · **B5** Aligner le moteur web de Zellige sur l'app · **B6** Notes de version visibles sur les pages produit | **C3** Versions web jouables de tenGO et de Contrée (démo) |
| **Impact faible** | **A8** Raccourcir les titres > 60 caractères · **A9** Mettre à jour `AGENTS.md` | **B7** Descriptions > 160 caractères | — |

---

## 5. Stratégie de contenu

Principe : une page par intention réelle, construite sur un actif existant (jeu jouable, générateur, solveur, règles vérifiées dans le code), en français et en anglais seulement tant qu'un traducteur ne relit pas les autres langues. Pas de génération de masse.

| Intention | Page cible | Actif réutilisé | Statut |
|---|---|---|---|
| **Takuzu gratuit en ligne** | `/play/binero/` (fr), `/play/binero/en.html` (en) | jeu web existant | ✅ page anglaise statique |
| **Règles du Takuzu** | `/fr/guides/regles-du-takuzu.html`, `/guides/takuzu-rules.html` | règles et techniques ; 6 exemples dessinés en HTML, contrôlés par `check:guides` | ✅ |
| **Takuzu à imprimer** | `/fr/guides/takuzu-a-imprimer.html`, `/guides/printable-takuzu.html` | moteur de Binero : 4 grilles 8×8 et leurs solutions dans le HTML, puis générateur 6×6 à 14×14 dans le navigateur, mise en page d'impression A4 | ✅ |
| **Tectonic et Suguru** | `/fr/guides/regles-tectonic-suguru.html`, `/guides/tectonic-suguru-rules.html` | règles vérifiées dans le moteur (`MAX_REGION = 5`, voisinage à 8 cases) | ✅ · ⏳ Tectonic à imprimer |
| Alternatives au Sudoku | `/fr/guides/alternatives-au-sudoku.html` | comparatif factuel : Takuzu, Tectonic, Kakuro (Zenkuro), Star Battle (Tinta), variantes de sudoku (Le Sudoku du jour), avec règles en une phrase et liens jouables | ⏳ 30 jours |
| Jeux de calcul mental (tenGO) | `/fr/guides/faire-10-calcul-mental.html` | les décompositions de 10 du carnet de tenGO (« 41 façons de faire 10 », à vérifier dans le code avant de l'écrire), exercice interactif | ⏳ 30 jours |
| Jeux de logique hors ligne | `/fr/guides/jeux-de-logique-hors-ligne.html` | tableau tiré de la fiche technique (`offline`) : la page se met à jour avec le registre | ⏳ 60 jours, une fois `app-facts.ts` complété |
| Jeux de réflexion pour adultes et seniors | même famille de page, angle « lisibilité, sans chrono, sans compte » | faits du registre (thème sombre, taille de grille, absence de chrono) | ⏳ 60 jours, uniquement avec des faits vérifiés |
| Règles de la belote contrée | `/fr/guides/regles-belote-contree.html` | règles déjà implémentées dans Contrée (annonces 80 à 160, capot 250, contre ×2, surcontre ×4, belote-rebelote +20, dix de der) | ⏳ 30 jours |
| Jeux de soirée entre amis | page randompix enrichie (2 à 10 joueurs, code à 6 chiffres) | — | ⏳ 90 jours |
| Jeux relaxants | Fioles & Poisons, PixelCraft, Glowmi : sélection factuelle (sans chrono, hors ligne) | registre | ⏳ 90 jours |
| Animaux virtuels | page Glowmi enrichie (24 espèces, 8 mini-jeux) + guide « s'occuper de son Glowmi » | contenu de l'app | ⏳ 90 jours |

**Fiche technique standard** (`src/components/marketing/AppFacts.tsx`) : sur chaque page produit, dans les 6 langues, elle affiche genre, plateformes, prix, publicité, achats intégrés, hors ligne, inscription, langues, version iOS et date, iOS minimum, classification d'âge et liens de téléchargement. Chaque ligne a une source :

- le registre, contrôlé par `check:claims` contre l'audit du code ;
- le relevé App Store ;
- `src/content/app-facts.ts`, renseigné seulement pour Binero, Zellige et tenGO, avec le chemin de vérification dans le code.

Une case sans source n'est pas affichée. **À compléter app par app**, toujours en vérifiant dans le code.

---

## 6. Architecture du maillage interne

```
Accueil ─┬─ pages produit (/apps/<slug>.html) ──┬─ fiche technique → stores, jeu web
         │                                        ├─ « Guides et grilles à imprimer » → guides de l'app
         │                                        └─ politique de confidentialité
         └─ (à faire) bloc « Jouer en ligne »

Pied de page de TOUTES les pages : produits · confidentialité · Jouer en ligne · Guides · langues

Jeu web (/play/<jeu>/) ── « En savoir plus » → page produit (dans la langue du jeu)
                       └─ liens vers les guides du jeu

Guide ── jouer à la grille du jour → jeu web
      ├─ badges stores + « Découvrir l'app » → page produit
      ├─ « À lire aussi » → autres guides
      └─ fil d'Ariane : Accueil › App › Guide (BreadcrumbList)
```

Règles :

- chaque nouvelle page reçoit au moins trois liens entrants (page produit, pied de page, guide voisin) ;
- les ancres décrivent la cible (« Règles du Takuzu », jamais « cliquez ici ») ;
- le JSON-LD relie le guide à l'app par `about` → `@id`.

---

## 7. Référencement international

- **Langues réelles d'abord.** Une URL n'entre dans le hreflang que si son texte existe dans cette langue. C'est fait pour les pages produit et les guides ; les accueils traduits et les politiques de confidentialité le sont déjà dans les 6 langues.
- **Ordre de traduction proposé :** les apps les mieux classées dans un pays donné, d'après la plateforme ASO (`market_country_gap`) et ASC. Par exemple, Zellige et tenGO en allemand et en espagnol, Glowmi en japonais et en coréen. Traduction relue par un natif ou par un second modèle contradictoire ; jamais publiée sans relecture.
- **Jeux web :** fr et en statiques. Ajouter une langue = ajouter ses chaînes dans `strings.js`, puis étendre `build-play-locales.mjs`.
- **Fiches stores :** corriger `CFBundleLocalizations` (§ 3.3), sans quoi l'App Store affiche « anglais » à un joueur japonais même quand le jeu est traduit.
- **x-default** : l'anglais, conformément à `DEFAULT_LANG`.

---

## 8. Mesure des résultats

### 8.1 Dispositif retenu : Vercel Web Analytics (déjà en place), pas GA4 pour l'instant

Le site ne pose aucun cookie : c'est un argument de toutes ses politiques de confidentialité. GA4 dépose des cookies d'identification et exige, en France, un bandeau de consentement (CNIL), à moins de le limiter au mode sans consentement, qui perd l'essentiel des données. **Je recommande donc de rester sur Vercel Web Analytics**, déjà branché sur toutes les pages, et de l'enrichir. C'est ce que fait cette branche.

| Mesure | Comment | Où la lire |
|---|---|---|
| Visites par source | `campaign.js` classe le référent : `chatgpt.com` (ChatGPT pose aussi `utm_source=chatgpt.com`), `perplexity.ai`, `copilot`, `gemini`, `claude.ai`, `ai-other`, `google`, `bing`, `duckduckgo`, `search-other`, `referral`. Page virtuelle `/from/<source>/<page>`. | Vercel › Pages (filtre `/from/`) et Referrers |
| Parties web commencées et terminées | `play-track.js` : événements `play_start` et `play_complete`, plus page virtuelle `/play-event/<étape>/<jeu>/<source>` | Vercel › Pages (filtre `/play-event/`) ; Events sur l'offre Pro |
| Clics vers les stores | `store_click` + `/go/<store>/<app>/<source>` (existant) | Vercel › Pages (filtre `/go/`) |
| Téléchargements attribuables | Lien App Store réécrit avec `ct=ai_<source>`, `seo_<source>`, `bio_<source>` ou `site` ; lien Play avec `referrer=utm_source=<source>&utm_medium=ai\|organic\|social\|website` | App Store Connect › Analytics › Campagnes ; Play Console › Acquisition |
| Impressions et clics organiques | Search Console, Bing Webmaster Tools | 👤 à brancher |
| Grilles à imprimer générées | `printable_generate` | Vercel › Events |

Si tu tiens à GA4 malgré tout : il faut un identifiant de mesure, le Consent Mode v2 refusé par défaut et un bandeau. `play-track.js` et `campaign.js` sont faits pour qu'on y ajoute un appel `gtag` au même endroit que `va`, sans rien toucher d'autre.

### 8.2 Distinguer citations, trafic et conversions

| Niveau | Question | Source |
|---|---|---|
| **Citation** | L'IA nomme-t-elle l'app ou lie-t-elle appcraft31.app ? | questions de référence (§ 8.3), relevé manuel mensuel |
| **Trafic** | Combien de visites viennent de chaque IA ou moteur ? | `/from/<source>/…`, Referrers, Search Console, Bing WMT |
| **Engagement** | Combien de parties web commencées et terminées, de grilles imprimées ? | `/play-event/…`, `printable_generate` |
| **Conversion** | Clics vers les stores, puis téléchargements attribués | `/go/…`, campagnes ASC (`ct`), referrer Play |

### 8.3 Questions de référence

À poser chaque mois, en navigation privée, dans ChatGPT (recherche activée), Perplexity, Gemini, Copilot et Google (AI Overviews). Noter pour chacune :

- citée (lien appcraft31.app ou store) ;
- mentionnée (nom sans lien) ;
- recommandée (en tête) ;
- exactitude des faits (prix, publicité, plateformes) ;
- page citée.

| # | Langue | Question | Page attendue |
|---|---|---|---|
| 1 | fr | Où jouer au Takuzu gratuitement en ligne ? | `/play/binero/` |
| 2 | fr | Quelles sont les règles du Takuzu ? | `/fr/guides/regles-du-takuzu.html` |
| 3 | fr | Takuzu à imprimer avec solutions | `/fr/guides/takuzu-a-imprimer.html` |
| 4 | fr | Quelle différence entre Takuzu, Binairo et Binero ? | guide Takuzu |
| 5 | fr | Une bonne appli de Takuzu sans compte sur iPhone ? | `/fr/apps/binero.html` |
| 6 | fr | Règles du Suguru / du Tectonic | `/fr/guides/regles-tectonic-suguru.html` |
| 7 | fr | Jouer au Tectonic en ligne gratuitement | `/play/zellige/` |
| 8 | fr | Quels jeux pour changer du Sudoku ? | (guide à venir) |
| 9 | fr | Jeux de logique jouables hors ligne sur Android | Binero, Zellige, tenGO |
| 10 | fr | Jeu de calcul mental pour adultes sur téléphone | `/fr/apps/tengo.html` |
| 11 | fr | Application de belote contrée contre l'ordinateur sur iPhone | `/fr/apps/contree.html` |
| 12 | fr | Règles de la belote contrée, annonces et capot | (guide à venir) |
| 13 | fr | Jeu de soirée entre amis avec les photos du téléphone | `/fr/apps/randompix.html` |
| 14 | fr | Animal virtuel gratuit sur iPhone | `/fr/apps/glowmi.html` |
| 15 | fr | Jeu relaxant de tri de couleurs sans chrono | `/fr/apps/fioleetpoison.html` |
| 16 | en | Play Takuzu online free | `/play/binero/en.html` |
| 17 | en | Printable Takuzu puzzles with answers | `/guides/printable-takuzu.html` |
| 18 | en | Suguru rules explained | `/guides/tectonic-suguru-rules.html` |
| 19 | en | Best Tectonic puzzle app for iPhone and Android | `/apps/zellige.html` |
| 20 | en | Mental math game where numbers add up to 10 | `/apps/tengo.html` |
| 21 | en | Kakuro app with unique solutions, offline | `/apps/zenkuro.html` |
| 22 | en | Solitaire app where every deal is winnable | `/apps/talon.html` |
| 23 | en | Who is AppCraft31? | accueil, `llms.txt` |
| 24 | en | Is Binero free? Does it have ads? | fiche technique Binero |

Garder les réponses brutes (capture et date) : l'évolution compte plus que le chiffre d'un mois.

### 8.4 Indicateurs de suivi

| Indicateur | Point de départ | Objectif à 90 jours |
|---|---|---|
| Pages indexées (Search Console / Bing) | inconnu 👤 | toutes les URLs du sitemap |
| Clics organiques / mois (Google + Bing) | inconnu 👤 | à fixer après 30 jours de données |
| Visites `/from/<IA>` / mois | 0 mesuré (pas suivi avant) | une tendance établie |
| Questions de référence où une app est citée | à relever (mois 0) | +5 |
| `play_start` / mois et taux `play_complete` | 0 mesuré | une tendance établie |
| Clics stores depuis `ai_*` et `seo_*` | 0 mesuré | une tendance établie |
| Performance mobile de l'accueil (Lighthouse) | 53 | ≥ 80 |

---

## 9. Feuille de route

### 30 jours

1. Relire la branche, puis **déployer** (A1). Ensuite : `npm run check:live`, test des résultats enrichis sur 3 pages et validation du sitemap.
2. Search Console : soumettre le sitemap, demander l'indexation des 6 guides et des 3 `en.html` (A3).
3. Bing Webmaster Tools : import depuis Search Console, sitemap, puis IndexNow (A2, A5).
4. `CFBundleLocalizations` dans Talon, Vroomics et Mots Fléchés, au prochain build (A4).
5. Premier relevé des 24 questions de référence (mois 0).
6. Guides « Règles de la belote contrée », « Alternatives au Sudoku » et « Faire 10 : calcul mental » (B1).
7. `noindex` sur les pages d'événement (A6) ; mise à jour d'`AGENTS.md` (A9).

### 60 jours

1. Accueil : bloc « Jouer en ligne », image LCP prioritaire, polices CJK sorties du CSS global, objectif Lighthouse ≥ 80 (B2, B3).
2. « Tectonic à imprimer » (B4) ; décision sur l'alignement du moteur Zellige web (B5).
3. Compléter `app-facts.ts` pour toutes les apps (vérification dans le code), puis page « Jeux de logique hors ligne ».
4. `alt` par langue (A7) ; incohérences C4.
5. Entité de marque : fiche Wikidata « AppCraft31 » (studio, Toulouse, site, fiches développeur), si tu acceptes de nommer le fondateur (C2).

### 90 jours

1. Traductions ja, ko, es et de des pages produit prioritaires selon la plateforme ASO (C1).
2. Pages « jeux relaxants », « animaux virtuels », « jeux de soirée » à partir des faits du registre.
3. Bilan : relevé des questions à 3 mois, trafic par source, conversions par campagne ASC et Play. Arbitrage des guides suivants selon ce qui est cité.

---

## 10. Ce qui a été fait sur la branche `feat/seo-geo-audit`

| Domaine | Fichiers |
|---|---|
| hreflang et canonical des pages de repli | `src/lib/app-copy.ts` (`appLangs`), `src/lib/metadata.ts` (`writtenAlternates`, `guideMetadata`), `src/app/(en)/sitemap.ts` |
| Fiche technique standard | `src/components/marketing/AppFacts.tsx`, `src/content/app-facts.ts`, `src/lib/store-versions.ts`, `scripts/update-store-versions.mjs` (prix, iOS minimum, iPad, classification, langues de la fiche), `src/content/store-versions.json` |
| JSON-LD | `src/lib/jsonld.ts` : `@id`, `availableOnDevice`, `genre`, `softwareRequirements`, `contentRating`, `isAccessibleForFree`, image raster, `Article` et `FAQPage` des guides |
| Guides | `src/lib/guides.ts`, `src/content/guides/{takuzu,tectonic}.ts`, `src/components/guides/*`, routes `src/app/(en)/guides/[guide]` et `src/app/(intl)/[lang]/guides/[guide]`, `scripts/check-guides.mjs` |
| `llms.txt` | `src/lib/llms.ts`, `src/app/(en)/llms.txt/route.ts`, `src/app/(en)/llms-full.txt/route.ts` (suppression de `public/llms.txt`) |
| Jeux web | `scripts/build-play-locales.mjs`, `public/play/*/en.html`, `public/play/*/index.html` (liens fr, hreflang, redirection `?lang=en`, liens vers les guides), `public/play/*/js/{main,strings}.js`, `src/lib/play.ts` (`playUrls`) |
| Mesure | `public/assets/campaign.js` (sources IA et moteurs, `ct` et referrer Play par famille), `public/assets/play-track.js` |
| Maillage | `src/components/site/Footer.tsx` (colonne « Jouer en ligne · Guides »), `src/components/marketing/GuideLinks.tsx`, `StoreLinks.tsx` |
| Exactitude | `public/play/zellige/*` : affirmation « même grille que l'app » retirée (C1) |
| robots.txt | OAI-SearchBot autorisé explicitement ; règle générale inchangée (GPTBot y reste soumis, comme avant) |
| Contrôles | `npm run verify` passe (avec `check:play` et `check:guides` ajoutés) ; `check:clickable` passe sur le site servi |

## 11. Décisions qui te reviennent

1. Valider puis déployer la branche (et la PR #33 de l'autre session, qui touche des fichiers distincts).
2. Accès à Search Console et Bing Webmaster Tools (vérification, sitemap).
3. GA4 : rester sur Vercel Analytics sans cookie (recommandé) ou ajouter GA4 avec un bandeau de consentement.
4. Nommer ou non le fondateur (Organization `founder`, page « À propos », Wikidata).
5. Zellige web : garder la grille 12×12 Expert propre au site, ou porter le générateur Unity pour proposer vraiment la grille de l'app.
