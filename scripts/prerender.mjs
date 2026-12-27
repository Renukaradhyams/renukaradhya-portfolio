// Runs after `vite build`: writes the rendered HTML into the built pages so
// visitors see the content before any JavaScript loads.
import { readFile, rm, writeFile } from "node:fs/promises";

const serverDir = new URL("../dist-ssr/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const placeholder = '<div id="root"></div>';

const { render } = await import(new URL("entry-server.js", serverDir).href);
const template = await readFile(new URL("index.html", dist), "utf8");
if (!template.includes(placeholder)) throw new Error("index.html has no empty #root element");

const page = (html, path) => html.replace(placeholder, () => `<div id="root">${render(path)}</div>`);

await writeFile(new URL("index.html", dist), page(template, "/"));

// Netlify serves 404.html, with a 404 status, for any unknown address.
const notFound = template
  .replace(/<title>.*?<\/title>/s, "<title>Page not found | Renukaradhya M S</title>")
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<link rel="preload" as="image"[^>]*>/, "")
  .replace("</title>", '</title>\n    <meta name="robots" content="noindex" />');
await writeFile(new URL("404.html", dist), page(notFound, "/404"));

await rm(serverDir, { recursive: true });
console.log("Prerendered index.html and 404.html");
