import { llmsFullTxt } from '@/lib/llms';

/** Export statique : `/llms-full.txt` est écrit au build, depuis le registre du catalogue. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
