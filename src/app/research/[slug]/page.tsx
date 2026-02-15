import { getAllArticles, getArticleBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import mdxComponents from "@/components/mdx/MdxComponents";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-6 max-w-3xl mx-auto min-h-screen">
        <Link href="/research" className="text-sm mb-8 inline-block" style={{ color: "var(--accent)" }}>
          ← All Notes
        </Link>

        <div className="flex flex-wrap gap-2 mb-4">
          {article.meta.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: "var(--text)" }}>
          {article.meta.title}
        </h1>
        <p className="text-sm font-mono mb-10" style={{ color: "var(--text-muted)" }}>
          {article.meta.date}
        </p>

        <article className="prose-custom">
          <MDXRemote source={article.content} components={mdxComponents} />
        </article>
      </main>
      <Footer />
    </>
  );
}
