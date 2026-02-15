import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ArticleMeta } from "@/types";

const researchDir = path.join(process.cwd(), "content", "research");

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(researchDir)) return [];

  const files = fs.readdirSync(researchDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const raw = fs.readFileSync(path.join(researchDir, filename), "utf-8");
      const { data } = matter(raw);
      return {
        title: data.title ?? "",
        date: data.date ?? "",
        summary: data.summary ?? "",
        tags: data.tags ?? [],
        slug: filename.replace(/\.mdx$/, ""),
      } as ArticleMeta;
    })
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getArticleBySlug(slug: string) {
  const filePath = path.join(researchDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      title: data.title ?? "",
      date: data.date ?? "",
      summary: data.summary ?? "",
      tags: data.tags ?? [],
      slug,
    } as ArticleMeta,
    content,
  };
}
