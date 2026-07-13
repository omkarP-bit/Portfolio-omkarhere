"use client";

import { useState } from "react";

export default function Contact() {
  const [showToast, setShowToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("omkarnivaspatil@gmail.com").then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2200);
    });
  };

  return (
    <>
      <section id="contact" className="py-24 px-6 max-w-[1200px] mx-auto relative z-[1]">
        <div className="kicker mb-6">Get in touch</div>
        <h2 className="section-heading mb-8">
          Let&apos;s build something
          <br />
          <span className="text-orange">that doesn&apos;t break.</span>
        </h2>

        <a
          href="mailto:omkarnivaspatil@gmail.com"
          className="font-display font-bold text-[clamp(24px,3.5vw,42px)] text-ink border-b-2 border-ink pb-1 inline-block hover:text-orange hover:border-orange transition-all"
        >
          omkarnivaspatil@gmail.com
        </a>

        <div className="flex gap-8 mt-10 flex-wrap">
          <a
            href="https://linkedin.com/in/omkar-patila73907326/"
            target="_blank"
            rel="noopener"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-dim hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/omkarP-bit"
            target="_blank"
            rel="noopener"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-dim hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <button
            onClick={copyEmail}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-dim hover:text-ink transition-colors bg-transparent border-none cursor-pointer"
          >
            Copy email
          </button>
        </div>
      </section>

      <footer className="border-t-2 border-ink py-6 px-6">
        <div className="max-w-[1200px] mx-auto flex justify-between flex-wrap gap-3">
          <span className="font-mono text-[11px] font-semibold text-ink-faint">
            © {new Date().getFullYear()} Omkar Patil
          </span>
          <span className="font-mono text-[11px] font-semibold text-ink-faint">
            Pune, Maharashtra, India
          </span>
          <span className="font-mono text-[11px] font-semibold text-ink-faint">
            Built solo, deployed with intent
          </span>
        </div>
      </footer>

      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[300] bg-ink text-bg font-mono text-[12px] font-semibold px-4 py-2 border-2 border-ink transition-all duration-300 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        Email copied ✓
      </div>
    </>
  );
}
