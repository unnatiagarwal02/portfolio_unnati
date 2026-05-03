import Reveal from "./Reveal";

const accentMap = {
  rust: {
    text: "text-rust-400",
    border: "group-hover:border-rust-500/40",
    glow: "from-rust-600/[0.08]",
    bullet: "text-rust-500",
  },
  sage: {
    text: "text-sage-400",
    border: "group-hover:border-sage-500/40",
    glow: "from-sage-500/[0.08]",
    bullet: "text-sage-400",
  },
};

export default function FeaturedProject({ project, index }) {
  const accent = accentMap[project.accent] || accentMap.rust;
  const isReverse = index % 2 === 1;

  return (
    <Reveal>
      <article className="group relative">
        {/* Index marker */}
        <div className="absolute -top-2 left-0 lg:left-auto lg:right-0 font-mono text-[11px] tracking-[0.25em] uppercase text-bone-400">
          {String(index + 1).padStart(2, "0")} / Featured
        </div>

        <div
          className={`relative grid grid-cols-12 gap-6 md:gap-10 pt-12 pb-16 border-t border-bone-100/10 ${
            isReverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Visual / metric panel */}
          <div className="col-span-12 lg:col-span-5">
            <div
              className={`relative h-full min-h-[320px] p-8 rounded-xl bg-gradient-to-br ${accent.glow} via-ink-900/40 to-ink-900/20 border border-bone-100/[0.06] ${accent.border} transition-colors duration-700 overflow-hidden`}
            >
              {/* Decorative grid */}
              <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

              {/* Eyebrow */}
              <div
                className={`relative font-mono text-[10px] tracking-[0.25em] uppercase ${accent.text} mb-12`}
              >
                {project.eyebrow}
              </div>

              {/* Metrics grid */}
              <div className="relative grid grid-cols-2 gap-6 mt-auto">
                {project.metrics.map((m, i) => (
                  <div key={i}>
                    <div className="font-display text-4xl md:text-5xl tracking-tightest text-bone-50 leading-none">
                      {m.value}
                    </div>
                    <div className="mt-2 text-[10px] tracking-[0.2em] uppercase text-bone-400 font-mono leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative corner accent */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500">
                <span>fig.</span>
                <span className={accent.text}>{String(index + 1).padStart(2, "0")}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-12 lg:col-span-7 flex flex-col">
            <h3 className="font-display text-[clamp(1.875rem,3.5vw,2.875rem)] leading-[1.05] tracking-tight text-bone-50 text-balance">
              {project.title}
            </h3>
            <p className="mt-5 text-[16px] md:text-lg leading-relaxed text-bone-200 text-pretty max-w-2xl">
              {project.blurb}
            </p>

            <ul className="mt-8 space-y-3">
              {project.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex gap-4 text-[14px] md:text-[15px] leading-relaxed text-bone-300"
                >
                  <span
                    className={`shrink-0 mt-2 h-px w-4 ${accent.bullet} bg-current`}
                  />
                  <span className="text-pretty">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((s, i) => (
                <span
                  key={i}
                  className="font-mono text-[11px] tracking-wide text-bone-300 px-3 py-1 rounded-full border border-bone-100/[0.08] bg-ink-900/60 hover:border-bone-100/20 hover:text-bone-100 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
