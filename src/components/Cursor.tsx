"use client";

import { useEffect, useState, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [big, setBig] = useState(false);
  const [visible, setVisible] = useState(false);
  const mx = useRef(0);
  const my = useRef(0);
  const dx = useRef(0);
  const dy = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer:fine)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      mx.current = e.clientX;
      my.current = e.clientY;
      setVisible(true);
    };
    window.addEventListener("mousemove", onMouseMove);

    let raf: number;
    const loop = () => {
      dx.current += (mx.current - dx.current) * 0.2;
      dy.current += (my.current - dy.current) * 0.2;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dx.current}px, ${dy.current}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    const hoverables = document.querySelectorAll(".hoverable, a, button");
    const onEnter = () => setBig(true);
    const onLeave = () => setBig(false);
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className={`fixed top-0 left-0 rounded-full pointer-events-none z-[999] transition-all duration-300 ${
        big
          ? "w-16 h-16 bg-transparent border border-cream mix-blend-difference"
          : "w-2.5 h-2.5 bg-cream"
      }`}
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}
