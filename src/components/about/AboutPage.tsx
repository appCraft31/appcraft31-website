import Link from 'next/link';
import { CONTACT_EMAIL, Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { JsonLd } from '@/components/site/JsonLd';
import { SOCIAL } from '@/components/site/social';
import styles from '@/components/guides/guides.module.css';
import { ABOUT_COPY } from '@/content/about';
import { aboutLangUrls, aboutPath, type AboutLang } from '@/lib/about';
import { VISIBLE_APPS, appPath } from '@/lib/apps';
import { localizedUrl } from '@/lib/i18n';
import { STORE_PROFILES, WIKIDATA, aboutPage, absolute, breadcrumbList, organization } from '@/lib/jsonld';
import type { AppData } from '@/lib/types';

/** Page « À propos » du studio, en anglais et en français. */
export function AboutPage({ lang }: { lang: AboutLang }) {
  const copy = ABOUT_COPY[lang];
  const path = aboutPath(lang);
  const urls = aboutLangUrls();

  // Le catalogue vient du registre : publiés seulement, jamais une liste à tenir à la main.
  const published = VISIBLE_APPS.filter((app) => app.status === 'available');
  const games = published.filter((app) => app.category === 'game');
  const apps = published.filter((app) => app.category === 'app');

  const appList = (list: AppData[]) => (
    <ul>
      {list.map((app) => (
        <li key={app.slug}>
          <Link href={localizedUrl(lang, appPath(app))}>{app.name}</Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <JsonLd
        nodes={[
          organization(),
          aboutPage(lang, { name: copy.h1, description: copy.metaDescription, path }),
          breadcrumbList(lang, [{ name: copy.h1, path: absolute(path) }]),
        ]}
      />
      <Header lang={lang} path={path} langUrls={urls} />

      <main className={styles.root}>
        <article className={`container ${styles.page}`}>
          <header className={styles.hero}>
            <p className={styles.kicker}>{copy.kicker}</p>
            <h1 className={styles.title}>{copy.h1}</h1>
            <p className={styles.intro}>{copy.intro}</p>
          </header>

          <div className={styles.body}>
            {copy.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            <section>
              <h2>{copy.catalogTitle}</h2>
              <p>
                {copy.catalogIntro
                  .replace('{games}', String(games.length))
                  .replace('{apps}', String(apps.length))}
              </p>
              <h3>{copy.gamesTitle}</h3>
              {appList(games)}
              <h3>{copy.appsTitle}</h3>
              {appList(apps)}
            </section>

            <section>
              <h2>{copy.findTitle}</h2>
              <ul>
                <li>
                  <a href={STORE_PROFILES.appStore} rel="noopener" target="_blank">
                    {copy.links.appStore}
                  </a>
                </li>
                <li>
                  <a href={STORE_PROFILES.googlePlay} rel="noopener" target="_blank">
                    {copy.links.googlePlay}
                  </a>
                </li>
                {SOCIAL.map((account) => (
                  <li key={account.id}>
                    <a href={account.href} rel="noopener me" target="_blank">
                      {account.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={WIKIDATA} rel="noopener" target="_blank">
                    {copy.links.wikidata}
                  </a>
                </li>
                <li>
                  {copy.links.email} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>

      <Footer lang={lang} path={path} langUrls={urls} />
    </>
  );
}
