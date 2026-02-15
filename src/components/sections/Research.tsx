import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import type { ArticleMeta } from "@/types";
import Link from "next/link";

interface Props {
  articles: ArticleMeta[];
}

export default function Research({ articles }: Props) {
  return (
    <section id="research" className="py-24 px-6 max-w-5xl mx-auto">
      <AnimateOnScroll>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Research Notes
        </h2>
        <p className="text-lg mb-12" style={{ color: "var(--text-muted)" }}>
          Paper reading notes and technical deep-dives.
        </p>
      </AnimateOnScroll>

      <div className="grid sm:grid-cols-2 gap-6">
        {articles.map((a, i) => (
          <AnimateOnScroll key={a.slug} animation="fade-up" delay={i * 100}>
            <Link href={`/research/${a.slug}`}>
              <GlassCard className="h-full cursor-pointer">
                <div className="flex flex-wrap gap-2 mb-3">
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
                <h3 className="font-semibold mb-2" style={{ color: "var(--text)" }}>
                  {a.title}
                </h3>
                <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>
                  {a.summary}
                </p>
                <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                  {a.date}
                </span>
              </GlassCard>
            </Link>
          </AnimateOnScroll>
        ))}
      </div>

      {articles.length > 0 && (
        <AnimateOnScroll className="mt-8 text-center">
          <Link
            href="/research"
            className="inline-block px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text)" }}
          >
            View All Notes →
          </Link>
        </AnimateOnScroll>
      )}
    </section>
  );
}
