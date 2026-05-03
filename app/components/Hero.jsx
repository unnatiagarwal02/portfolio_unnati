import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-12 overflow-hidden grain-overlay"
    >
      {/* Background grid */}
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-60" />

      {/* Radial accent glow */}
      <div className="absolute top-1/2 -right-40 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-rust-600/[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute top-0 -left-40 w-[480px] h-[480px] rounded-full bg-sage-500/[0.05] blur-[100px] pointer-events-none" />

      {/* Vertical accent label */}
      <div className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 writing-vertical text-[11px] tracking-[0.3em] uppercase text-bone-400">
        <span className="font-mono">PORTFOLIO</span>
        <span className="mx-3 text-bone-500">/</span>
        <span className="font-mono">2026</span>
      </div>

      <div className="container-wide relative z-10 flex-1 flex flex-col justify-center">
        {/* Status pill */}
        <div className="opacity-0 animate-fade-up [animation-delay:0.1s] flex items-center gap-3 mb-10">
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-emerald-400/80 animate-pulse-soft" />
            <span className="absolute inset-0 rounded-full bg-emerald-400/30 blur-[4px]" />
          </span>
          <span className="text-[12px] tracking-[0.18em] uppercase text-bone-300 font-mono">
            {profile.status}
          </span>
        </div>

        {/* Name + tagline */}
        <div className="grid grid-cols-12 gap-y-8 gap-x-8 items-end">
          <div className="col-span-12 lg:col-span-9">
            <h1 className="opacity-0 animate-fade-up [animation-delay:0.2s] font-display tracking-tightest text-bone-50 leading-[0.92]">
              <span className="block text-[clamp(3.5rem,11vw,9rem)]">
                Unnati
              </span>
              <span className="block text-[clamp(3.5rem,11vw,9rem)] italic text-bone-200 -mt-2">
                Agarwal<span className="text-rust-500 not-italic">.</span>
              </span>
            </h1>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:pb-4">
            <div className="opacity-0 animate-fade-up [animation-delay:0.4s] space-y-2">
              <div className="text-[11px] tracking-[0.25em] uppercase text-bone-400 font-mono">
                — Currently
              </div>
              <div className="text-bone-100 text-[15px] leading-snug">
                Data Scientist Intern at{" "}
                <span className="text-rust-400">Mayo Clinic</span>
              </div>
              <div className="text-bone-300 text-[15px] leading-snug">
                M.S. Biomedical Informatics at{" "}
                <span className="text-rust-400">ASU</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-12 lg:mt-16 grid grid-cols-12 gap-8 items-start">
          <div className="hidden lg:flex lg:col-span-3 items-center gap-4 pt-2">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              01 / Intro
            </span>
            <span className="h-px w-12 bg-bone-100/20" />
          </div>
          <p className="opacity-0 animate-fade-up [animation-delay:0.6s] col-span-12 lg:col-span-9 text-[clamp(1.1rem,1.6vw,1.45rem)] leading-relaxed text-bone-200 text-pretty max-w-3xl">
            {profile.tagline}{" "}
            <span className="text-bone-400">
              Healthcare and insurance, mostly — Mayo Clinic, Blue Cross Blue
              Shield Arizona, and the messy intersection of clinical care and
              cost.
            </span>
          </p>
        </div>

        {/* CTAs */}
        <div className="opacity-0 animate-fade-up [animation-delay:0.8s] mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="group relative inline-flex items-center gap-3 px-6 py-3 bg-bone-50 text-ink-950 rounded-full text-sm font-medium hover:bg-bone-100 transition-colors"
          >
            See selected work
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <path
                d="M3 11L11 3M11 3H5M11 3V9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 px-6 py-3 border border-bone-100/15 hover:border-bone-100/40 text-bone-100 rounded-full text-sm transition-all"
          >
            <span>{profile.email}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 4L7 8L12 4M2 3.5H12V10.5H2V3.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Metrics strip */}
      <div className="container-wide relative z-10 mt-16">
        <div className="opacity-0 animate-fade-up [animation-delay:1s] border-t border-bone-100/10 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {profile.metrics.map((m, i) => (
              <div key={i} className="group">
                <div className="font-display text-4xl md:text-5xl text-bone-50 leading-none tracking-tightest">
                  {m.value}
                </div>
                <div className="mt-3 text-[11px] tracking-[0.18em] uppercase text-bone-400 font-mono">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
