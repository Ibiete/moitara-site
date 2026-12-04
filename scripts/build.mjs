// Monta as páginas: src/pages/**/<nome>.html -> <nome>/index.html (index -> index.html).
// Cada página começa com um bloco de metadados em comentário:
// <!--meta title: ... | description: ... | nav: catalogo -->
// e usa <!-- @header --> e <!-- @footer -->.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const pagesDir = join(root, "src/pages");
const partial = (n) => readFileSync(join(root, "src/partials", `${n}.html`), "utf8");
const header = partial("doodles") + "\n" + partial("header");
const footer = partial("footer");
const head = partial("head");
const SITE = "https://moitara.social";

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

const urls = [];
for (const file of walk(pagesDir)) {
  let src = readFileSync(file, "utf8");
  const m = src.match(/^<!--meta([\s\S]*?)-->\s*/);
  const meta = {};
  if (m) {
    for (const part of m[1].split("|")) {
      const i = part.indexOf(":");
      if (i > 0) meta[part.slice(0, i).trim()] = part.slice(i + 1).trim();
    }
    src = src.slice(m[0].length);
  }
  const rel = relative(pagesDir, file).replace(/\.html$/, "");
  const outRel = rel === "index" ? "index.html" : rel === "404" ? "404.html" : rel.endsWith("/index") ? `${rel}.html` : `${rel}/index.html`;
  const path = outRel === "index.html" ? "/" : `/${outRel.replace(/index\.html$/, "")}`;
  const title = meta.title ? `${meta.title} · Moitará` : "Moitará · Experiência e Design Regenerativo";
  const description = meta.description || "Ecossistema de experiências e design regenerativo: criar experiências, fortalecer territórios e aproximar pessoas da natureza.";
  const image = meta.image || "/assets/img/hero.webp";
  const nav = meta.nav || "";
  const h = head
    .replaceAll("{{title}}", title)
    .replaceAll("{{description}}", description)
    .replaceAll("{{url}}", SITE + path)
    .replaceAll("{{image}}", SITE + image);
  const hdr = header.replace(`data-nav="${nav}"`, `data-nav="${nav}" aria-current="page"`);
  const html = `<!DOCTYPE html>\n<html lang="pt-BR">\n${h}\n<body class="${meta.body || ""}">\n${src.replace("<!-- @header -->", hdr).replace("<!-- @footer -->", footer)}\n</body>\n</html>\n`;
  const out = join(root, outRel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  if (!meta.noindex) urls.push(path);
  console.log("ok", outRel);
}

writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .sort()
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
