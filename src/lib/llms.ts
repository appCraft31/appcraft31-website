/**
 * `llms.txt` et `llms-full.txt`, engendrés depuis le registre du catalogue.
 *
 * L'ancien `public/llms.txt` était écrit à la main : il décrivait encore le
 * français comme langue des adresses sans préfixe une fois l'anglais passé par
 * défaut, et il aurait oublié la prochaine app. Ici, tout vient des mêmes
 * sources que les pages : `lib/apps.ts`, les textes anglais, la fiche technique
 * (`factRows`) et les FAQ visibles.
 *
 * Ce n'est pas un facteur de classement garanti : c'est un sommaire propre,
 * pour un assistant qui veut savoir en une lecture ce que publie le studio.
 */

import { factRows } from '@/components/marketing/AppFacts';
import { appCopy, appLangs } from './app-copy';
import { VISIBLE_APPS, appPath, privacyPath } from './apps';
import { aboutPath } from './about';
import { GUIDES, guideUrl } from './guides';
import { localizedUrl } from './i18n';
import type { AppData } from './types';

const SITE = 'https://appcraft31.app';
const CONTACT = 'appcraft31@gmail.com';

const url = (path: string) => (path.startsWith('http') ? path : `${SITE}${path}`);

function webUrl(app: AppData): string | null {
  const web = typeof app.store.web === 'string' ? app.store.web : app.store.web?.en;
  return web ? url(web) : null;
}

function factLine(app: AppData): string {
  return factRows(app, 'en')
    .map((row) => `${row.label}: ${row.value}`)
    .join(' · ');
}

function header(): string[] {
  return [
    '# AppCraft31',
    '',
    '> Independent studio based in Toulouse, France, started in 2026 and run by one person. Mobile games and apps for iPhone, iPad and Android — mostly logic and puzzle games — each with a page that states plainly what it does with your data.',
    '',
    `Every product has a page at \`/apps/<slug>.html\` (English) and a privacy policy at \`/privacy/<slug>.html\`. French pages live under \`/fr/\` (for example ${SITE}/fr/apps/binero.html); some products are also written in Japanese (\`/ja/\`), Korean (\`/ko/\`), Spanish (\`/es/\`) and German (\`/de/\`). All products are free to download; the key-facts lines below say whether each one shows ads or sells in-app purchases. The studio publishes no ratings or reviews of its own. Contact: ${CONTACT}.`,
  ];
}

function appEntry(app: AppData): string {
  const copy = appCopy(app, 'en');
  const links = [
    app.store.ios ? `[App Store](${app.store.ios})` : null,
    app.store.android ? `[Google Play](${app.store.android})` : null,
    webUrl(app) ? `[Play online](${webUrl(app)})` : null,
    appLangs(app).includes('fr') ? `[Page en français](${url(localizedUrl('fr', appPath(app)))})` : null,
  ].filter(Boolean);
  return [
    `- [${app.name}](${url(appPath(app))}): ${copy.meta.description}`,
    `  ${factLine(app)}`,
    links.length ? `  ${links.join(' · ')}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

function playSection(): string[] {
  const playable = VISIBLE_APPS.filter((app) => webUrl(app));
  if (!playable.length) return [];
  return [
    '',
    '## Play in the browser (free, no download, no sign-up)',
    '',
    ...playable.map((app) => `- [${app.name} — daily puzzle](${webUrl(app)}): ${app.name}’s daily grid, playable in the browser.`),
  ];
}

function guidesSection(lang: 'en' | 'fr'): string[] {
  const guides = GUIDES.filter((guide) => guide.copy[lang]);
  if (!guides.length) return [];
  return [
    '',
    lang === 'en' ? '## Guides and printable puzzles' : '## Guides en français',
    '',
    ...guides.map((guide) => {
      const copy = guide.copy[lang]!;
      return `- [${copy.title}](${url(guideUrl(guide, lang))}): ${copy.description}`;
    }),
  ];
}

/** Le sommaire court. */
export function llmsTxt(): string {
  const games = VISIBLE_APPS.filter((app) => app.category === 'game');
  const apps = VISIBLE_APPS.filter((app) => app.category === 'app');
  return [
    ...header(),
    ...playSection(),
    ...guidesSection('en'),
    ...guidesSection('fr'),
    '',
    '## Games',
    '',
    ...games.map(appEntry),
    '',
    '## Apps',
    '',
    ...apps.map(appEntry),
    '',
    '## Optional',
    '',
    `- [Full catalog with FAQs](${SITE}/llms-full.txt): every product page in plain text, with its frequently asked questions.`,
    `- [About the studio](${SITE}${aboutPath('en')}): who makes AppCraft31, since when, and where to find it (French: ${SITE}${aboutPath('fr')}).`,
    `- [Home page](${SITE}/): the complete catalog.`,
    `- [Sitemap](${SITE}/sitemap.xml): every page, with its language versions.`,
    '',
  ].join('\n');
}

/** La version longue : la fiche, le texte de présentation et la FAQ de chaque produit. */
export function llmsFullTxt(): string {
  const blocks = VISIBLE_APPS.map((app) => {
    const copy = appCopy(app, 'en');
    const lines = [
      `## ${app.name}`,
      '',
      `Page: ${url(appPath(app))} · Privacy policy: ${url(privacyPath(app))}`,
      webUrl(app) ? `Play online: ${webUrl(app)}` : null,
      '',
      copy.meta.description,
      '',
      ...factRows(app, 'en').map((row) => `- ${row.label}: ${row.value}`),
      app.store.ios ? `- App Store: ${app.store.ios}` : null,
      app.store.android ? `- Google Play: ${app.store.android}` : null,
    ];
    if (copy.faq?.length) {
      lines.push('', '### FAQ', '');
      for (const entry of copy.faq) lines.push(`**${entry.question}**`, entry.answer, '');
    }
    return lines.filter((line) => line !== null).join('\n');
  });
  return [...header(), '', ...blocks.flatMap((block) => [block, '']), ...guidesSection('en'), ''].join('\n');
}
