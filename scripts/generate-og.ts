#!/usr/bin/env tsx
// Renders the 1200x630 Open Graph images: static/og.png for the site and
// static/og/blog/<file-slug>.png for each post (the slug the URL uses).
// Uses Playwright's Chromium so the images get the site's own fonts.
import { mkdirSync, readFileSync, readdirSync } from "fs";
import { join } from "path";
import { chromium } from "playwright";
import { site } from "../src/lib/site";

const root = process.cwd();
const blogDir = join(root, "src/content/blog");
const outDir = join(root, "static/og/blog");
const domain = new URL(site.url).host;

// Inlined as data URLs: a setContent page may not load file:// fonts.
const font = (p: string) =>
  `data:font/woff2;base64,${readFileSync(join(root, "node_modules", p)).toString("base64")}`;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Frontmatter values are quoted strings or a JSON-style array; that is all we read.
function frontmatter(src: string): Record<string, string | string[]> {
  const block = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const out: Record<string, string | string[]> = {};
  for (const line of block.split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    const raw = m[2].trim();
    try {
      out[m[1]] = JSON.parse(raw);
    } catch {
      out[m[1]] = raw.replace(/^"|"$/g, "");
    }
  }
  return out;
}

interface Card {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
}

function html(c: Card): string {
  // Long titles step down so they still fit in three lines.
  const titleSize = c.title.length > 70 ? 56 : c.title.length > 45 ? 64 : 80;
  return `<!doctype html><html><head><style>
@font-face { font-family: Inter; src: url(${font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}); font-weight: 100 900; }
@font-face { font-family: Plex; src: url(${font("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2")}); font-weight: 500; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #0a0a0a; color: #f5f5f5; font-family: Inter;
  border-top: 8px solid #62ba1b; padding: 72px 80px 64px; display: flex; flex-direction: column; }
.eyebrow { font-family: Plex; font-weight: 500; font-size: 26px; letter-spacing: 3px; color: #62ba1b; text-transform: uppercase; }
h1 { margin-top: 28px; font-size: ${titleSize}px; line-height: 1.1; font-weight: 800; letter-spacing: -1.5px;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.sub { margin-top: 24px; font-size: 30px; line-height: 1.35; color: #a3a3a3;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.foot { margin-top: auto; display: flex; justify-content: space-between; font-family: Plex; font-weight: 500; font-size: 26px; }
.foot span:last-child { color: #a3a3a3; }
</style></head><body>
<div class="eyebrow">${esc(c.eyebrow)}</div>
<h1>${esc(c.title)}</h1>
<div class="sub">${esc(c.subtitle)}</div>
<div class="foot"><span>${esc(domain)}</span><span>${esc(c.footer)}</span></div>
</body></html>`;
}

async function main(): Promise<void> {
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

  const render = async (card: Card, file: string) => {
    await page.setContent(html(card), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: file });
    console.log(`🖼️  ${file.replace(root + "/", "")}`);
  };

  await render(
    {
      eyebrow: site.title,
      title: site.name,
      subtitle: "AI R&D at Micromeet · Rust infrastructure · Indonesia",
      footer: "",
    },
    join(root, "static/og.png"),
  );

  for (const name of readdirSync(blogDir).filter((f) => f.endsWith(".svx"))) {
    const fm = frontmatter(readFileSync(join(blogDir, name), "utf-8"));
    const tags = Array.isArray(fm.tags) ? fm.tags.slice(0, 3).join(" · ") : "";
    await render(
      {
        eyebrow: tags || "Writing",
        title: String(fm.title ?? name),
        subtitle: String(fm.excerpt ?? ""),
        footer: `${site.name} · ${fm.readTime ?? ""}`,
      },
      join(outDir, name.replace(/\.svx$/, ".png")),
    );
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
