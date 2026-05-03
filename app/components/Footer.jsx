import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-bone-100/10 py-10">
      <div className="container-wide">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl text-bone-100">
              {profile.shortName}
              <span className="italic text-bone-300">.</span>
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-bone-400">
              © {year}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.18em] uppercase text-bone-400">
            <a href="#top" className="hover:text-bone-100 transition-colors">
              Back to top ↑
            </a>
            <span className="text-bone-600">/</span>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-bone-100 transition-colors"
            >
              Email
            </a>
            <span className="text-bone-600">/</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone-100 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-6 text-[11px] text-bone-500 font-mono">
          Built with Next.js & Tailwind. Designed to look like something — not nothing.
        </div>
      </div>
    </footer>
  );
}
