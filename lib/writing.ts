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
  body: string;
};

const dir = path.join(process.cwd(), "content", "writing");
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

// UTC, so the date never shifts a day with the build machine's time zone.
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
