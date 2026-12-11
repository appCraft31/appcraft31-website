import Link from 'next/link';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { JsonLd } from '@/components/site/JsonLd';
import { StoreLinks } from '@/components/marketing/StoreLinks';
import { appPath, getApp } from '@/lib/apps';
import {
  getGuide,
  guidePath,
  guideLangUrls,
  guideUrl,
  type Guide,
  type GuideBlock,
  type GuideLang,
} from '@/lib/guides';
import { aboutPath } from '@/lib/about';
import { localizedUrl } from '@/lib/i18n';
import { breadcrumbList, guideArticle, guideFaq, organization } from '@/lib/jsonld';
// Le moteur du jeu web, exécuté au build : la première série de grilles est
// donc dans le HTML, imprimable sans JavaScript.
import { generateFree } from '../../../public/play/binero/js/engine.js';
import { GuideExample } from './GuideExample';
import { PRINTABLE_SIZES } from './printable';
import { TakuzuPrintable, type PrintableLabels } from './TakuzuPrintable';
import styles from './guides.module.css';

const UI: Record<
  GuideLang,
  {
    guides: string;
    faq: string;
    play: string;
    about: string;
    related: string;
    updated: string;
    sources: string;
    printable: PrintableLabels;
  }
> = {
  fr: {
    guides: 'Guides',
    faq: 'Questions fréquentes',
    play: 'Jouer à la grille du jour, gratuitement',
    about: 'Découvrir l’app {app}',
    related: 'À lire aussi',
    updated: 'Mis à jour le {date}',
    sources: 'Sources :',
    printable: {
      size: 'Taille',
      count: 'Grilles',
      generate: 'Nouvelles grilles',
      generating: 'Fabrication…',
      print: 'Imprimer',
      grid: 'Grille',
      solutions: 'Solutions',
      solutionOf: 'Solution {n}',
      footer: 'Grilles gratuites à solution unique — appcraft31.app · Binero',
    },
  },
  en: {
    guides: 'Guides',
    faq: 'Frequently asked questions',
    play: 'Play today’s grid for free',
    about: 'Discover the {app} app',
    related: 'Read next',
    updated: 'Updated {date}',
    sources: 'Sources:',
    printable: {
      size: 'Size',
      count: 'Grids',
      generate: 'New grids',
      generating: 'Making…',
      print: 'Print',
      grid: 'Grid',
      solutions: 'Answers',
      solutionOf: 'Answer {n}',
      footer: 'Free puzzles with a single solution — appcraft31.app · Binero',
    },
  },
};

/** Série imprimée par défaut : quatre 8×8, graines fixes pour un build stable. */
function initialPuzzles() {
  const size = 8;
  const difficulty = PRINTABLE_SIZES.find((entry) => entry.size === size)!.difficulty;
  return {
    size,
    puzzles: [20261204n, 20261205n, 20261206n, 20261207n].map((seed) => generateFree(difficulty, seed)),
  };
}

export function GuidePage({ guide, lang }: { guide: Guide; lang: GuideLang }) {
  const copy = guide.copy[lang]!;
  const ui = UI[lang];
  const app = getApp(guide.app)!;
  const web = typeof app.store.web === 'string' ? app.store.web : app.store.web?.[lang];
  const related = guide.related
    .map((id) => getGuide(id))
    .filter((other): other is Guide => !!other && !!other.copy[lang]);
  const printable = guide.kind === 'printable' ? initialPuzzles() : null;
  const updated = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${guide.updated}T00:00:00Z`),
  );

  return (
    <>
      <JsonLd
        nodes={[
          organization(),
          guideArticle(guide, lang),
          breadcrumbList(lang, [
            { name: app.name, path: appPath(app) },
            { name: copy.h1, path: guidePath(guide, lang) },
          ]),
          ...(copy.faq?.length ? [guideFaq(guide, lang)] : []),
        ]}
      />
      <Header lang={lang} path={guidePath(guide, lang)} langUrls={guideLangUrls(guide)} />

      <main className={styles.root}>
        <article className={`container ${styles.page}`}>
          <nav className={styles.crumbs} aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'}>
            <Link href={localizedUrl(lang, '/')}>AppCraft31</Link>
            <span aria-hidden="true"> / </span>
            <Link href={localizedUrl(lang, appPath(app))}>{app.name}</Link>
            <span aria-hidden="true"> / </span>
            <span>{ui.guides}</span>
          </nav>

          <header className={styles.hero}>
            <p className={styles.kicker}>{copy.kicker}</p>
            <h1 className={styles.title}>{copy.h1}</h1>
            <p className={styles.intro}>{copy.intro}</p>
            <p className={styles.meta}>
              <time dateTime={guide.updated}>{ui.updated.replace('{date}', updated)}</time> ·{' '}
              <Link href={aboutPath(lang)} rel="author">
                AppCraft31
              </Link>
            </p>
            {web && guide.kind === 'article' && (
              <p className={styles.playLink}>
                <a href={web}>{ui.play} →</a>
              </p>
            )}
          </header>

          {printable && (
            <TakuzuPrintable initial={printable.puzzles} initialSize={printable.size} labels={ui.printable} />
          )}

          <div className={`${styles.body} ${printable ? styles.noPrint : ''}`}>
            {copy.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.blocks.map((block, i) => renderBlock(block, i, ui.sources))}
              </section>
            ))}

            {copy.faq?.length ? (
              <section className={styles.faq}>
                <h2>{ui.faq}</h2>
                <dl>
                  {copy.faq.map((entry) => (
                    <div key={entry.question}>
                      <dt>{entry.question}</dt>
                      <dd>{entry.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            <section className={styles.cta}>
              <h2>{copy.ctaTitle}</h2>
              <p>{copy.ctaBody}</p>
              {web && (
                <p className={styles.playLink}>
                  <a href={web}>{ui.play} →</a>
                </p>
              )}
              <StoreLinks app={app} lang={lang} />
              <p>
                <Link href={localizedUrl(lang, appPath(app))}>{ui.about.replace('{app}', app.name)} →</Link>
              </p>
            </section>

            {related.length > 0 && (
              <nav className={styles.related} aria-labelledby="related-title">
                <h2 id="related-title">{ui.related}</h2>
                <ul>
                  {related.map((other) => (
                    <li key={other.id}>
                      <Link href={guideUrl(other, lang)}>{other.copy[lang]!.h1}</Link>
                      <span>{other.copy[lang]!.description}</span>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </article>
      </main>

      <div className={printable ? styles.noPrint : undefined}>
        <Footer lang={lang} path={guidePath(guide, lang)} langUrls={guideLangUrls(guide)} />
      </div>
    </>
  );
}

function renderBlock(block: GuideBlock, key: number, sourcesLabel: string) {
  switch (block.kind) {
    case 'p':
      return (
        <p key={key}>
          {block.text}
          {block.sources?.length ? (
            <>
              {' '}
              <span className={styles.sources}>
                {sourcesLabel}{' '}
                {block.sources.map((source, i) => (
                  <span key={source.url}>
                    {i > 0 && ' · '}
                    <a href={source.url} rel="noopener" target="_blank">
                      {source.label}
                    </a>
                  </span>
                ))}
              </span>
            </>
          ) : null}
        </p>
      );
    case 'list':
      return (
        <ul key={key}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'takuzu':
    case 'tectonic':
      return <GuideExample key={key} block={block} />;
  }
}
