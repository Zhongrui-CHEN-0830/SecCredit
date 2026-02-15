import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import Chart from "@/components/ui/Chart";
import type { ExperimentResult } from "@/types";

interface Props {
  data: ExperimentResult[];
}

export default function Experiments({ data }: Props) {
  return (
    <section id="experiments" className="py-24 px-6 max-w-5xl mx-auto">
      <AnimateOnScroll>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Experiments
        </h2>
        <p className="text-lg mb-12" style={{ color: "var(--text-muted)" }}>
          Centralized vs. Federated model performance comparison.
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll animation="expand">
        <GlassCard hover={false} className="flex flex-col items-center">
          <Chart data={data} />
          <p className="text-sm mt-6 text-center max-w-lg" style={{ color: "var(--text-muted)" }}>
            Federated models achieve competitive performance while keeping data decentralized.
            The privacy-utility trade-off is within acceptable bounds for credit scoring applications.
          </p>
        </GlassCard>
      </AnimateOnScroll>

      {/* Metric cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
        {data.map((d, i) => (
          <AnimateOnScroll key={d.label} animation="pop-in" delay={i * 80}>
            <GlassCard className="text-center">
              <p className="text-xs font-mono uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                {d.label}
              </p>
              <p className="text-2xl font-bold" style={{ color: "var(--accent)" }}>
                {d.federated.toFixed(2)}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                vs {d.centralized.toFixed(2)} centralized
              </p>
            </GlassCard>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
