import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import type { TechItem } from "@/types";

interface Props {
  data: TechItem[];
}

const categoryLabels: Record<string, string> = {
  fl: "Federated Learning",
  ml: "Machine Learning",
  backend: "Backend",
  frontend: "Frontend",
};

const categoryOrder = ["fl", "ml", "backend", "frontend"];

export default function TechStack({ data }: Props) {
  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: data.filter((d) => d.category === cat),
  }));

  return (
    <section id="techstack" className="py-24 px-6 max-w-5xl mx-auto">
      <AnimateOnScroll>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
          Tech Stack
        </h2>
        <p className="text-lg mb-12" style={{ color: "var(--text-muted)" }}>
          Tools and frameworks powering SecureCredit.
        </p>
      </AnimateOnScroll>

      <div className="space-y-10">
        {grouped.map((group) => (
          <div key={group.category}>
            <AnimateOnScroll>
              <h3 className="text-sm font-mono font-medium uppercase tracking-wider mb-4" style={{ color: "var(--accent)" }}>
                {group.label}
              </h3>
            </AnimateOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.items.map((item, i) => (
                <AnimateOnScroll key={item.name} animation="pop-in" delay={i * 80}>
                  <GlassCard className="h-full">
                    <h4 className="font-semibold mb-1" style={{ color: "var(--text)" }}>
                      {item.name}
                    </h4>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {item.description}
                    </p>
                  </GlassCard>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
