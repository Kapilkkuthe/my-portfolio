import type { APIRoute } from "astro";
import site from "../data/site.json";
import {
  formatIsoDate,
  getSortedPosts,
  POSTS_PER_PAGE,
} from "../utils/blog";

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const year = new Date().getFullYear();
  const lastModStatic = `${year}-08-02`;
  const lastPage = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

  const urls: string[] = [
    `  <url>
    <loc>${site.url}/</loc>
    <lastmod>${lastModStatic}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>`,
    `  <url>
    <loc>${site.url}/blog/</loc>
    <lastmod>${lastModStatic}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
  ];

  for (let page = 2; page <= lastPage; page++) {
    urls.push(`  <url>
    <loc>${site.url}/blog/page/${page}/</loc>
    <lastmod>${lastModStatic}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  for (const post of posts) {
    urls.push(`  <url>
    <loc>${site.url}/blog/${post.id}/</loc>
    <lastmod>${formatIsoDate(post.data.date)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
