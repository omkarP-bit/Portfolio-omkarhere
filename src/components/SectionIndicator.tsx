"use client";

import { useEffect, useState } from "react";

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
