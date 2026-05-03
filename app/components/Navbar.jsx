"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-ink-950/70 border-b border-bone-100/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex items-center justify-between h-16">
        <a
          href="#top"
          className="group flex items-center gap-3 text-bone-100"
          aria-label="Home"
        >
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-rust-500 animate-pulse-soft" />
            <span className="absolute inset-0 rounded-full bg-rust-500/40 blur-[3px]" />
          </span>
          <span className="font-display text-xl tracking-tight">
            {profile.shortName}
            <span className="italic text-bone-300">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[13px] tracking-wide text-bone-200 hover:text-bone-50 transition-colors uppercase font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="text-[13px] tracking-wide text-bone-50 border border-bone-100/15 hover:border-rust-500/60 hover:text-rust-400 px-4 py-1.5 rounded-full transition-all"
          >
            Get in touch
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
        >
          <span
            className={`block w-5 h-px bg-bone-100 transition-transform duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-bone-100 transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-5 h-px bg-bone-100 transition-transform duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-ink-950/95 backdrop-blur-md ${
          open ? "max-h-96 border-b border-bone-100/5" : "max-h-0"
        }`}
      >
        <nav className="container-wide py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base text-bone-100 py-2"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="text-base text-rust-400 py-2"
          >
            Get in touch →
          </a>
        </nav>
      </div>
    </header>
  );
}
