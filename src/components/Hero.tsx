"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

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
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-11 max-w-[1320px] mx-auto pt-36 pb-16 relative z-[1]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div
          ref={tagRef}
          data-text="Cloud & DevOps Engineer · Pune, India"
          className="font-mono text-xs tracking-[0.1em] uppercase text-accent flex items-center gap-2.5 mb-7"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="font-display font-bold tracking-[-0.03em] leading-[0.96] text-[clamp(42px,8.6vw,118px)] glow-text"
      >
        I build cloud
        <br />
        systems that{" "}
        <span className="italic font-medium text-accent">stay</span>
        <br />
        <em className="font-normal text-cream-faint not-italic">online.</em>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end mt-12 gap-10 flex-wrap"
      >
        <p className="max-w-[420px] text-cream-dim text-base leading-[1.7]">
          B.Tech AI & Data Science student at VIT Pune. I design{" "}
          <b className="text-cream font-semibold">
            Kubernetes-orchestrated infrastructure
          </b>
          , DevSecOps pipelines, and observability platforms that hold up under
          real traffic.
        </p>
        <div className="flex gap-3.5 flex-wrap">
          <a
            href="#work"
            className="font-mono text-[12.5px] tracking-[0.03em] px-6 py-[15px] rounded-full bg-cream text-bg font-semibold inline-flex items-center gap-2 hover:bg-accent hover:-translate-y-0.5 transition-all"
          >
            View work
          </a>
          <a
            href="#contact"
            className="font-mono text-[12.5px] tracking-[0.03em] px-6 py-[15px] rounded-full border border-line text-cream inline-flex items-center gap-2 hover:border-cream hover:bg-[rgba(255,255,255,0.04)] transition-all"
          >
            Get in touch
          </a>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-6 md:left-11 font-mono text-[11px] text-cream-faint flex items-center gap-2.5"
      >
        <div className="w-px h-[34px] bg-gradient-to-b from-cream-faint to-transparent relative overflow-hidden">
          <div className="absolute top-[-100%] left-0 w-full h-full bg-accent animate-[scrolldown_2s_ease-in-out_infinite]" />
        </div>
        SCROLL
      </motion.div>
    </section>
  );
}
