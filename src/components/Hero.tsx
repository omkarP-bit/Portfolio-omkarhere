"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const tagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tagRef.current) return;
    const el = tagRef.current;
    const txt = el.getAttribute("data-text") || "";
    el.textContent = "";
    let i = 0;
    const type = () => {
      if (i < txt.length) {
        el.textContent += txt[i++];
        setTimeout(type, 28 + Math.random() * 22);
      }
    };
    const timer = setTimeout(type, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-[1200px] mx-auto pt-28 pb-16 relative z-[1]">
      <div className="stamp mb-8">
        <span className="text-orange">⚡</span>
        <span
          ref={tagRef}
          data-text="Cloud & DevOps Engineer · Pune, India"
        />
      </div>

      <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[clamp(48px,10vw,130px)] uppercase text-ink mb-8">
        I build cloud
        <br />
        systems that{" "}
        <span className="text-orange italic">stay</span>
        <br />
        <span className="text-ink-faint">online.</span>
      </h1>

      <div className="hero-meta max-w-[500px] mb-10">
        <div className="hero-meta-item">
          <div className="value">8.6</div>
          <div className="label">CGPA / 10.0</div>
        </div>
        <div className="hero-meta-item">
          <div className="value">3</div>
          <div className="label">Systems Shipped</div>
        </div>
        <div className="hero-meta-item">
          <div className="value">2028</div>
          <div className="label">Graduating</div>
        </div>
        <div className="hero-meta-item">
          <div className="value">100+</div>
          <div className="label">Students Mentored</div>
        </div>
      </div>

      <p className="max-w-[600px] text-ink-dim text-sm leading-[1.7] font-mono">
        B.Tech AI & Data Science student at VIT Pune. I design{" "}
        <b className="text-ink font-bold">Kubernetes-orchestrated infrastructure</b>,
        DevSecOps pipelines, and observability platforms that hold up under real traffic.
      </p>

      <div className="flex gap-4 mt-8">
        <a
          href="#work"
          className="font-mono text-[12px] font-semibold tracking-[0.03em] px-6 py-3 border-2 border-ink bg-ink text-bg hover:bg-orange hover:border-orange transition-all"
        >
          View work ↓
        </a>
        <a
          href="#contact"
          className="font-mono text-[12px] font-semibold tracking-[0.03em] px-6 py-3 border-2 border-ink text-ink hover:bg-ink hover:text-bg transition-all"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
