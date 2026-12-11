# Audit GEO : appcraft31.app

**Date :** 11 décembre 2026
**URL :** https://appcraft31.app
**Type de site :** hybride, éditeur d'apps et de jeux mobiles (studio indépendant, Toulouse)
**Pages analysées :** environ 45 pages distinctes (accueil, pages produit, politiques, guides, jeux web, pages traduites), plus les 73 URLs du sitemap et leurs 217 alternates contrôlées en statut HTTP
**Méthode :** skill `geo-audit` (geo-seo-claude), cinq analyses en parallèle : visibilité IA, plateformes, technique, contenu E-E-A-T, données structurées. Les textes ont été audités **avant** la réécriture anglaise de la branche `content/humanize-en`.

---

## Résumé

**Score GEO global : 58/100 (faible, à la limite du passable).**

Le site est techniquement bon : tout le texte est dans le HTML servi, les robots IA sont acceptés, `llms.txt` est complet et chaque page produit a une FAQ autonome avec ses données structurées. Ce qui fait tomber la note, c'est l'extérieur : aucune source tierce ne parle d'AppCraft31, aucune personne n'est identifiée derrière le studio, et le nom d'éditeur diffère entre l'App Store (« Nicolas Zanette ») et Google Play (« Appcraft31 »). Une IA à qui l'on demande « qui est AppCraft31 ? » n'a que le site pour répondre.

### Détail des notes

| Catégorie | Note | Poids | Points |
|---|---|---|---|
| Citabilité IA | 74/100 | 25 % | 18,5 |
| Autorité de marque | 12/100 | 20 % | 2,4 |
| Contenu E-E-A-T | 62/100 | 20 % | 12,4 |
| GEO technique | 86/100 | 15 % | 12,9 |
| Données structurées | 60/100 | 10 % | 6,0 |
| Optimisation plateformes | 55/100 | 10 % | 5,5 |
| **Score global** | | | **57,7 → 58/100** |

### Évolution depuis l'audit du 4 décembre 2026

Le rapport précédent reste lisible avec `git show 73969fb:GEO-AUDIT-REPORT.md`.

| Catégorie | 04/12 | 11/12 | Écart |
|---|---|---|---|
| Citabilité IA | 70 | 74 | +4 |
| Autorité de marque | 5 | 12 | +7 |
| Contenu E-E-A-T | 54 | 62 | +8 |
| GEO technique | 85 | 86 | +1 |
| Données structurées | 62 | 60 | −2 |
| Optimisation plateformes | 55 | 55 | 0 |
| **Global** | **54** | **58** | **+4** |

Les deux audits ont été faits par des agents différents : un écart de 2 à 3 points dans une catégorie peut venir de l'évaluation plutôt que du site. La baisse en données structurées vient du type `GameApplication`, relevé cette fois comme invalide.

---

## Problèmes critiques

1. **Le studio n'existe pas comme entité hors du site.** Aucun élément Wikidata ni page Wikipedia, pas de page LinkedIn (`linkedin.com/company/appcraft31` répond 404), aucun article de presse ni fil Reddit trouvé. Une recherche web sur « AppCraft31 » ne renvoie que des homonymes (AppCraftly, AppCraftify, World of Appcraft).
2. **Le nom d'éditeur n'est pas le même sur les deux stores.** App Store : « Nicolas Zanette » (développeur id1889444367) ; Google Play : « Appcraft31 ». Les apps iOS ne sont donc pas rattachées à la marque dans le catalogue que les IA consultent, et le `sameAs` de l'Organization pointe vers une page au nom d'une personne.
3. **`"@type": "GameApplication"` n'est pas un type schema.org.** C'est une valeur de `applicationCategory`. Il est déclaré sur les 25 pages de jeux, dans les six langues, ainsi que dans l'`about` des guides. Les analyseurs voient une entité de type inconnu et ne rattachent pas `operatingSystem`, `offers`, etc. Source : `src/lib/jsonld.ts` (`softwareApplication()` et `guideArticle()`). Correctif : `["MobileApplication", "VideoGame"]`.

## Priorité haute

4. **Les jeux web sont cassés sans la barre finale (vérifié sur les trois).** `/play/meliz`, `/play/binero` et `/play/zellige` répondent 200, mais chargent `js/main.js` en chemin relatif, résolu en `/play/js/main.js` (404) : la page s'affiche sans jeu. Correctif dans `vercel.json` : redirection permanente de `/play/:game(meliz|binero|zellige)` vers `/play/:game/`.
5. **Pas de page « À propos » ni d'auteur.** `/about.html` répond 404. Le lien « About » mène à trois phrases en bas de l'accueil. Le nom du créateur n'apparaît dans aucun texte visible, et les guides sont signés « AppCraft31 » (`author` → `#studio`). Il n'existe aucune entité `Person`.
6. **Pas de présence Bing démontrable.** Ni `msvalidate.01` ni clé IndexNow (vérifié dans le dépôt et en ligne). ChatGPT Search et Copilot s'appuient sur l'index Bing. L'inscription à Bing Webmaster Tools par DNS n'est pas vérifiable de l'extérieur.
7. **La politique anglaise renvoie vers elle-même comme « version française de référence ».** `src/content/privacy-strings/en.ts:10` cite `https://appcraft31.app/privacy/<slug>.html`, qui est en anglais depuis le 04/12/2026. Il faut pointer vers `/fr/privacy/<slug>.html`.
8. **Badge « Disponible » en français sur les pages anglaises.** Codé en dur dans `src/components/marketing/sections.tsx:40`, alors que `badge.available` existe dans le dictionnaire. C'est le premier texte de la page : il brouille la détection de langue.
9. **Aucune donnée structurée sur Tinta jouable** (`/en/play/tinta.html`, `/jouer/tinta.html`) ni sur `/humeur.html`. `src/components/tinta/TintaPlayPage.tsx` n'appelle pas `JsonLd`. Les jeux de `public/play/*` déclarent une Organization anonyme sans `@id` et ne pointent pas vers leur app.
10. **Les H1 des pages produit ne nomment pas le produit.** Binero : « Logic in black and white. », Sudoku : « Every morning, a grid. ». Le nom n'est que dans le badge et le `<title>`.
11. **Guides sans source externe, et seulement deux jeux couverts.** Les guides Takuzu et Tectonic ne citent ni l'origine des jeux ni aucune référence. Rien sur le sudoku, Ghost Hunt, Glyphe, les mots fléchés, Tinta ou Zenkuro. Le guide imprimable compte environ 375 mots hors grilles.

## Priorité moyenne

12. **Les pages traduites ne sont pas des `<loc>` du sitemap.** `/fr.html`, `/fr/apps/*`, etc. n'y figurent qu'en `xhtml:link`, que Bing ignore. Source : `src/app/(en)/sitemap.ts`.
13. **Organization trop maigre :** pas de `description`, `founder`, `foundingDate`, `knowsAbout`. La chaîne YouTube `@appcraft31` existe mais n'est ni dans le `sameAs` ni dans le pied de page.
14. **www redirige en 307 (temporaire)** vers l'apex. À passer en 308 dans le tableau de bord Vercel (Domaines).
15. **Pas de Content-Security-Policy**, HSTS sans `includeSubDomains`. À ajouter dans `vercel.json`, d'abord en `Report-Only`.
16. **Payload RSC lourd :** environ 150 Ko de script inline sur 240 Ko d'accueil, 50 à 73 Ko sur les pages produit, plus environ 190 Ko de JS. LCP et INP estimés moyens (PageSpeed était hors quota : à mesurer).
17. **L'accueil n'explique pas le studio en haut de page.** H1 « AppCraft31's most downloaded apps », classement non daté (« over the last 28 days », sans date de relevé). Le paragraphe « About » est tout en bas.
18. **`/play/meliz/` déclare `inLanguage: ["fr","en"]`** alors que l'anglais est une page à part. Mettre `"fr"`.
19. **Liens App Store régionaux** (`apps.apple.com/fr/…`) dans `offers`, `downloadUrl` et `sameAs`, y compris en anglais et japonais. La forme `apps.apple.com/app/id…` est plus neutre.
20. **Aucun signal de communauté** (Reddit, forums), le critère le plus pondéré chez Perplexity.

## Priorité basse

21. og:image identique partout (`/assets/logo.webp`, `src/lib/metadata.ts:24`) : une image par app améliorerait les aperçus.
22. `lang="ja"` sur les pages de repli dont le contenu est en anglais (`/ja/apps/binero.html`).
23. `/holdfire/event/` : 56 mots, sans JSON-LD, présente dans le sitemap.
24. Descriptions meta trop longues : tenGO (184 caractères), `/play/meliz/` (195).
25. 41 URLs sur 73 partagent le `lastmod` du 29/11 : sans doute une date de build.
26. Shizuku (et probablement PodDroid) publient une `image` SVG, que Google refuse.
27. Pas de `speakable` sur les guides et les FAQ, pas de directive `Content-Signal:` dans `robots.txt`.

---

## Analyse par catégorie

### Citabilité IA (74/100)

Les passages les plus citables sont les réponses de FAQ des pages produit et les règles des guides : autonomes, chiffrées, elles nomment l'app, l'éditeur et la ville. Exemple : « What is Binero? » donne les synonymes (Takuzu, Binairo) et les trois règles en un paragraphe (≈ 85/100).

Les passages faibles sont les slogans (« One touch. One universe. », « Connect. Add up. Clear. », ≈ 15/100), la phrase de classement de l'accueil (≈ 25/100) et le guide imprimable, surtout une interface rendue en texte (≈ 20/100). La réécriture de la branche `content/humanize-en` a déjà remplacé les deux slogans par des faits.

### Autorité de marque (12/100)

| Source | Points | État |
|---|---|---|
| Wikipedia / Wikidata | 0/30 | aucun résultat (API vérifiées) |
| Reddit | 0/20 | rien trouvé (recherche API refusée, donc incertain) |
| YouTube | 4/15 | chaîne `@appcraft31` existante, non reliée au site |
| LinkedIn | 0/10 | page entreprise absente |
| Stores et GitHub | 8/25 | fiches développeur, nom incohérent ; GitHub avec un seul dépôt public |

### Contenu E-E-A-T (62/100)

- Expérience 14/25 : des détails de conception précis (« difficulty is measured on the reasoning it actually demands », « Every icon is hand-traced »), mais aucun récit à la première personne.
- Expertise 13/25 : guides exacts, contrôlés par script ; aucun auteur nommé.
- Autorité 9/25 : pas de page « À propos », pas de source externe.
- Fiabilité 19/25 : fiche technique factuelle sur chaque page, pub déclarée honnêtement (« an interstitial every two grids »), politiques datées qui nomment les régies.

Le texte a été jugé « très probablement humain » : spécifique et chiffré. Les tics relevés (tirets, contrastes, slogans) ont été traités dans la réécriture anglaise.

### GEO technique (86/100)

Points forts vérifiés : les 73 URLs et 217 alternates répondent 200, les canoniques sont cohérentes, il y a un vrai 404 en `noindex`, GPTBot, ClaudeBot, PerplexityBot et Google-Extended reçoivent 200, le texte complet est dans le HTML brut, les anciennes URLs répondent en 308 et les trois URLs figées en 200, toutes les images ont leurs dimensions. Points faibles : jeux web sans barre finale, sitemap des langues, CSP, www en 307, poids du JS.

### Données structurées (60/100)

Il y a un graphe `@graph` unique par page, rendu côté serveur, et l'Organization `#studio` est réutilisée partout. Les pages d'app ont OS, version, `dateModified`, classification d'âge, `offers`, liens stores, politique, FAQPage et fil d'Ariane localisés. Aucune note inventée (bon choix). Manques : le type de jeu invalide, Tinta jouable sans balisage, jeux statiques déconnectés, Organization sans `founder` ni `description`, aucune `Person`.

### Optimisation plateformes (55/100)

| Plateforme | Note | Frein principal |
|---|---|---|
| Google AI Overviews | 68 | autorité |
| Perplexity | 60 | communauté (Reddit) |
| ChatGPT Search | 59 | entité non reconnue |
| Bing Copilot | 48 | index Bing, IndexNow |
| Gemini | 40 | ni YouTube relié ni Knowledge Graph |

---

## Actions rapides (cette semaine)

1. **Réparer les jeux web** : redirection `/play/:game` → `/play/:game/` dans `vercel.json`. Cinq minutes, et un jeu cité sans barre ne tombe plus sur une page vide.
2. **Corriger le type schema.org** des jeux dans `src/lib/jsonld.ts` (`["MobileApplication", "VideoGame"]`).
3. **Deux textes partagés** : « Disponible » → clé `badge.available` dans `sections.tsx:40` ; lien de la version de référence vers `/fr/privacy/<slug>.html` dans `privacy-strings/en.ts:10`.
4. **Bing Webmaster Tools** (import depuis la Search Console, soumission du sitemap) et une clé IndexNow dans `public/`.
5. **Relier la chaîne YouTube** au `sameAs` et au pied de page, et passer www → apex en 308 dans Vercel.

## Plan sur 30 jours

### Semaine 1 : corrections techniques
- [ ] Redirection des jeux web, type schema.org, badge et lien de la politique (actions rapides 1 à 3).
- [ ] Bing Webmaster Tools et IndexNow ; www en 308.

### Semaine 2 : identité
- [ ] Choisir un nom d'éditeur unique sur les deux stores (renommer le vendeur App Store en « AppCraft31 » dans App Store Connect si c'est possible pour votre compte).
- [ ] Créer `/about.html` et `/fr/a-propos.html` : qui fait les apps, comment, depuis quand (faits à fournir par vous), liens vers les fiches développeur et les réseaux.
- [ ] Ajouter une `Person` (`founder`) et une `description` à l'Organization ; signer les guides par une personne.

### Semaine 3 : entité externe
- [ ] Créer l'élément Wikidata « AppCraft31 » (studio, Toulouse, site officiel, identifiants développeur des stores).
- [ ] Page LinkedIn de l'entreprise ; ajout de LinkedIn et Wikidata au `sameAs`.
- [ ] Un premier post Reddit utile (guide Takuzu imprimable sur r/puzzles), avec le skill `reddit-campagne`.

### Semaine 4 : contenu et balisage
- [ ] JSON-LD de Tinta jouable ; jeux de `public/play/*` reliés à `#studio` et à leur app (puis `npm run build:play`).
- [ ] Un `<loc>` par page traduite dans le sitemap ; `lastmod` seulement sur un vrai changement.
- [ ] Nom du produit dans les H1 des pages produit ; deux phrases qui définissent le studio en haut de l'accueil, avec la date du classement.
- [ ] Un paragraphe d'origine sourcé dans chaque guide, puis un guide sudoku.

---

## Annexe : pages analysées

| URL | Constats principaux |
|---|---|
| `/` | H1 sans identité du studio, classement non daté, « About » en bas de page, 240 Ko de HTML |
| `/fr.html` | absente des `<loc>` du sitemap |
| `/apps/binero.html`, `/apps/sudoku.html`, `/apps/tengo.html`, `/apps/zellige.html`, `/apps/tinta.html`, `/apps/ghosthunt.html`, `/apps/glowmi.html`, `/apps/shizuku.html`, `/apps/glyphe.html`, `/apps/keeply.html`, `/apps/vroomics.html`, `/apps/meliz.html`, `/apps/combo.html` | type `GameApplication` invalide (jeux), badge « Disponible », H1 sans nom de produit, og:image générique |
| `/fr/apps/tengo.html`, `/ja/apps/tengo.html`, `/ja/apps/binero.html`, `/de/apps/tinta.html`, `/ja/apps/ecopompe.html` | repli correct (canonique) ; `lang` faux sur les pages de repli |
| `/privacy/tengo.html` (+ 2 autres politiques) | renvoi vers elle-même comme « version de référence » |
| `/guides/takuzu-rules.html`, `/guides/tectonic-suguru-rules.html` | bons, sans auteur ni source externe |
| `/guides/printable-takuzu.html` | texte mince |
| `/fr/guides/regles-du-takuzu.html` | cohérent avec l'anglais |
| `/play/meliz/`, `/play/binero/`, `/play/zellige/` (+ `en.html`) | cassés sans barre finale ; Organization anonyme ; `inLanguage` double sur Mêliz |
| `/en/play/tinta.html`, `/jouer/tinta.html`, `/humeur.html` | aucun JSON-LD |
| `/holdfire/event/` | 56 mots, sans JSON-LD |
| `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml` | conformes ; sitemap à compléter |

Aucun échec de récupération, sauf l'API PageSpeed (quota dépassé) et la recherche Reddit (refusée).
