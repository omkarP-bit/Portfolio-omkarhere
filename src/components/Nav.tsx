"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b border-transparent ${
        scrolled
          ? "bg-[rgba(10,10,9,0.82)] backdrop-blur-[14px] py-4 border-line-soft"
          : "py-6"
      }`}
    >
      <div className="flex items-center justify-between max-w-[1320px] mx-auto px-6 md:px-11">
        <div className="font-display font-bold text-[19px] tracking-tight">
          OMKAR<span className="pulse text-accent">.</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-[38px] items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs tracking-[0.06em] uppercase text-cream-dim hover:text-cream transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-0 bottom-[-5px] w-0 h-px bg-accent transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex font-mono text-[11.5px] tracking-[0.04em] border border-line rounded-full px-[18px] py-[9px] hover:border-accent hover:bg-[rgba(94,234,212,0.08)] transition-all"
        >
          Say hello →
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer"
          aria-label="Menu"
        >
          <span className="w-[22px] h-[1.5px] bg-cream" />
          <span className="w-[22px] h-[1.5px] bg-cream" />
          <span className="w-[22px] h-[1.5px] bg-cream" />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed inset-y-0 right-0 w-[78%] max-w-[320px] bg-bg-1 flex flex-col items-start pt-24 px-8 gap-6 border-l border-line z-50"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm tracking-[0.06em] uppercase text-cream-dim hover:text-cream transition-colors"
              >
                {l.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
