// LOCKED INTERFACE (SEO session). Blog posts are Markdown files with YAML frontmatter:
//   content/blog/en/<slug>.md   -> /blog/<slug>/
//   content/blog/ms/<slug>.md   -> /ms/blog/<slug>/
// Frontmatter (all required unless marked optional):
//   title, description (<=155 chars), date (YYYY-MM-DD), updated? (YYYY-MM-DD),
//   lang ("en" | "ms"), slug (must equal the file name), pair? (slug of the other-language version),
//   hero (image key from public/images/manifest.json), heroAlt,
//   keywords? (string[]), outlets? (outlet slugs this post is relevant to),
//   faq? ([{ q, a }]) rendered as a visible Q&A block (NOT FAQPage schema).
import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Lang } from "./seo";

export interface PostMeta {
  slug: string;
  lang: Lang;
  title: string;
  description: string;
  date: string;
  updated?: string;
  pair?: string;
  hero: string;
  heroAlt: string;
  keywords: string[];
  outlets: string[];
  faq: { q: string; a: string }[];
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
}

const ROOT = path.join(process.cwd(), "content", "blog");

/** URL path of a post. */
export const postPath = (lang: Lang, slug: string) =>
  lang === "ms" ? `/ms/blog/${slug}/` : `/blog/${slug}/`;

function load(lang: Lang, file: string): Post {
  const raw = fs.readFileSync(path.join(ROOT, lang, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  const words = content.split(/\s+/).filter(Boolean).length;
  const toDate = (v: unknown) =>
    v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : undefined;
  return {
    slug,
    lang,
    title: String(data.title),
    description: String(data.description),
    date: toDate(data.date)!,
    updated: toDate(data.updated),
    pair: data.pair ? String(data.pair) : undefined,
    hero: String(data.hero),
    heroAlt: String(data.heroAlt ?? ""),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    outlets: Array.isArray(data.outlets) ? data.outlets.map(String) : [],
    faq: Array.isArray(data.faq)
      ? data.faq.map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) }))
      : [],
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html: marked.parse(content, { async: false }) as string,
  };
}

/** All posts in a language, newest first. Returns [] if the folder doesn't exist yet. */
export function getAllPosts(lang: Lang): Post[] {
  const dir = path.join(ROOT, lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => load(lang, f))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(lang: Lang, slug: string): Post | undefined {
  const file = path.join(ROOT, lang, `${slug}.md`);
  return fs.existsSync(file) ? load(lang, `${slug}.md`) : undefined;
}
