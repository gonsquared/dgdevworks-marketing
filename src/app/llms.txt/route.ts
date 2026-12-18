import { llmsTxt } from "@/lib/aeo";

// Required for static export (`output: 'export'`): rendered once at build time
// to out/llms.txt.
export const dynamic = "force-static";

/** Serves /llms.txt, the Markdown brief for LLM crawlers (see src/lib/aeo.ts). */
export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
