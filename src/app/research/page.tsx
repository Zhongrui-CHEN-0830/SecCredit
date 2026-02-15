import { getAllArticles } from "@/lib/mdx";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function ResearchPage() {
  const articles = getAllArticles();

  return (
    <>
      <Header />
      <main className="pt-24 pb-12 px-6 max-w-4xl mx-auto min-h-screen">
        <AnimateOnScroll>
          <Link href="/" className="text-sm mb-8 inline-block" style={{ color: "var(--accent)" }}>
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
            Research Notes
          </h1>
          <p className="text-lg mb-12" style={{ color: "var(--text-muted)" }}>
            Paper reading notes, technical deep-dives, and experiment logs.
          </p>
        </AnimateOnScroll>

        <div className="space-y-6">
          {articles.map((a, i) => (
            <AnimateOnScroll key={a.slug} animation="fade-up" delay={i * 80}>
              <Link href={`/research/${a.slug}`}>
                <GlassCard>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {a.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-semibold mb-1" style={{ color: "var(--text)" }}>
                    {a.title}
                  </h2>
                  <p className="text-sm mb-2" style={{ color: "var(--text-muted)" }}>
                    {a.summary}
                  </p>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    {a.date}
                  </span>
                </GlassCard>
              </Link>
            </AnimateOnScroll>
          ))}

          {articles.length === 0 && (
            <p style={{ color: "var(--text-muted)" }}>No articles yet. Check back soon.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
