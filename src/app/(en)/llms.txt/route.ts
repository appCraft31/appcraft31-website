import { llmsTxt } from '@/lib/llms';

/** Export statique : `/llms.txt` est écrit au build, depuis le registre du catalogue. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
