import type { Metadata } from 'next';
import '../globals.css';
import { SiteShell } from '@/components/site/SiteShell';

/**
 * Layout racine des adresses sans préfixe : l'anglais, langue par défaut du
 * site depuis le 04/12/2026. Ces adresses sont celles du site historique
 * (`/apps/<slug>.html`, `/privacy/<slug>.html`), déclarées dans les fiches
 * store : elles ne bougent pas, seule leur langue a changé. Le français est
 * servi sous `/fr/…` par le groupe `(intl)`.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://appcraft31.app'),
  title: {
    default: 'AppCraft31 — mobile apps and games made in Toulouse',
    template: '%s · AppCraft31',
  },
  description:
    'Independent studio from Toulouse, France. Polished apps and games for iPhone and Android, upfront about what they do with your data.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
  openGraph: {
    siteName: 'AppCraft31',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/assets/logo.webp', width: 2816, height: 1536, alt: 'AppCraft31' }],
  },
  // Déclarée ici et nulle part ailleurs : au niveau d'une page, elle
  // remplacerait ce bloc au lieu de le compléter.
  twitter: { card: 'summary_large_image' },
};

export default function DefaultRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
