import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AboutPage } from '@/components/about/AboutPage';
import { ABOUT_COPY } from '@/content/about';
import { aboutMetadata } from '@/lib/metadata';

/**
 * `/fr/a-propos.html` — le studio, en français. Seuls l'anglais (`/about.html`)
 * et le français sont rédigés : aucune page de repli pour les autres langues.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: 'fr' }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return (await params).lang === 'fr' ? aboutMetadata('fr', ABOUT_COPY.fr) : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  if ((await params).lang !== 'fr') notFound();
  return <AboutPage lang="fr" />;
}
