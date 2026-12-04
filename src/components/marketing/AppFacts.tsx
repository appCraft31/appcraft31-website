import { APP_FACTS } from '@/content/app-facts';
import { formatUpdated, storeVersion } from '@/lib/store-versions';
import type { AppData, Lang } from '@/lib/types';
import styles from './universe.module.css';

/**
 * Fiche technique d'une app : la même grille de faits sur toutes les pages
 * produit, pour le lecteur pressé comme pour un moteur qui cherche à citer
 * une réponse exacte (« Binero est-il gratuit ? », « se joue-t-il hors ligne ? »).
 *
 * Chaque ligne a une source : le registre (`lib/apps.ts`, contrôlé par
 * `check:claims`), le relevé App Store (`store-versions.json`) ou les faits
 * vérifiés dans le code (`content/app-facts.ts`). Une ligne sans source n'est
 * pas affichée : jamais de valeur devinée.
 */

type Labels = {
  title: string;
  genre: string;
  platforms: string;
  browser: string;
  price: string;
  free: string;
  ads: string;
  iap: string;
  yes: string;
  no: string;
  iapYes: string;
  offline: string;
  offlineFull: string;
  offlinePartial: string;
  signup: string;
  signupNone: string;
  signupOptional: string;
  languages: string;
  version: string;
  versionValue: string;
  minimumOs: string;
  rating: string;
  links: string;
  playOnline: string;
};

const LABELS: Record<Lang, Labels> = {
  fr: {
    title: 'Fiche technique',
    genre: 'Genre',
    platforms: 'Plateformes',
    browser: 'navigateur',
    price: 'Prix',
    free: 'Gratuit',
    ads: 'Publicité',
    iap: 'Achats intégrés',
    yes: 'Oui',
    no: 'Non',
    iapYes: 'Oui, facultatifs',
    offline: 'Hors ligne',
    offlineFull: 'Oui, entièrement',
    offlinePartial: 'Oui, {except}',
    signup: 'Inscription',
    signupNone: 'Aucune, pas de compte à créer',
    signupOptional: 'Facultative',
    languages: 'Langues de l’app',
    version: 'Version iOS',
    versionValue: '{version}, du {date}',
    minimumOs: 'iOS minimum',
    rating: 'Âge (App Store)',
    links: 'Télécharger',
    playOnline: 'Jouer en ligne',
  },
  en: {
    title: 'Key facts',
    genre: 'Genre',
    platforms: 'Platforms',
    browser: 'web browser',
    price: 'Price',
    free: 'Free',
    ads: 'Ads',
    iap: 'In-app purchases',
    yes: 'Yes',
    no: 'No',
    iapYes: 'Yes, optional',
    offline: 'Offline play',
    offlineFull: 'Yes, fully',
    offlinePartial: 'Yes, {except}',
    signup: 'Sign-up',
    signupNone: 'None, no account needed',
    signupOptional: 'Optional',
    languages: 'App languages',
    version: 'iOS version',
    versionValue: '{version}, released {date}',
    minimumOs: 'Requires iOS',
    rating: 'Age rating (App Store)',
    links: 'Download',
    playOnline: 'Play online',
  },
  ja: {
    title: '基本情報',
    genre: 'ジャンル',
    platforms: '対応機種',
    browser: 'ブラウザ',
    price: '価格',
    free: '無料',
    ads: '広告',
    iap: 'アプリ内課金',
    yes: 'あり',
    no: 'なし',
    iapYes: 'あり（任意）',
    offline: 'オフライン',
    offlineFull: '対応（すべて）',
    offlinePartial: '対応（{except}）',
    signup: '登録',
    signupNone: '不要（アカウントなし）',
    signupOptional: '任意',
    languages: '対応言語数',
    version: 'iOS版',
    versionValue: '{version}（{date}）',
    minimumOs: '必要なiOS',
    rating: '年齢（App Store）',
    links: 'ダウンロード',
    playOnline: 'オンラインで遊ぶ',
  },
  ko: {
    title: '기본 정보',
    genre: '장르',
    platforms: '플랫폼',
    browser: '웹 브라우저',
    price: '가격',
    free: '무료',
    ads: '광고',
    iap: '인앱 구매',
    yes: '있음',
    no: '없음',
    iapYes: '있음(선택)',
    offline: '오프라인 플레이',
    offlineFull: '가능(전체)',
    offlinePartial: '가능({except})',
    signup: '가입',
    signupNone: '불필요(계정 없음)',
    signupOptional: '선택',
    languages: '앱 지원 언어',
    version: 'iOS 버전',
    versionValue: '{version}, {date}',
    minimumOs: '필요 iOS',
    rating: '연령 등급(App Store)',
    links: '다운로드',
    playOnline: '온라인으로 플레이',
  },
  es: {
    title: 'Ficha técnica',
    genre: 'Género',
    platforms: 'Plataformas',
    browser: 'navegador',
    price: 'Precio',
    free: 'Gratis',
    ads: 'Publicidad',
    iap: 'Compras integradas',
    yes: 'Sí',
    no: 'No',
    iapYes: 'Sí, opcionales',
    offline: 'Sin conexión',
    offlineFull: 'Sí, por completo',
    offlinePartial: 'Sí, {except}',
    signup: 'Registro',
    signupNone: 'Ninguno, sin cuenta',
    signupOptional: 'Opcional',
    languages: 'Idiomas de la app',
    version: 'Versión iOS',
    versionValue: '{version}, del {date}',
    minimumOs: 'iOS mínimo',
    rating: 'Edad (App Store)',
    links: 'Descargar',
    playOnline: 'Jugar en línea',
  },
  de: {
    title: 'Steckbrief',
    genre: 'Genre',
    platforms: 'Plattformen',
    browser: 'Browser',
    price: 'Preis',
    free: 'Kostenlos',
    ads: 'Werbung',
    iap: 'In-App-Käufe',
    yes: 'Ja',
    no: 'Nein',
    iapYes: 'Ja, optional',
    offline: 'Offline spielbar',
    offlineFull: 'Ja, vollständig',
    offlinePartial: 'Ja, {except}',
    signup: 'Registrierung',
    signupNone: 'Keine, kein Konto nötig',
    signupOptional: 'Optional',
    languages: 'Sprachen der App',
    version: 'iOS-Version',
    versionValue: '{version} vom {date}',
    minimumOs: 'Erfordert iOS',
    rating: 'Altersfreigabe (App Store)',
    links: 'Herunterladen',
    playOnline: 'Online spielen',
  },
};

export interface FactRow {
  label: string;
  value: string;
}

/** Les lignes de la fiche, dans la langue du texte de la page. */
export function factRows(app: AppData, lang: Lang): FactRow[] {
  const l = LABELS[lang];
  const facts = APP_FACTS[app.slug];
  const live = storeVersion(app.slug);
  const published = !!(app.store.ios || app.store.android);
  const rows: FactRow[] = [];

  if (facts) rows.push({ label: l.genre, value: facts.genre[lang] ?? facts.genre.en });

  const platforms = [
    app.store.ios ? 'iPhone' : null,
    app.store.ios && live?.ipad ? 'iPad' : null,
    app.store.android ? 'Android' : null,
    app.store.web ? l.browser : null,
  ].filter(Boolean);
  if (platforms.length) rows.push({ label: l.platforms, value: platforms.join(', ') });

  // Toutes les apps publiées du studio sont gratuites au téléchargement ; le
  // relevé App Store le confirme quand il existe.
  if (published && (live?.price ?? 0) === 0) rows.push({ label: l.price, value: l.free });

  if (published) {
    rows.push({ label: l.ads, value: app.sdk.ads ? l.yes : l.no });
    rows.push({ label: l.iap, value: app.sdk.purchases ? l.iapYes : l.no });
  }

  if (facts?.offline === 'full') rows.push({ label: l.offline, value: l.offlineFull });
  if (facts?.offline === 'partial' && facts.offlineExcept) {
    const except = facts.offlineExcept[lang] ?? facts.offlineExcept.en;
    rows.push({ label: l.offline, value: l.offlinePartial.replace('{except}', except) });
  }

  if (facts?.signup) {
    rows.push({ label: l.signup, value: facts.signup === 'none' ? l.signupNone : l.signupOptional });
  }
  if (facts?.languages) rows.push({ label: l.languages, value: String(facts.languages) });

  if (live) {
    rows.push({
      label: l.version,
      value: l.versionValue
        .replace('{version}', live.version)
        .replace('{date}', formatUpdated(lang, live.updated)),
    });
    if (live.minimumOs) rows.push({ label: l.minimumOs, value: live.minimumOs });
    if (live.contentRating) rows.push({ label: l.rating, value: live.contentRating });
  }

  return rows;
}

export function AppFacts({ app, lang }: { app: AppData; lang: Lang }) {
  if (app.unlisted) return null;
  const rows = factRows(app, lang);
  if (rows.length < 3) return null;
  const l = LABELS[lang];
  const web = typeof app.store.web === 'string' ? app.store.web : app.store.web?.[lang];
  const links = [
    app.store.ios ? { href: app.store.ios, label: 'App Store' } : null,
    app.store.android ? { href: app.store.android, label: 'Google Play' } : null,
    web ? { href: web, label: l.playOnline } : null,
  ].filter((link): link is { href: string; label: string } => !!link);

  return (
    <section className={`${styles.section} ${styles.facts}`} aria-labelledby="facts-title">
      <div className={styles.inner}>
        <div className={`${styles.factsCard} reveal`} data-app={app.slug}>
          <h2 id="facts-title" className={styles.factsTitle}>
            {app.name} — {l.title}
          </h2>
          <dl className={styles.factsList}>
            {rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            {links.length > 0 && (
              <div>
                <dt>{l.links}</dt>
                <dd>
                  {links.map((link, i) => (
                    <span key={link.href}>
                      {i > 0 && <span aria-hidden="true"> · </span>}
                      <a href={link.href} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
                        {link.label}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
