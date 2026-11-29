// GitHub Pages has no server-side routing, so an SPA route like /services
// only resolves via the 404.html fallback — which serves the right content
// but with an HTTP 404 status. Google will not index a 404, so every page
// except the homepage stayed out of the index.
//
// Fix: emit a real dist/<route>/index.html for each route. GitHub Pages then
// serves it directly with a 200. 404.html stays as a genuine catch-all.
//
// Each copy also gets its own page's title, description, canonical link and
// social-preview tags (from src/pageMeta.js), so crawlers and link previews
// that don't run JavaScript stop seeing the homepage's tags on every page.
// And each copy preloads its own page's code, so a direct visit to
// /contact/ fetches it alongside the main bundle instead of after it — no
// blank page while the second request waits for the first.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_DESC,
  PAGE_META,
  SITE_URL,
  fullTitle,
} from "../src/pageMeta.js";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

// Vite's manifest maps each page module to its built chunk and the shared
// chunks it imports. It is only needed here, so it isn't published.
const manifestPath = join(dist, ".vite", "manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
rmSync(join(dist, ".vite"), { recursive: true, force: true });

// Chunks index.html already loads don't need preloading again.
const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
const alreadyLoaded = new Set([entryKey, ...(manifest[entryKey]?.imports || [])]);

function chunksFor(key, seen = new Set()) {
  if (!manifest[key] || seen.has(key) || alreadyLoaded.has(key)) return seen;
  seen.add(key);
  for (const dep of manifest[key].imports || []) chunksFor(dep, seen);
  return seen;
}

const escapeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Replace the content of one tag, and fail the build if it's missing —
// a silent no-op would ship the homepage's tags again.
function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`postbuild: ${label} not found in index.html`);
  return html.replace(pattern, replacement);
}

function renderPage(path, meta) {
  const title = escapeAttr(fullTitle(meta.title));
  const desc = escapeAttr(meta.description || DEFAULT_DESC);
  const url = `${SITE_URL}${path}`;
  let html = template;

  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, "<title>");
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`, "description");
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, "canonical");
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, "og:url");
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, "og:title");
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`, "og:description");
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, "twitter:title");
  html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`, "twitter:description");

  const preloads = [...chunksFor(meta.source)]
    .map((key) => `    <link rel="modulepreload" crossorigin href="/${manifest[key].file}">`)
    .join("\n");
  if (preloads) html = html.replace(/\n\s*<\/head>/, `\n${preloads}\n  </head>`);

  return html;
}

// Routes come from public/sitemap.xml so the two can't drift apart; every
// sitemap route must have an entry in src/pageMeta.js.
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname)
  .filter((p) => p !== "/");

for (const route of routes) {
  const meta = PAGE_META[route];
  if (!meta) throw new Error(`postbuild: ${route} is in sitemap.xml but not in src/pageMeta.js`);
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), renderPage(route, meta));
}

// The homepage keeps the tags written in index.html. The catch-all gets the
// untouched template too: it serves unknown URLs, so it shouldn't claim to
// be any particular page.
writeFileSync(join(dist, "404.html"), template);

console.log(`✓ prerendered ${routes.length} routes with their own meta tags + 404 fallback`);
