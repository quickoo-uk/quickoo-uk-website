// Build-time pre-rendering entry (see scripts/prerender.mjs).
// Renders one route to static HTML so search engines get the page's real
// text, title and description without running JavaScript. In the browser the
// app still starts from client/main.tsx and replaces this markup.
import { renderToString } from "react-dom/server";
import { Helmet } from "react-helmet";
import App from "./App";

export function render(url: string) {
  const html = renderToString(<App location={url} />);
  const helmet = Helmet.renderStatic();
  return {
    html,
    head: [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()]
      .filter(Boolean)
      .join("\n  "),
  };
}
