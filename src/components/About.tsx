"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-32 px-6 md:px-11 max-w-[1320px] mx-auto relative z-[1]">
      <div className="font-mono text-xs tracking-[0.1em] uppercase text-accent flex items-center gap-2.5 mb-[18px]">
        <span className="w-[26px] h-px bg-accent" />
        About
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-[0.85fr_1.15fr] gap-[70px] items-center max-lg:grid-cols-1 max-lg:gap-11"
      >
        {/* Photo */}
        <div className="relative max-w-[340px]">
          <div className="rounded-[20px] p-3 bg-[rgba(243,241,233,0.03)] border border-line backdrop-blur-[10px] glass-card glow-accent">
            <div className="rounded-[13px] overflow-hidden aspect-[4/5]">
              <Image
                src="/assets/about-me.jpg"
                alt="Omkar Patil"
                width={340}
                height={425}
                className="w-full h-full object-cover grayscale-[0.15] contrast-[1.05]"
              />
            </div>
          </div>
          <div className="absolute bottom-[-16px] right-[-16px] bg-accent text-bg font-mono text-[11px] font-bold px-3.5 py-2.5 rounded-[10px] rotate-[-4deg] shadow-[0_14px_30px_rgba(0,0,0,0.4)]">
            Open to work
          </div>
        </div>

        {/* Copy */}
        <div>
          <p className="font-display font-medium text-[clamp(19px,2.2vw,27px)] leading-[1.42] text-cream-dim tracking-[-0.005em]">
            I&apos;m <b className="text-cream font-bold">Omkar Patil</b>, a B.Tech
            student in AI &amp; Data Science at Vishwakarma Institute of
            Technology. I care about the unglamorous part of software —{" "}
            <b className="text-cream font-bold">the part that keeps running</b>{" "}
            after the demo ends.
          </p>
          <p className="font-display font-medium text-[clamp(19px,2.2vw,27px)] leading-[1.42] text-cream-dim tracking-[-0.005em] mt-[22px]">
            That means Kubernetes clusters that self-heal, pipelines that fail
            loud and fail early, and dashboards that tell the truth at 3am. I
            also lead cloud &amp; security workshops for 100+ students as
            Technical Head of the Microsoft Learn Student Club at VIT Pune.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-11 border-t border-line pt-7">
            <div>
              <div className="font-display text-[30px] font-bold text-cream">8.6</div>
              <div className="font-mono text-[11px] text-cream-faint uppercase tracking-[0.04em] mt-1">
                CGPA / 10.0
              </div>
            </div>
            <div>
              <div className="font-display text-[30px] font-bold text-cream">3</div>
              <div className="font-mono text-[11px] text-cream-faint uppercase tracking-[0.04em] mt-1">
                Systems Shipped
              </div>
            </div>
            <div>
              <div className="font-display text-[30px] font-bold text-cream">2028</div>
              <div className="font-mono text-[11px] text-cream-faint uppercase tracking-[0.04em] mt-1">
                Graduating
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
