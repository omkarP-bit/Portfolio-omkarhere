"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [showToast, setShowToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("omkarnivaspatil@gmail.com").then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2200);
    });
  };

  return (
    <>
      <section id="contact" className="pt-32 pb-16 px-6 md:px-11 max-w-[1320px] mx-auto text-center relative z-[1]">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-accent flex items-center justify-center gap-2.5 mb-[18px]">
            <span className="w-[26px] h-px bg-accent" />
            Get in touch
          </div>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-[clamp(38px,7vw,92px)] mb-10 glow-text">
            Let&apos;s build something
            <br />
            <span className="italic text-accent">that doesn&apos;t break.</span>
          </h2>
          <a
            href="mailto:omkarnivaspatil@gmail.com"
            className="font-display font-semibold text-[clamp(22px,3vw,34px)] text-cream border-b-2 border-line pb-2 inline-block hover:border-accent hover:text-accent transition-all"
          >
            omkarnivaspatil@gmail.com
          </a>

          <div className="flex justify-center gap-[34px] mt-14 flex-wrap">
            <a
              href="https://linkedin.com/in/omkar-patila73907326/"
              target="_blank"
              rel="noopener"
              className="font-mono text-xs tracking-[0.04em] text-cream-dim uppercase hover:text-cream transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/omkarP-bit"
              target="_blank"
              rel="noopener"
              className="font-mono text-xs tracking-[0.04em] text-cream-dim uppercase hover:text-cream transition-colors"
            >
              GitHub
            </a>
            <button
              onClick={copyEmail}
              className="font-mono text-xs tracking-[0.04em] text-cream-dim uppercase hover:text-cream transition-colors bg-transparent border-none cursor-pointer"
            >
              Copy email
            </button>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-line-soft py-6 px-6 md:px-11">
        <div className="max-w-[1320px] mx-auto flex justify-between flex-wrap gap-3">
          <span className="font-mono text-[11px] text-cream-faint">
            © {new Date().getFullYear()} Omkar Patil
          </span>
          <span className="font-mono text-[11px] text-cream-faint">
            Pune, Maharashtra, India
          </span>
          <span className="font-mono text-[11px] text-cream-faint">
            Built solo, deployed with intent
          </span>
        </div>
      </footer>

      {/* Toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 translate-y-5 z-[300] bg-bg-1 border border-accent text-accent font-mono text-[12.5px] px-[18px] py-[11px] rounded-[9px] pointer-events-none transition-all duration-300 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0"
        }`}
      >
        Email copied ✓
      </div>
    </>
  );
}
