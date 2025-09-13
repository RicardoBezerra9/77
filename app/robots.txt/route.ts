export function GET() {
  return new Response("User-agent: *\nAllow: /\nSitemap: https://bateriason.exemplo/sitemap.xml", {
    headers: { "Content-Type": "text/plain" }
  });
}
