"use client";

import { useEffect, useState } from "react";

const sections = ["hero", "work", "about", "stack", "credentials", "contact"];
const labels = ["Home", "Work", "About", "Stack", "Certs", "Contact"];

export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[203] pointer-events-none bg-[rgba(243,241,233,0.06)]">
      <div
        className="h-full bg-accent transition-[width] duration-100"
        style={{
          width: `${pct * 100}%`,
          boxShadow: "0 0 8px rgba(94,234,212,0.4)",
        }}
      />
    </div>
  );
}

export function SectionIndicator() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = i;
          break;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-7 top-1/2 -translate-y-1/2 z-[99] flex flex-col gap-2.5 max-[820px]:hidden">
      {sections.map((id, i) => (
        <a
          key={id}
          href={`#${id}`}
          className={`group w-2.5 h-2.5 rounded-full transition-all duration-300 relative flex items-center justify-center ${
            i === active
              ? "bg-accent shadow-[0_0_10px_rgba(94,234,212,0.5)]"
              : "bg-cream-faint hover:bg-cream-dim"
          }`}
        >
          <span className="absolute right-[18px] font-mono text-[9px] tracking-[0.04em] uppercase text-cream-faint whitespace-nowrap opacity-0 transition-all duration-250 group-hover:opacity-100 group-hover:right-[22px] group-hover:text-cream">
            {labels[i]}
          </span>
        </a>
      ))}
    </div>
  );
}
