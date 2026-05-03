import { featuredProjects, otherProjects } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import FeaturedProject from "./FeaturedProject";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-ink-900/30">
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 divider-shimmer" />

      <div className="container-wide">
        <SectionHeading
          number="03"
          eyebrow="Selected Work"
          title="Three projects I'd put on the table in a final-round."
          lead="Each one is end-to-end: data pulls, feature decisions I'd defend in a clinical or actuarial review, validation, deployment, and the conversation that comes after."
        />

        <div className="mt-12 space-y-4">
          {featuredProjects.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Other projects */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <div className="flex items-end justify-between mb-10 pb-6 border-b border-bone-100/10">
              <div>
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone-400 mb-2">
                  Also on the workbench
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-bone-50 tracking-tight">
                  More projects
                </h3>
              </div>
            </div>
          </Reveal>

          <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-px bg-bone-100/[0.08] border border-bone-100/[0.08] rounded-xl overflow-hidden">
            {otherProjects.map((p, i) => (
              <div
                key={i}
                className="group relative bg-ink-950 p-7 md:p-8 hover:bg-ink-900 transition-colors duration-500 card-hover"
              >
                <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-400 mb-5">
                  {String(i + 4).padStart(2, "0")}
                </div>
                <h4 className="font-display text-2xl text-bone-50 leading-tight tracking-tight mb-4 text-balance">
                  {p.title}
                </h4>
                <p className="text-[14px] leading-relaxed text-bone-300 text-pretty">
                  {p.blurb}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.stack.map((s, j) => (
                    <span
                      key={j}
                      className="font-mono text-[10px] tracking-wide text-bone-400 px-2 py-0.5 border border-bone-100/[0.08] rounded"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {/* Hover arrow */}
                <div className="absolute top-7 right-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="text-rust-400"
                  >
                    <path
                      d="M3 11L11 3M11 3H5M11 3V9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
