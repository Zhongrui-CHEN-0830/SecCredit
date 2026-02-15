import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlassCard from "@/components/ui/GlassCard";

const points = [
  {
    title: "Privacy-First",
    desc: "Financial data never leaves institutional boundaries. Models are trained locally and only aggregated parameters are shared.",
  },
  {
    title: "Regulatory Compliant",
    desc: "Designed with GDPR and financial data protection regulations in mind. Differential privacy provides formal guarantees.",
  },
  {
    title: "Production-Ready",
    desc: "From research prototype to deployment pipeline — covering model versioning, fairness auditing, and explainability.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <AnimateOnScroll>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          What is SecureCredit?
        </h2>
        <p className="text-lg mb-12 max-w-3xl" style={{ color: "var(--text-muted)" }}>
          SecureCredit explores how Federated Learning can enable collaborative credit scoring
          across financial institutions — without compromising user privacy. It sits at the
          intersection of distributed machine learning, privacy-preserving computation, and
          financial AI.
        </p>
      </AnimateOnScroll>

      <div className="grid sm:grid-cols-3 gap-6">
        {points.map((p, i) => (
          <AnimateOnScroll key={p.title} animation="pop-in" delay={i * 120}>
            <GlassCard>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--accent)" }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {p.desc}
              </p>
            </GlassCard>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
