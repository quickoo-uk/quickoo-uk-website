import type { IncomingMessage, ServerResponse } from "node:http";
import { BLOG_POSTS } from "../shared/blog-posts.js";

// Served at /sitemap.xml (see the rewrite in vercel.json).
// Lists the site's public pages plus every published blog article from UpliftAI.
// Keep STATIC_PATHS in step with the routes in client/App.tsx and vercel.json.

const SITE_URL = "https://www.quickoo.co.uk";
const UPLIFT_API_BASE_URL = "https://api.upliftai.co/api/public/v1";

// Articles hidden from the site; keep in step with server/routes/uplift-blogs.ts.
const HIDDEN_BLOG_SLUGS = new Set([
  "london-wedding-car-hire-guide",
  "vintage-wedding-car-planning-wedding-transport",
]);

const STATIC_PATHS = [
  "/",
  "/heathrow-chauffeur-service",
  "/airport-chauffeur-service-london",
  "/hourly-chauffeur-hire-london",
  "/executive-car-service-london",
  "/windsor-ascot-chauffeur",
  "/about",
  "/contact",
  "/get-quotes",
  "/book-fleet",
  "/book-now",
  "/blog",
  "/faq",
  "/privacy-policy",
  "/terms-and-conditions",
  "/why-choose/safety-first",
  "/why-choose/transparent-pricing",
  "/why-choose/luxury-fleet",
  "/why-choose/elite-chauffeurs",
  "/services/airport-transfers",
  "/services/corporate-travel",
  "/services/special-events",
  "/services/city-tours",
  "/services/private-jet-chauffeur",
  "/services/london-cruise-transfer",
  "/fleet/executive-cars",
  "/fleet/luxury-vip",
  "/fleet/premium-suvs",
  "/fleet/business-vans",
  "/fleet/special-vehicles",
  "/fleet/electric-cars",
  "/services/city-tours/london-eye",
  "/services/city-tours/tower-of-london",
  "/services/city-tours/buckingham-palace",
  "/services/city-tours/big-ben",
  "/services/city-tours/british-museum",
  "/services/city-tours/tower-bridge",
  "/services/city-tours/westminster-abbey",
  "/services/city-tours/st-pauls-cathedral",
  "/services/city-tours/trafalgar-square",
  "/services/city-tours/hyde-park",
];

type BlogEntry = { slug: string; updatedAt?: string };

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

async function fetchBlogEntries(): Promise<BlogEntry[]> {
  const token = process.env.UPLIFTAI_API_TOKEN?.trim();
  if (!token) return [];

  const entries: BlogEntry[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await fetch(`${UPLIFT_API_BASE_URL}/blogs?page=${page}&limit=100`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) break;
    const body = (await response.json()) as {
      success?: boolean;
      data?: {
        blogs?: { slug?: string; status?: string; updatedAt?: string }[];
        pagination?: { totalPages?: number };
      };
    };
    if (!body.success || !body.data?.blogs) break;

    for (const blog of body.data.blogs) {
      if (blog.slug && (!blog.status || blog.status === "PUBLISH") && !HIDDEN_BLOG_SLUGS.has(blog.slug)) {
        entries.push({ slug: blog.slug, updatedAt: blog.updatedAt });
      }
    }
    totalPages = body.data.pagination?.totalPages ?? 1;
    page += 1;
  } while (page <= totalPages && page <= 20);

  return entries;
}

const urlEntry = (path: string, lastmod?: string) => {
  const date = lastmod ? new Date(lastmod) : null;
  const lastmodTag =
    date && !Number.isNaN(date.getTime())
      ? `\n    <lastmod>${date.toISOString().slice(0, 10)}</lastmod>`
      : "";
  return `  <url>\n    <loc>${escapeXml(SITE_URL + path)}</loc>${lastmodTag}\n  </url>`;
};

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  let blogs: BlogEntry[] = [];
  try {
    blogs = await fetchBlogEntries();
  } catch (error) {
    // A blog outage must not take the sitemap down: serve the static pages.
    console.error("Sitemap: failed to load blog articles", error);
  }

  // Articles saved in the site come first; UpliftAI adds any newer ones while
  // its token is still configured.
  const saved: BlogEntry[] = BLOG_POSTS.filter((blog) => !HIDDEN_BLOG_SLUGS.has(blog.slug)).map((blog) => ({
    slug: blog.slug,
    updatedAt: blog.updatedAt || blog.publishDate,
  }));
  const savedSlugs = new Set(saved.map((blog) => blog.slug));
  blogs = [...saved, ...blogs.filter((blog) => !savedSlugs.has(blog.slug))];

  const urls = [
    ...STATIC_PATHS.map((path) => urlEntry(path)),
    ...blogs.map((blog) => urlEntry(`/blog/${encodeURIComponent(blog.slug)}`, blog.updatedAt)),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(xml);
}
