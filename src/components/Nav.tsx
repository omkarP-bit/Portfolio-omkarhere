"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#EDEAE1] border-[rgba(17,17,17,0.12)] py-3"
          : "bg-[#EDEAE1] border-transparent py-4"
      }`}
    >
      <div className="flex items-center justify-between max-w-[1200px] mx-auto px-6">
        <a href="#" className="font-display font-bold text-[22px] tracking-tight text-ink">
          OMKAR<span className="text-orange">.</span>
        </a>

        <nav className="hidden md:flex gap-8 items-center">
          <a href="#work" className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-dim hover:text-ink transition-colors">Work</a>
          <a href="#about" className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-dim hover:text-ink transition-colors">About</a>
          <a href="#stack" className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-dim hover:text-ink transition-colors">Stack</a>
          <a href="#credentials" className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-dim hover:text-ink transition-colors">Credentials</a>
          <a href="#contact" className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-dim hover:text-ink transition-colors">Contact</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex font-mono text-[11px] font-semibold tracking-[0.04em] border-2 border-ink px-4 py-2 hover:bg-ink hover:text-bg transition-all"
        >
          Hire me →
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer"
          aria-label="Menu"
        >
          <span className="w-[22px] h-[2px] bg-ink" />
          <span className="w-[22px] h-[2px] bg-ink" />
          <span className="w-[22px] h-[2px] bg-ink" />
        </button>
      </div>

      {open && (
        <nav className="md:hidden fixed inset-0 bg-bg z-50 flex flex-col items-center justify-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-4xl font-bold uppercase text-ink hover:text-orange transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
