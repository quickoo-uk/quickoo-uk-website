// Build-time pre-rendering entry (see scripts/prerender.mjs).
// Renders one route to static HTML so search engines get the page's real
// text, title and description without running JavaScript. In the browser the
// app still starts from client/main.tsx and replaces this markup.
import { renderToString } from "react-dom/server";
import { Helmet } from "react-helmet";
import { QueryClient } from "@tanstack/react-query";
import App from "./App";
import { PAGE_SIZE } from "./pages/Blog";
import {
  buildBlogListResponse,
  buildSavedBlogResponse,
  savedBlogSlugs,
} from "../server/routes/uplift-blogs";

// Blog article pages to pre-render (articles saved in shared/blog-posts.ts).
export const blogRoutes = () => savedBlogSlugs().map((slug) => `/blog/${slug}`);

// The blog pages load their data with react-query; fill it in up front so
// the static HTML contains the article list / full article text.
const createPrefilledClient = (url: string) => {
  const client = new QueryClient();
  client.setQueryData(["uplift-blogs", 1], buildBlogListResponse(1, PAGE_SIZE));
  const article = url.match(/^\/blog\/([^/?#]+)$/);
  if (article) {
    const response = buildSavedBlogResponse(decodeURIComponent(article[1]));
    if (response) client.setQueryData(["uplift-blog", response.data.blog.slug], response);
  }
  return client;
};

export function render(url: string) {
  const html = renderToString(<App location={url} client={createPrefilledClient(url)} />);
  const helmet = Helmet.renderStatic();
  return {
    html,
    head: [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()]
      .filter(Boolean)
      .join("\n  "),
  };
}
