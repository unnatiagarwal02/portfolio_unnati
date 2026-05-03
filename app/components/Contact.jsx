import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden grain-overlay">
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-rust-600/[0.06] blur-[120px] pointer-events-none" />

      <div className="container-wide relative z-10">
        <Reveal>
          <div className="text-center max-w-4xl mx-auto">
            <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-rust-400 mb-8">
              06 / Get in touch
            </div>
            <h2 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1] tracking-tightest text-bone-50 text-balance">
              Have a problem worth{" "}
              <span className="italic text-bone-200">modeling?</span>
            </h2>
            <p className="mt-8 text-[16px] md:text-lg text-bone-300 max-w-2xl mx-auto text-pretty">
              Open to data scientist roles for May 2026 graduation, plus
              part-time and contract work in healthcare or insurance analytics
              before then. The fastest way to reach me is email.
            </p>

            <div className="mt-12 flex flex-wrap justify-center items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 bg-bone-50 text-ink-950 rounded-full text-[15px] font-medium hover:bg-rust-400 hover:text-ink-950 transition-colors"
              >
                {profile.email}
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
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-bone-100/15 hover:border-bone-100/40 text-bone-100 rounded-full text-[15px] transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                </svg>
                LinkedIn
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-bone-100/15 hover:border-bone-100/40 text-bone-100 rounded-full text-[15px] transition-all"
              >
                {profile.phone}
              </a>
            </div>

            <div className="mt-16 pt-10 border-t border-bone-100/10">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-left">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-400 mb-2">
                    Based in
                  </div>
                  <div className="text-bone-100 text-[15px]">
                    {profile.location}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-400 mb-2">
                    Available
                  </div>
                  <div className="text-bone-100 text-[15px]">
                    Full-time, May 2026
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-400 mb-2">
                    Open to
                  </div>
                  <div className="text-bone-100 text-[15px]">
                    Healthcare · Insurance · Health-tech
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
