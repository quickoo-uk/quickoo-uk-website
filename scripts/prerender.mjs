// Pre-renders the public pages into static HTML at build time.
//
// Why: the site is a React SPA, so every URL used to return the same empty
// shell (one title, no description, no text). Google renders that late and
// partly; Bing and AI search engines barely at all. This writes
// dist/spa/<route>/index.html for each public route with that page's own
// <title>, description, canonical URL and full body text already in the HTML.
// In the browser, client/main.tsx still starts the app as before.
//
// Runs after `vite build` (client) and `vite build --ssr` (dist/ssr).
// A route that fails to render keeps the plain SPA shell, so a failure here
// never breaks the site; it is only logged.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist/spa";

// The route list is kept in one place: STATIC_PATHS in api/sitemap.ts.
const sitemapSource = readFileSync("api/sitemap.ts", "utf8");
const listMatch = sitemapSource.match(/const STATIC_PATHS = \[([\s\S]*?)\];/);
if (!listMatch) throw new Error("prerender: STATIC_PATHS not found in api/sitemap.ts");
const routes = [...listMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const template = readFileSync(join(DIST, "index.html"), "utf8");
// Routes that are not pre-rendered (booking, admin, blog articles, landing
// pages) are rewritten to this untouched SPA shell in vercel.json, because
// index.html itself becomes the pre-rendered homepage below.
writeFileSync(join(DIST, "app-shell.html"), template);
const { render, blogRoutes } = await import(pathToFileURL("dist/ssr/entry-server.js").href);
// Blog articles saved in shared/blog-posts.ts are pre-rendered too.
routes.push(...blogRoutes());

// Tags the page sets itself (via react-helmet) are removed from the shell so
// each page has exactly one title, description, canonical and og:url.
const stripShellTags = (html) =>
  html
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta name="description"[^>]*>/, "")
    .replace(/\s*<meta property="og:url"[^>]*>/, "")
    .replace(/\s*<link rel="canonical"[^>]*>/, "");

let ok = 0;
const failed = [];
for (const route of routes) {
  try {
    const { html, head } = render(route);
    if (!html || html.length < 500) throw new Error(`render too short (${html.length} chars)`);
    const page = stripShellTags(template)
      .replace("</head>", `  ${head}\n</head>`)
      .replace(
        '<div id="root" style="overflow-x: hidden; max-width: 100vw;"></div>',
        `<div id="root" style="overflow-x: hidden; max-width: 100vw;">${html}</div>`,
      );
    const file = route === "/" ? join(DIST, "index.html") : join(DIST, route.slice(1), "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page);
    ok += 1;
  } catch (error) {
    failed.push(`${route}: ${error?.message ?? error}`);
  }
}

console.log(`prerender: ${ok}/${routes.length} pages written`);
for (const line of failed) console.warn(`prerender: kept SPA shell for ${line}`);
