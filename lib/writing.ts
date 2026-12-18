import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Articles are Markdown files in content/writing. They are read at build time.
// Every article gets a page at /writing/<slug>. The front matter line
// "featured: true" or "featured: false" only controls the /writing list.

export type Article = {
  title: string;
  slug: string;
  date: string; // YYYY-MM-DD
  summary: string;
  topic: string;
  featured: boolean;
  image: ArticleImage | null; // optional "image" in front matter
  body: string;
};

export type ArticleImage = {
  src: string; // path under public/, e.g. /images/field-notes/x.svg
  alt: string; // the SVG's aria-label
  width: number;
  height: number;
};

const dir = path.join(process.cwd(), "content", "writing");
const publicDir = path.join(process.cwd(), "public");

// The image must be an SVG in public/ whose <svg> tag has an aria-label;
// that label becomes the alt text wherever the image appears.
function readImage(src: string, fail: (problem: string) => never): ArticleImage {
  if (!/^\/[A-Za-z0-9._\/-]+\.svg$/.test(src) || src.includes("..")) {
    fail('"image" must be a path to an .svg file in public, like /images/field-notes/x.svg');
  }
  const file = path.join(publicDir, src);
  if (!fs.existsSync(file)) fail(`"image" file not found: public${src}`);

  const svgTag = fs.readFileSync(file, "utf8").match(/<svg\b[^>]*>/)?.[0] ?? "";
  const attr = (name: string) =>
    svgTag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]?.trim() ?? "";

  const alt = attr("aria-label")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
  if (!alt) fail(`public${src} needs an aria-label on its <svg> tag (used as alt text)`);

  // Size from width/height, else from the viewBox, so the page doesn't jump.
  const box = attr("viewBox").split(/[\s,]+/).map(Number);
  const width = Number(attr("width")) || box[2] || 1200;
  const height = Number(attr("height")) || box[3] || 630;

  return { src, alt, width, height };
}

const maxFeatured = 3;

// Mistakes in front matter stop the build and name the file, so a bad article
// never goes live half-finished.
function readArticle(file: string): Article {
  const fail = (problem: string): never => {
    throw new Error(`content/writing/${file}: ${problem}`);
  };

  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));

  const text = (key: string): string => {
    const value: unknown = data[key];
    return typeof value === "string" && value.trim()
      ? value.trim()
      : fail(`"${key}" is missing or is not text`);
  };

  const slug = text("slug");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail('"slug" may only use lowercase letters, numbers and single hyphens');
  }

  // YAML turns an unquoted 2026-12-16 into a Date; a quoted one stays text.
  const date =
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : text("date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    fail('"date" must look like 2026-12-16');
  }

  if (typeof data.featured !== "boolean") {
    fail('"featured" must be true or false, without quotes');
  }

  return {
    title: text("title"),
    slug,
    date,
    summary: text("summary"),
    topic: text("topic"),
    featured: data.featured,
    image: data.image === undefined || data.image === null ? null : readImage(text("image"), fail),
    body: content,
  };
}

// All articles, newest first.
export function getArticles(): Article[] {
  const articles = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map(readArticle)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

  const slugs = new Set<string>();
  for (const { slug } of articles) {
    if (slugs.has(slug)) throw new Error(`content/writing: two articles use the slug "${slug}"`);
    slugs.add(slug);
  }
  return articles;
}

export function getFeaturedArticles(): Article[] {
  return getArticles()
    .filter((a) => a.featured)
    .slice(0, maxFeatured);
}

// For headings: a non-breaking space before each em dash, so a line never
// starts with "—" (the dash stays at the end of the line above).
export function displayTitle(title: string): string {
  return title.replace(/\s+—/g, "\u00a0—");
}

// UTC, so the date never shifts a day with the build machine's time zone.
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
