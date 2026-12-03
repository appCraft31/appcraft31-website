import type { Metadata } from 'next';
import { MOOD_COPY } from '@/components/mood/copy';
import { MoodPage } from '@/components/mood/MoodPage';
import { moodMetadata } from '@/lib/metadata';
import { moodUrls } from '@/lib/mood';

/** `/humeur.html` — une humeur, et les jeux du studio qui vont avec (lien des bios). */
export const metadata: Metadata = moodMetadata('fr', MOOD_COPY.fr, moodUrls());

export default function Page() {
  return <MoodPage lang="fr" />;
}
