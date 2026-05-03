import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-ink-900/30">
      <div className="absolute inset-x-0 top-0 divider-shimmer" />

      <div className="container-wide">
        <SectionHeading
          number="05"
          eyebrow="Toolbox"
          title="What I reach for."
          lead="Tools that have actually shipped — not a wishlist."
        />

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-px bg-bone-100/[0.06] border border-bone-100/[0.06] rounded-xl overflow-hidden">
          {skills.map((group, i) => (
            <div
              key={i}
              className="bg-ink-950 p-8 md:p-10 hover:bg-ink-900/60 transition-colors duration-500"
            >
              <div className="flex items-baseline justify-between mb-6">
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-rust-400">
                  {group.category}
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
                  {String(i + 1).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item, j) => (
                  <li
                    key={j}
                    className="text-[13px] text-bone-200 px-3 py-1.5 rounded-full border border-bone-100/[0.08] bg-ink-900/40 hover:border-bone-100/25 hover:bg-ink-800 hover:text-bone-50 transition-colors cursor-default"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
