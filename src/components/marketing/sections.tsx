import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/components/site/Footer';
import { privacyPath } from '@/lib/apps';
import { localizedUrl, translator } from '@/lib/i18n';
import { formatUpdated, storeVersion } from '@/lib/store-versions';
import type { AppCopy, AppData, CopySection, Lang, Stat } from '@/lib/types';
import { GameMotif, hasMotif } from './GameMotif';
import { hasArtwork } from './HeroVisual';
import { StoreLinks } from './StoreLinks';
import styles from './universe.module.css';

/* ── Hero, trois compositions ───────────────────────────────────────────── */

export function Hero({
  variant,
  app,
  copy,
  lang,
  visual,
}: {
  variant: 'hero-full' | 'hero-split' | 'hero-offset';
  app: AppData;
  copy: AppCopy;
  lang: Lang;
  visual?: React.ReactNode;
}) {
  const isGame = app.category === 'game';

  const badge = (
    <p className={styles.heroKicker}>
      <span className={styles.heroPill}>
        {app.unlisted && !app.unannounced
          ? lang === 'fr'
            ? 'Usage interne'
            : 'Internal tool'
          : translator(lang)(app.status === 'available' ? 'badge.available' : 'badge.soon')}
      </span>
      {copy.tagline}
    </p>
  );

  // Le titre doit nommer le produit : un slogan seul (« Logic in black and
  // white. ») ne dit ni à un moteur ni à un lecteur d'écran de quoi parle la
  // page. Le nom s'ajoute en tête, sauf si le slogan le contient déjà.
  const named = includesName(`${copy.headline.lead} ${copy.headline.highlight}`, app.name);
  const heading = (
    <h1 className={styles.heroTitle}>
      {!named && (
        <>
          <span className={styles.heroName}>{app.name}</span>
          <span className="visually-hidden"> — </span>
        </>
      )}
      {copy.headline.lead}{' '}
      <span className={styles.heroAccent}>{copy.headline.highlight}</span>
    </h1>
  );

  const body = (
    <>
      <p className={styles.heroIntro}>{copy.intro}</p>
      {/* Le premier point de décision : les badges y sont en grand. */}
      <StoreLinks app={app} lang={lang} size="large" />
    </>
  );

  return (
    <section className={`${styles.hero} ${styles[camel(variant)]}`}>
      {/* Le nom du jeu, en très grand et en creux derrière le titre : c'est
          l'affiche, pas la page d'un logiciel. */}
      {isGame && !hasArtwork(app) && (
        <span className={styles.ghostName} aria-hidden="true">
          {app.name}
        </span>
      )}

      <div className={styles.inner}>
        <div className={styles.heroText}>
          {badge}
          {heading}
          {body}
        </div>
        {visual ? (
          <div className={styles.heroVisual}>{visual}</div>
        ) : (
          isGame &&
          hasMotif(app.slug) && (
            <div className={styles.heroMotif}>
              <GameMotif slug={app.slug} />
            </div>
          )
        )}
      </div>
    </section>
  );
}

/** Le texte nomme-t-il déjà le produit ? (casse et accents ignorés) */
function includesName(text: string, name: string): boolean {
  const fold = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  return fold(text).includes(fold(name));
}

/* ── Bandeau de chiffres ────────────────────────────────────────────────── */

export function StatBand({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <section className={styles.statBand}>
      <div className={styles.inner}>
        <dl className={styles.stats}>
          {stats.map((s, i) => (
            <div key={s.label} className="reveal" style={{ '--i': i } as never}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Liste de points : « ce qui se joue », « les règles », « fonctions » ── */

export function Items({ section, app }: { section: CopySection; app: AppData }) {
  const items = section.items ?? [];
  const isGame = app.category === 'game';

  return (
    <section className={`${styles.section} ${styles[camel(section.id)]}`}>
      {/* Le motif du jeu revient en filigrane dans un coin de section. */}
      {isGame && hasMotif(app.slug) && <GameMotif slug={app.slug} variant="corner" />}

      <div className={styles.inner}>
        <header className={`${styles.sectionHead} reveal`}>
          {section.kicker && <p className={styles.kicker}>{section.kicker}</p>}
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          {section.body && <p className={styles.sectionBody}>{section.body}</p>}
        </header>

        {items.length > 0 && (
          <ul className={styles.items}>
            {items.map((item, i) => (
              <li
                key={item.title}
                className="reveal"
                style={
                  {
                    '--reveal-delay': `${Math.min(i, 6) * 60}ms`,
                    '--n': `"${String(i + 1).padStart(2, '0')}"`,
                  } as never
                }
              >
                <h3>{item.title}</h3>
                {item.body && <p>{item.body}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ── Galerie, trois compositions ────────────────────────────────────────── */

export function Gallery({
  variant,
  app,
  title,
}: {
  variant: 'gallery-tilt' | 'gallery-stack' | 'gallery-device';
  app: AppData;
  title: string;
}) {
  if (app.screenshots.length === 0) return null;
  return (
    <section className={`${styles.section} ${styles[camel(variant)]}`}>
      <div className={styles.inner}>
        <h2 className={`${styles.sectionTitle} reveal`}>{title}</h2>
        <div className={styles.shots}>
          {app.screenshots.map((shot, i) => {
            // Une scène dessinée est en paysage : lui imposer le cadre d'une
            // capture de téléphone la déforme et la cadre comme un écran.
            const isArtwork = shot.src.endsWith('.svg');
            // Une capture en paysage (2868×1320) garde ses proportions : la
            // grille lui donne des colonnes plus larges (`data-landscape`).
            const isLandscape = Boolean(shot.landscape);
            return (
              <figure
                key={shot.src}
                className="reveal"
                data-artwork={isArtwork ? '' : undefined}
                data-landscape={isLandscape ? '' : undefined}
                style={{ '--reveal-delay': `${Math.min(i, 5) * 70}ms`, '--i': i } as never}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={isArtwork ? 660 : isLandscape ? 700 : 420}
                  height={isArtwork ? 220 : isLandscape ? 322 : 910}
                  unoptimized
                />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Vie privée : c'est ce bloc qui fait de la page une page d'assistance ─ */

export function PrivacyBlock({
  app,
  lang,
  section,
  linkLabel,
  contactLabel,
}: {
  app: AppData;
  lang: Lang;
  section: CopySection;
  linkLabel: string;
  contactLabel: string;
}) {
  return (
    <section className={`${styles.section} ${styles.privacy}`}>
      <div className={styles.inner}>
        <div className={`${styles.privacyCard} reveal`}>
          {section.kicker && <p className={styles.kicker}>{section.kicker}</p>}
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          {section.body && <p className={styles.sectionBody}>{section.body}</p>}

          {/* `#support` : l'ancre que les fiches store peuvent viser comme URL
              d'assistance (contact du studio pour cette app). */}
          <p className={styles.privacyLinks} id="support">
            <Link href={localizedUrl(lang, privacyPath(app))}>{linkLabel}</Link>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(app.name)}`}>
              {contactLabel} — {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Questions fréquentes ───────────────────────────────────────────────── */

/**
 * Les questions qu'on pose vraiment sur l'app, en clair dans la page.
 *
 * Pas d'accordéon : une réponse repliée est une réponse que le lecteur ne voit
 * pas d'emblée. Le même tableau alimente le `FAQPage` du JSON-LD.
 */
export function Faq({
  section,
  entries,
}: {
  section: CopySection;
  entries: NonNullable<AppCopy['faq']>;
}) {
  return (
    <section className={`${styles.section} ${styles.faq}`}>
      <div className={styles.inner}>
        <header className={`${styles.sectionHead} reveal`}>
          {section.kicker && <p className={styles.kicker}>{section.kicker}</p>}
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          {section.body && <p className={styles.sectionBody}>{section.body}</p>}
        </header>

        <dl className={styles.faqList}>
          {entries.map((entry, i) => (
            <div
              key={entry.question}
              className="reveal"
              style={{ '--reveal-delay': `${Math.min(i, 6) * 50}ms` } as never}
            >
              <dt>{entry.question}</dt>
              <dd>{entry.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Appel final ────────────────────────────────────────────────────────── */

export function FinalCta({
  app,
  copy,
  lang,
  backLabel,
}: {
  app: AppData;
  copy: AppCopy;
  lang: Lang;
  backLabel: string;
}) {
  return (
    <section className={`${styles.section} ${styles.cta}`} data-final-cta>
      <div className={styles.inner}>
        <div className="reveal">
          <h2 className={styles.ctaTitle}>{copy.cta.title}</h2>
          <p className={styles.sectionBody}>{copy.cta.body}</p>
          <StoreLinks app={app} lang={lang} size="large" align="center" />
          <StoreVersionLine slug={app.slug} lang={lang} />
          <p className={styles.ctaBack}>
            <Link href={localizedUrl(lang, '/#creations')}>← {backLabel}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** « Version 2.4.0 sur l’App Store, mise à jour le 1 décembre 2026 ». */
function StoreVersionLine({ slug, lang }: { slug: string; lang: Lang }) {
  const live = storeVersion(slug);
  if (!live) return null;
  const [before, after] = translator(lang)('app.storeVersion')
    .replace('{version}', live.version)
    .split('{date}');
  return (
    <p className={styles.ctaVersion}>
      {before}
      <time dateTime={live.updated}>{formatUpdated(lang, live.updated)}</time>
      {after}
    </p>
  );
}

/** `hero-split` → `heroSplit`, pour retrouver la classe du module CSS. */
function camel(id: string): string {
  return id.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}
