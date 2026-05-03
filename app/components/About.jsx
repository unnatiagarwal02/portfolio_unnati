import { about, education } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading number="02" eyebrow="About" title="Working between clinic, claims, and code." />

        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <Reveal className="col-span-12 lg:col-span-7">
            <p className="text-[17px] md:text-lg leading-relaxed text-bone-100 text-pretty">
              {about.intro}
            </p>
            <p className="mt-6 text-[15px] md:text-base leading-relaxed text-bone-300 text-pretty">
              {about.body}
            </p>

            <div className="mt-12 space-y-px border-t border-bone-100/10">
              {about.highlights.map((h, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 gap-4 py-5 border-b border-bone-100/10 group hover:bg-ink-900/40 transition-colors -mx-2 px-2 rounded-sm"
                >
                  <div className="col-span-3 sm:col-span-2 font-mono text-[11px] tracking-[0.2em] uppercase text-rust-400 pt-1">
                    {h.label}
                  </div>
                  <div className="col-span-9 sm:col-span-10 text-bone-200 text-[15px] leading-relaxed">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-5 lg:pl-8 xl:pl-12">
            <div className="lg:sticky lg:top-24 space-y-10">
              <div>
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone-400 mb-6">
                  Education
                </div>
                <div className="space-y-8">
                  {education.map((e, i) => (
                    <div key={i} className="border-l border-bone-100/10 pl-5">
                      <div className="font-display text-2xl text-bone-50 leading-tight italic">
                        {e.school}
                      </div>
                      <div className="mt-1 text-bone-200 text-[14px]">
                        {e.degree}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-mono text-bone-400">
                        <span>{e.period}</span>
                        <span className="text-bone-500">·</span>
                        <span className="text-rust-400">GPA {e.gpa}</span>
                      </div>
                      <div className="mt-3 text-[13px] text-bone-300 leading-relaxed">
                        {e.coursework}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-lg bg-ink-900/60 border border-bone-100/[0.06]">
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400 mb-4">
                  Recognition
                </div>
                <ul className="space-y-3 text-[14px] text-bone-200">
                  <li className="flex gap-3">
                    <span className="text-rust-500 mt-1.5 shrink-0">◆</span>
                    <span>Co-author, <em>Neuro-Oncology Advances</em> (2023) — proteomics of high-grade gliomas</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-rust-500 mt-1.5 shrink-0">◆</span>
                    <span>Co-author, review on PNIPAM hydrogels for biomedical applications</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-rust-500 mt-1.5 shrink-0">◆</span>
                    <span>Patent (filed): Air Purification Apparatus</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-rust-500 mt-1.5 shrink-0">◆</span>
                    <span>GreyB Stock Challenge — Winner</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
