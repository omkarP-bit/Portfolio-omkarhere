"use client";

import { useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="about" className="py-24 px-6 max-w-[1200px] mx-auto relative z-[1]">
      <div className="kicker mb-6">About</div>

      <div ref={ref} className="grid grid-cols-[1fr_1.2fr] gap-16 items-start max-lg:grid-cols-1 max-lg:gap-10">
        <div>
          <p className="font-display font-semibold text-[clamp(20px,2.5vw,30px)] leading-[1.3] text-ink-dim tracking-[-0.005em] uppercase">
            I&apos;m <b className="text-ink">Omkar Patil</b>, a B.Tech
            student in AI &amp; Data Science at Vishwakarma Institute of
            Technology. I care about the unglamorous part of software —{" "}
            <b className="text-ink">the part that keeps running</b>{" "}
            after the demo ends.
          </p>
        </div>

        <div>
          <p className="font-display font-semibold text-[clamp(18px,2.2vw,26px)] leading-[1.3] text-ink-dim uppercase tracking-[-0.005em]">
            That means Kubernetes clusters that self-heal, pipelines that fail
            loud and fail early, and dashboards that tell the truth at 3am. I
            also lead cloud &amp; security workshops for 100+ students as
            Technical Head of the Microsoft Learn Student Club at VIT Pune.
          </p>
        </div>
      </div>
    </section>
  );
}
