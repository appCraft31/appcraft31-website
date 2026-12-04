# Audit GEO : AppCraft31

**Date de l'audit :** 04/12/2026
**URL :** https://appcraft31.app/
**Type de site :** hybride, studio vitrine et catalogue de 30 produits (25 jeux, 5 apps), sans blog
**Pages analysées :** 67 URLs du sitemap contrôlées en HTTP (toutes en 200). Lecture détaillée de l'accueil, de 8 pages apps (contree, binero, ecopompe, remindo, glowmi, zellige, tinta, glyphe), de 3 politiques de confidentialité et des variantes `/fr/` et `/ja/`.

---

## Synthèse

**Score GEO global : 54/100 (faible)**

Techniquement, le site est solide : HTML entièrement pré-rendu, tous les robots IA admis, hreflang réciproque. Les pages apps sont très citables grâce à leurs FAQ chiffrées, balisées en `FAQPage`. Le score tombe pour trois raisons :

- la marque n'existe pas en dehors du site : ni Wikidata, ni LinkedIn, ni YouTube, ni mention tierce ;
- aucune personne n'est identifiée derrière le studio ;
- deux défauts de cohérence apparus avec la bascule de ce jour vers l'anglais : `llms.txt` périmé, et pages ja, ko, es et de servies en anglais.

### Détail des scores

| Catégorie | Score | Poids | Score pondéré |
|---|---|---|---|
| Citabilité par les IA | 70/100 | 25 % | 17,5 |
| Autorité de marque | 5/100 | 20 % | 1,0 |
| Contenu E-E-A-T | 54/100 | 20 % | 10,8 |
| Technique GEO | 85/100 | 15 % | 12,8 |
| Schema et données structurées | 62/100 | 10 % | 6,2 |
| Optimisation par plateforme | 55/100 | 10 % | 5,5 |
| **Score GEO global** | | | **54/100** |

---

## Problèmes critiques (à corriger tout de suite)

1. **`llms.txt` faux depuis la bascule vers l'anglais** (`public/llms.txt`).
   - Il annonce que les pages sans préfixe sont en français et l'anglais sous `/en/`, alors que `/en/apps/…` redirige désormais en 308 vers `/apps/…` en anglais.
   - Il est rédigé en français.
   - Les plateformes sont périmées : Ghost Hunt est noté « iPhone bientôt » et Tinta « sans Android ».
   - Correctif : le réécrire en anglais (liste détaillée en annexe).
2. **Pages apps ja, ko, es et de en anglais sous `<html lang="ja">`.**
   - 20 pages contrôlées sur 4 langues, toutes en anglais (exemple : `/ja/apps/glowmi.html`).
   - Cause : repli sur l'anglais dans `src/lib/app-copy.ts:106` ; aucun `page-copy.ts` n'a de version `ja` ni `de`.
   - Les accueils `/ja.html` et `/de.html` sont, eux, bien traduits.
   - Correctif : traduire, ou d'ici là retirer ces URLs du sitemap et du hreflang et leur donner un canonical vers la page anglaise.
3. **Aucune entité de marque tierce.**
   - Rien sur Wikipedia ni Wikidata (vérifié par leurs API), ni sur Reddit, YouTube, LinkedIn, dans la presse ou sur ProductHunt.
   - Les seules sources tierces sont les fiches développeur App Store et Google Play.

## Priorité haute

4. **Aucun fondateur identifié.**
   - La section « About » dit « I design and build mobile apps solo » sans nom ; `/about.html` renvoie un 404.
   - Il n'y a ni `Person`, ni `founder`, ni `foundingDate` dans le schéma `Organization`.
5. **Bing n'est pas branché.** Ni IndexNow, ni vérification Bing Webmaster Tools visible. Or Bing alimente ChatGPT search et Copilot.
6. **`sameAs` incomplet.** Il manque LinkedIn, YouTube, GitHub et Wikidata (`src/lib/jsonld.ts`).
7. **Les apps du schéma n'ont pas d'`@id` et il n'y a pas de nœud `WebPage`.** L'app, son `FAQPage` et son `BreadcrumbList` ne sont donc pas reliés.
8. **`image` en SVG dans le JSON-LD des apps.** Google refuse le SVG pour les résultats enrichis : il faut un PNG ou un WebP.
9. **En-têtes de sécurité manquants.** Pas de CSP, ni de `X-Content-Type-Options`, ni de `Referrer-Policy`, ni de `Permissions-Policy` (`vercel.json`).
10. **`/_next/static/*` servi avec `max-age=0`.** Il faut `max-age=31536000, immutable` (`vercel.json`).
11. **Aucun contenu calé sur les requêtes comparatives** (« best belote app iPhone », « kakuro no ads »), et aucun tableau comparatif.

## Priorité moyenne

12. **Pas d'`aggregateRating`.** C'est la condition du résultat enrichi « Software App ». À n'ajouter que s'il est alimenté par les vraies notes des stores.
13. **Le H1 de l'accueil, « Our most downloaded apps », ne nomme pas l'entité** et n'avance aucun chiffre.
14. **Dates `lastmod` du sitemap périmées** (29/11) après la bascule de ce jour (`src/app/(en)/sitemap.ts`).
15. **Textes alternatifs en français sur les pages anglaises.** Exemples : captures de Binero et de Contrée (`src/lib/apps.ts`).
16. **CSS global de 190 Ko** qui embarque les polices japonaises sur toutes les pages (`src/lib/fonts-universe.ts`).
17. **Incohérences de contenu :**
    - Binero : « a daily puzzle » sur l'accueil, « 3 daily challenges » sur sa page ;
    - EcoPompe est dit « Real-time » alors que les prix sont rafraîchis au-delà de 30 minutes ;
    - la marque est écrite tantôt « AppCraft 31 », tantôt « AppCraft31 ».
18. **Source d'EcoPompe citée sans lien.** Lier prix-carburants.gouv.fr et le jeu de données data.gouv.fr.
19. **Pas de notes de version visibles**, alors que `softwareVersion` et `dateModified` existent déjà.

## Priorité basse

20. **Canonical de l'accueil sans `/` final** alors que le sitemap en a un (`src/lib/metadata.ts`).
21. **`www.appcraft31.app` redirige en 307** au lieu d'une redirection permanente 308 (réglage du domaine dans Vercel).
22. **Image principale de l'accueil sans `fetchpriority="high"`.**
23. **« AdMob Companion » dans le bandeau défilant de l'accueil**, alors qu'il n'a pas de page.
24. **Pas de `llms-full.txt`.**

---

## Analyse par catégorie

### Citabilité par les IA (70/100)

Accueil environ 45, pages apps 80 à 88.

- **Passages forts :**
  - les réponses « What is X? » des FAQ, qui tiennent seules, sont chiffrées et nomment l'éditeur ;
  - « Takuzu, Binairo and Binero are three names for the same logic puzzle » ;
  - les règles numérotées de Zellige et des enchères de Contrée.
- **Passages faibles :**
  - les accroches seules (« Logic in black and white ») ;
  - les compteurs sans phrase (« ∞ levels », « 0 ads ») ;
  - la section About de l'accueil, deux phrases sans nom, sans date ni chiffre.
- **Réécriture proposée pour la section About :**
  > « AppCraft31 is an independent mobile studio founded in [année] in Toulouse, France, by [Prénom Nom], who designs and ships every app solo. It publishes 30 products (25 games, 5 apps) on the App Store and Google Play, none of which requires an account. »

### Autorité de marque (5/100)

| Plateforme | Statut |
|---|---|
| Wikipedia (EN et FR) et Wikidata | Absent |
| Reddit, YouTube, LinkedIn | Absent |
| Presse, ProductHunt, forums | Absent |
| Instagram, X, TikTok | Déclarés dans les données structurées, mais absents des résultats de recherche |
| Fiches développeur App Store et Google Play | Présent |

### Contenu E-E-A-T (54/100)

Expérience 11/25, expertise 12/25, autorité 10/25, fiabilité 21/25.

- **Ce qui fonde la confiance :** HTTPS, adresse et e-mail, politiques de confidentialité datées qui décrivent les SDK réellement présents, source officielle citée pour EcoPompe.
- **Ce qui manque :** une personne identifiée, des chiffres vérifiables (téléchargements, notes, ancienneté), des notes de version, des contenus de coulisses (« comment l'IA de Contrée compte les cartes »).
- **Correction d'un constat d'agent :** un agent affirmait que les pages apps n'avaient pas de FAQ. C'est faux : elles en ont toutes une, de 6 à 10 questions, balisée en `FAQPage` (vérifié sur Contrée et Remindo).

### Technique GEO (85/100)

- **Ce qui va bien :**
  - le rendu est entièrement côté serveur ;
  - GPTBot, ClaudeBot, PerplexityBot, Google-Extended, OAI-SearchBot et ChatGPT-User reçoivent tous un 200 et un contenu identique ;
  - les 67 URLs du sitemap et leurs 382 alternates répondent en 200 ;
  - le 404 est propre (`noindex`) et la redirection de `http://` est en 308.
- **Ce qui manque :** les en-têtes de sécurité, le cache long des fichiers statiques, un HTML plus léger (145 Ko de données React sur les 238 Ko de l'accueil), des `lastmod` à jour.

### Schema et données structurées (62/100)

- **Ce qui est en place :** un seul `@graph` valide par page, avec `Organization`, `WebSite`, `ItemList`, `GameApplication`/`MobileApplication` (avec `offers` à prix 0), `FAQPage` et `BreadcrumbList`.
- **Ce qui manque :** `founder` et `foundingDate`, des `@id` sur les apps, un nœud `WebPage`, un `aggregateRating`, des images autres que SVG, un `inLanguage` qui reflète les langues réelles de chaque page.
- **Fichier à modifier :** `src/lib/jsonld.ts`.

### Optimisation par plateforme (55/100)

| Plateforme | Score | Levier principal |
|---|---|---|
| Google AI Overviews | 66 | Tableaux comparatifs, H2 sous forme de questions |
| ChatGPT search | 61 | Wikidata, `sameAs`, Bing Webmaster Tools |
| Perplexity | 61 | Présence communautaire (Reddit), ligne « Last updated » |
| Bing Copilot | 46 | IndexNow, page LinkedIn |
| Gemini | 42 | Chaîne YouTube, `VideoObject`, fiche Google Business Profile |

---

## Gains rapides (cette semaine)

1. **Réécrire `public/llms.txt`** en anglais, avec les bonnes langues et plateformes et un bloc « Studio ». Puis créer `llms-full.txt` à partir des FAQ.
2. **Neutraliser les fausses pages ja, ko, es et de** des apps : canonical vers la page anglaise et retrait du hreflang et du sitemap tant qu'elles ne sont pas traduites.
3. **Réécrire le H1 et la section About de l'accueil** : nom du fondateur, année de création, 30 produits. Ajouter `founder` et `foundingDate` au JSON-LD.
4. **Ajouter à `vercel.json`** les en-têtes de sécurité et le cache `immutable` sur `/_next/static/*`.
5. **Brancher Bing** : vérification dans Bing Webmaster Tools, soumission du sitemap et clé IndexNow.

## Plan d'action sur 30 jours

### Semaine 1 : remettre le site en cohérence
- [ ] Réécrire `llms.txt` et créer `llms-full.txt`
- [ ] Canonical et hreflang des pages apps non traduites
- [ ] Traduire les textes alternatifs en français ; mettre les `lastmod` du sitemap à jour
- [ ] Corriger les incohérences : Binero quotidien, « Real-time » d'EcoPompe, « AppCraft 31 »

### Semaine 2 : identité
- [ ] Créer `/about.html` : fondateur, parcours, date de création, chiffres
- [ ] Ajouter au schéma `Person` et `founder`, des `@id` sur les apps, un nœud `WebPage`, des images PNG ou WebP
- [ ] Créer la page LinkedIn entreprise et l'élément Wikidata « AppCraft31 », puis les ajouter aux `sameAs`

### Semaine 3 : contenu à citer
- [ ] Une question comparative par page app, et un tableau comparatif (modes, hors ligne, publicité, prix, plateformes)
- [ ] Un bloc « What's new » daté, alimenté par les changelogs fastlane
- [ ] Liens sortants vers les sources : prix-carburants pour EcoPompe, règles officielles pour Contrée

### Semaine 4 : présence hors du site
- [ ] Chaîne YouTube de bandes-annonces et `VideoObject` sur les pages apps
- [ ] Publications sur r/iosgaming, r/AndroidGaming et r/puzzles (Binero, Zellige, Talon)
- [ ] `aggregateRating` alimenté par les vraies notes des stores, contrôlé par `check:claims`
- [ ] Relancer l'audit (`/geo-compare`) pour mesurer l'écart

---

## Annexe A : corrections à apporter au `llms.txt`

1. Langues : anglais à l'adresse sans préfixe ; versions `/fr/`, `/ja/`, `/ko/`, `/es/`, `/de/`.
2. Remplacer « English page » (lien vers `/en/apps/contree.html`, redirigé) par un lien vers `/fr/apps/contree.html`.
3. Rédiger en anglais.
4. Ghost Hunt : passer à iPhone, iPad et Android. Tinta : ajouter Android et la version navigateur (`/en/play/tinta.html`). Zellige : ajouter la version navigateur (`/play/zellige/`).
5. Ajouter un bloc « Studio » : fondateur, année de création, 30 produits, fiches développeur sur les stores, réseaux sociaux.
6. Section Contrée :
   - corriger le titre à double deux-points ;
   - fusionner les trois puces sans lien sous le lien principal ;
   - mentionner la version 2.0.0 et le tutoriel.
7. Ajouter `/en/mood.html`, `/holdfire/event/` et le modèle d'URL `/privacy/<slug>.html`. Référencer `llms-full.txt`.

## Annexe B : pages analysées

| URL | Titre ou rôle | Problèmes GEO |
|---|---|---|
| / | AppCraft31 — mobile apps and games made in Toulouse | 6 (H1, About, canonical, alt en FR, poids, AdMob Companion) |
| /apps/contree.html | Contrée: Belote & Coinche | 3 (image SVG, pas de `@id`, alt en FR) |
| /apps/binero.html | Binero | 3 (image SVG, incohérence quotidienne, pas de `@id`) |
| /apps/ecopompe.html | EcoPompe | 3 (source sans lien, « Real-time », pas de `@id`) |
| /apps/remindo.html | Remindo | 2 (image SVG, page courte) |
| /apps/glowmi.html, zellige, tinta, glyphe | Pages produits | 1 à 2 chacune |
| /ja/apps/glowmi.html, /de/apps/contree.html… | Pages localisées | 1 critique (contenu anglais sous `lang` local) |
| /privacy/binero.html, contree-privacy.html | Politiques de confidentialité | 1 (pas de `WebPage` ni d'`about` dans le schéma) |
| /llms.txt | Index pour les IA | 1 critique (périmé) |
| /llms-full.txt | – | 404 |
| /about.html | – | 404 |

Aucun échec de récupération : les 67 URLs du sitemap répondent en 200.
