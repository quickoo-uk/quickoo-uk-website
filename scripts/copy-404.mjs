// Vercel serves dist/spa/404.html with a real HTTP 404 status for any URL that
// no rewrite in vercel.json matches. It is a copy of the SPA shell, so the
// React app still loads and renders the NotFound page.
import { copyFileSync } from "node:fs";

copyFileSync("dist/spa/index.html", "dist/spa/404.html");
console.log("Copied dist/spa/index.html -> dist/spa/404.html");
