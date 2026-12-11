import type { Metadata } from 'next';
import { AboutPage } from '@/components/about/AboutPage';
import { ABOUT_COPY } from '@/content/about';
import { aboutMetadata } from '@/lib/metadata';

/** `/about.html` — le studio, en anglais (langue par défaut). */
export const metadata: Metadata = aboutMetadata('en', ABOUT_COPY.en);

export default function Page() {
  return <AboutPage lang="en" />;
}
