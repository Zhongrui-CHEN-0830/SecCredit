export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* CSS Network Animation Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="w-full h-full opacity-30" viewBox="0 0 800 600">
          {/* Network lines */}
          {[
            [150, 200, 400, 150],
            [400, 150, 650, 250],
            [150, 200, 350, 400],
            [350, 400, 650, 250],
            [400, 150, 350, 400],
            [650, 250, 500, 450],
            [350, 400, 500, 450],
            [150, 200, 250, 380],
            [250, 380, 350, 400],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={`line-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="var(--accent)"
              strokeWidth="1"
              style={{
                animation: `pulse-line 3s ease-in-out ${i * 0.3}s infinite`,
              }}
            />
          ))}
          {/* Network nodes */}
          {[
            [150, 200], [400, 150], [650, 250],
            [350, 400], [500, 450], [250, 380],
          ].map(([cx, cy], i) => (
            <circle
              key={`node-${i}`}
              cx={cx} cy={cy} r={i === 1 ? 8 : 5}
              fill={i === 1 ? "var(--accent)" : "var(--glow)"}
              style={{
                animation: `float-node ${4 + i * 0.5}s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
          {/* Data flow dashes */}
          {[
            [150, 200, 400, 150],
            [400, 150, 650, 250],
            [350, 400, 400, 150],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={`flow-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="var(--glow)"
              strokeWidth="2"
              strokeDasharray="4 16"
              style={{
                animation: `data-flow 2s linear ${i * 0.7}s infinite`,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl">
        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wide mb-6"
          style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
        >
          Federated Learning × Financial AI
        </div>
        <h1
          className="text-5xl sm:text-7xl font-bold tracking-tight mb-6"
          style={{ color: "var(--text)" }}
        >
          Secure
          <span style={{ color: "var(--accent)" }}>Credit</span>
        </h1>
        <p
          className="text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
          style={{ color: "var(--text-muted)" }}
        >
          A privacy-preserving credit scoring system powered by Federated Learning.
          Train models across institutions without sharing sensitive financial data.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#about"
            className="px-6 py-3 rounded-xl font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Learn More
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl font-medium transition-colors"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text)" }}
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
