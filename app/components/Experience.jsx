import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          number="04"
          eyebrow="Experience"
          title="Roles, in chronological reverse."
        />

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <ol className="relative space-y-px">
              {experience.map((job, i) => (
                <Reveal key={i}>
                  <li className="group relative grid grid-cols-12 gap-4 md:gap-8 py-7 md:py-8 border-t border-bone-100/10 hover:bg-ink-900/30 transition-colors -mx-4 px-4 rounded-sm">
                    {/* Period */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-bone-400">
                        {job.period}
                      </div>
                      <div className="mt-1 text-[12px] text-bone-500">
                        {job.location}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="col-span-12 md:col-span-9">
                      <div className="flex items-baseline gap-3 flex-wrap">
                        <h3 className="font-display text-2xl md:text-3xl text-bone-50 tracking-tight italic">
                          {job.company}
                        </h3>
                        <span className="text-bone-500">—</span>
                        <span className="text-[14px] md:text-[15px] text-bone-200">
                          {job.role}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {job.bullets.map((b, j) => (
                          <li
                            key={j}
                            className="flex gap-3 text-[14px] leading-relaxed text-bone-300"
                          >
                            <span className="shrink-0 mt-2 h-px w-3 bg-bone-400" />
                            <span className="text-pretty">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Hover indicator */}
                    <div className="absolute right-4 top-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-rust-400 font-mono text-[10px] tracking-[0.2em] uppercase">
                        ↗
                      </span>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
