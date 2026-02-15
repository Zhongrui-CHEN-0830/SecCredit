import type { ExperimentResult } from "@/types";

interface Props {
  data: ExperimentResult[];
  width?: number;
  height?: number;
}

export default function Chart({ data, width = 600, height = 300 }: Props) {
  if (data.length === 0) return null;

  const padding = { top: 30, right: 30, bottom: 50, left: 50 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.flatMap((d) => [d.federated, d.centralized]));
  const yMax = Math.ceil(maxVal * 10) / 10;

  const barGroupWidth = chartW / data.length;
  const barWidth = barGroupWidth * 0.3;
  const gap = barGroupWidth * 0.05;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[600px]" role="img" aria-label="Experiment comparison chart">
      {/* Y axis labels */}
      {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
        const y = padding.top + chartH * (1 - frac);
        const val = (yMax * frac).toFixed(2);
        return (
          <g key={frac}>
            <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="var(--surface-border)" strokeWidth="1" />
            <text x={padding.left - 8} y={y + 4} textAnchor="end" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-mono)">
              {val}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {data.map((d, i) => {
        const x = padding.left + i * barGroupWidth + barGroupWidth * 0.15;
        const fedH = (d.federated / yMax) * chartH;
        const cenH = (d.centralized / yMax) * chartH;

        return (
          <g key={d.label}>
            {/* Centralized bar */}
            <rect
              x={x}
              y={padding.top + chartH - cenH}
              width={barWidth}
              height={cenH}
              rx={4}
              fill="var(--text-muted)"
              opacity={0.5}
            />
            {/* Federated bar */}
            <rect
              x={x + barWidth + gap}
              y={padding.top + chartH - fedH}
              width={barWidth}
              height={fedH}
              rx={4}
              fill="var(--accent)"
            />
            {/* Label */}
            <text
              x={x + barWidth + gap / 2}
              y={height - padding.bottom + 20}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="11"
              fontFamily="var(--font-mono)"
            >
              {d.label}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <rect x={width - padding.right - 140} y={8} width={10} height={10} rx={2} fill="var(--text-muted)" opacity={0.5} />
      <text x={width - padding.right - 125} y={17} fill="var(--text-muted)" fontSize="11">Centralized</text>
      <rect x={width - padding.right - 60} y={8} width={10} height={10} rx={2} fill="var(--accent)" />
      <text x={width - padding.right - 45} y={17} fill="var(--text-muted)" fontSize="11">Federated</text>
    </svg>
  );
}
