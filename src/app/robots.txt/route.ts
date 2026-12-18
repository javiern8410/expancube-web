import { site } from "@/config/site";

// A route instead of robots.ts: the Metadata API cannot write Content-Signal.
// Content-Signal (contentsignals.org): search engines and AI answers may use
// the site; training AI models on it is not allowed.
export function GET() {
  const body = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
