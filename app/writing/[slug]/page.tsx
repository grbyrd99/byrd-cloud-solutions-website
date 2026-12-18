import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Markdown, { type Components } from "react-markdown";
import BookCallLink from "../../components/BookCallLink";
import { pageMetadata } from "@/lib/metadata";
import { btnPrimary } from "@/lib/ui";
import { displayTitle, formatDate, getArticles } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

// Static export: build a page for every article, featured or not, so older
// articles keep their URL. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

async function findArticle(params: Props["params"]) {
  const { slug } = await params;
  return getArticles().find((a) => a.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary, slug } = await findArticle(params);
  return pageMetadata({ title, description: summary, path: `/writing/${slug}` });
}

// Markdown elements in the site's existing styles. The page title is the only
// h1, so a "#" heading in an article becomes an h2.
const h2 = "pt-4 text-2xl font-bold text-navy-800";
const components: Components = {
  h1: ({ children }) => <h2 className={h2}>{children}</h2>,
  h2: ({ children }) => <h2 className={h2}>{children}</h2>,
  h3: ({ children }) => (
    <h3 className="pt-2 text-xl font-semibold text-navy-800">{children}</h3>
  ),
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-6">{children}</ol>,
  strong: ({ children }) => (
    <strong className="font-semibold text-navy-800">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-semibold text-accent-strong underline underline-offset-4 hover:no-underline"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="space-y-5 border-l-4 border-accent pl-5">{children}</blockquote>
  ),
};

export default async function ArticlePage({ params }: Props) {
  const article = await findArticle(params);

  return (
    <article>
      <header className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="font-medium text-accent-soft">{article.topic}</p>
          <h1 className="mt-3 max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-5xl">
            {displayTitle(article.title)}
          </h1>
          <p className="mt-5 text-slate-200">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {article.image && (
          <Image
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            preload
            className="mb-10 h-auto w-full max-w-3xl rounded-2xl"
          />
        )}
        <div className="max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
          <Markdown components={components}>{article.body}</Markdown>
        </div>
      </div>

      <footer className="on-dark bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-lg leading-8 text-slate-200">
            Gary Byrd, CISSP, owns Byrd Cloud Solutions in St. Louis. He helps businesses of 10
            to 250 people use AI tools like Microsoft Copilot safely.
          </p>
          <BookCallLink className={`${btnPrimary} shrink-0`} />
        </div>
      </footer>
    </article>
  );
}
