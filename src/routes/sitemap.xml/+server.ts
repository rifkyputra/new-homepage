import { loadBlogPosts } from "$lib/blog";
import { site } from "$lib/site";

export const prerender = true;

export async function GET() {
  const posts = await loadBlogPosts();
  const pages = ["/", "/consulting", "/my-projects", "/blog", "/contact"].map((path) => ({ path, lastmod: undefined as string | undefined }));
  const urls = [...pages, ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.metadata.date }))];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${site.url}${u.path === "/" ? "/" : u.path}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
