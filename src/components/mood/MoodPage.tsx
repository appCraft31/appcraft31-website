import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { JsonLd } from '@/components/site/JsonLd';
import { collectionPage, organization } from '@/lib/jsonld';
import { appPath, getApp } from '@/lib/apps';
import { localizedUrl } from '@/lib/i18n';
import { COLLECTIONS, MOODS, moodPath, moodUrls } from '@/lib/mood';
import type { Lang } from '@/lib/types';
import { MOOD_COPY } from './copy';
import { MoodPicker, type MoodGame } from './MoodPicker';
import styles from './mood.module.css';

/**
 * Page « humeur » : le titre et les humeurs sont rendus au build (lisibles
 * sans JavaScript, et par les aperçus de lien) ; le choix est client.
 */
export function MoodPage({ lang }: { lang: Lang }) {
  const t = MOOD_COPY[lang];
  const urls = moodUrls();

  const slugs = Object.values(COLLECTIONS).flatMap((c) => c.games);
  const games: Record<string, MoodGame> = {};
  for (const slug of slugs) {
    const app = getApp(slug);
    if (!app) throw new Error(`Page humeur : jeu inconnu « ${slug} » dans lib/mood.ts`);
    games[slug] = {
      slug,
      name: app.name,
      icon: app.icon,
      blurb: t.games[slug] ?? '',
      // Lien sans vitrine imposée (`/fr/`) : l'App Store ouvre celle du visiteur.
      ios: app.store.ios?.replace(/^https:\/\/apps\.apple\.com\/[a-z]{2}\/app\/[^/]+\/(id\d+).*$/, 'https://apps.apple.com/app/$1'),
      android: app.store.android,
      page: localizedUrl(lang, appPath(app)),
    };
  }

  return (
    <>
      <JsonLd
        nodes={[
          organization(),
          collectionPage({
            lang,
            name: t.metaTitle,
            description: t.metaDescription,
            path: moodPath(lang),
            apps: slugs.map((slug) => getApp(slug)!),
          }),
        ]}
      />
      <Header lang={lang} path={moodPath(lang)} langUrls={urls} />
      <main className={styles.root}>
        <MoodPicker copy={t} games={games} moods={MOODS} collections={COLLECTIONS} />
      </main>
      <Footer lang={lang} path={moodPath(lang)} langUrls={urls} />
    </>
  );
}
