// The content layer. Today it reads Markdown from content/articles; a headless CMS (Sanity)
// replaces the bodies of these functions without touching the pages.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type ArticleKind = "wpis" | "do-pobrania";

export type Article = {
  slug: string;
  title: string;
  lead: string;
  date: string; // ISO
  kind: ArticleKind;
  topic: string;
  status?: "szkic";
  file?: string; // for downloads
  html: string;
  words: number;
};

const DIR = path.join(process.cwd(), "content", "articles");

export function getArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readArticle(f.replace(/\.md$/, "")))
    .filter((a): a is Article => a !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | null {
  return readArticle(slug);
}

function readArticle(slug: string): Article | null {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  // Polish typesetting: a one-letter word never hangs at the end of a line
  const html = (marked.parse(content, { async: false }) as string).replace(/(?<=[\s(>])([aiouwz]) (?=\S)/gi, "$1\u00a0");
  return {
    slug,
    title: String(data.title ?? slug),
    lead: String(data.lead ?? ""),
    date: String(data.date ?? "1970-01-01"),
    kind: (data.kind as ArticleKind) ?? "wpis",
    topic: String(data.topic ?? ""),
    status: data.status === "szkic" ? "szkic" : undefined,
    file: data.file ? String(data.file) : undefined,
    html,
    words: content.split(/\s+/).filter(Boolean).length,
  };
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(d);
}
