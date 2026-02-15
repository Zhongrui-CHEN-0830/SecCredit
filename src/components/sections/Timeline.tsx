import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlowBorder from "@/components/ui/GlowBorder";
import type { Milestone } from "@/types";

interface Props {
  data: Milestone[];
}

export default function Timeline({ data }: Props) {
  return (
    <section id="timeline" className="py-24 px-6 max-w-4xl mx-auto">
      <AnimateOnScroll>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Project Roadmap
        </h2>
        <p className="text-lg mb-12" style={{ color: "var(--text-muted)" }}>
          From literature review to production pipeline.
        </p>
      </AnimateOnScroll>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[19px] top-0 bottom-0 w-px"
          style={{ background: "var(--surface-border)" }}
        />

        <div className="space-y-8">
          {data.map((m, i) => (
            <AnimateOnScroll key={m.version} animation="expand" delay={i * 80}>
              <div className="flex gap-6 items-start">
                {/* Dot */}
                <div className="relative z-10 mt-1.5 flex-shrink-0">
                  <div
                    className="w-[10px] h-[10px] rounded-full"
                    style={{
                      background: m.current ? "var(--glow)" : "var(--accent)",
                      boxShadow: m.current ? "0 0 12px var(--glow)" : "none",
                    }}
                  />
                </div>

                {/* Card */}
                {m.current ? (
                  <GlowBorder className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm font-bold" style={{ color: "var(--glow)" }}>
                        {m.version}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>
                        Current
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{m.date}</span>
                    </div>
                    <h3 className="font-semibold mb-1" style={{ color: "var(--text)" }}>{m.title}</h3>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{m.description}</p>
                  </GlowBorder>
                ) : (
                  <div className="flex-1 glass rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm font-bold" style={{ color: "var(--accent)" }}>
                        {m.version}
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{m.date}</span>
                    </div>
                    <h3 className="font-semibold mb-1" style={{ color: "var(--text)" }}>{m.title}</h3>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{m.description}</p>
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
