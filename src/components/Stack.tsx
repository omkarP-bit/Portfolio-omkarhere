"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const columns = [
  {
    title: "Cloud & Infra",
    items: ["AWS EC2", "S3 Bucket", "RDS & Aurora", "KMS", "GCP"],
  },
  {
    title: "Orchestration",
    items: ["Docker", "Kubernetes", "Istio", "Jenkins", "Git"],
  },
  {
    title: "Data & Observability",
    items: ["PostgreSQL", "Supabase", "Prometheus", "Grafana", "Tableau"],
  },
  {
    title: "Languages & ML",
    items: ["Python · Go · SQL", "C / C++", "TensorFlow", "PyTorch", "OpenAI API"],
  },
];

export default function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" className="py-32 px-6 md:px-11 max-w-[1320px] mx-auto relative z-[1]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 flex-wrap"
      >
        <div>
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-accent flex items-center gap-2.5 mb-[18px]">
            <span className="w-[26px] h-px bg-accent" />
            Toolbox
          </div>
          <h2 className="font-display font-bold tracking-[-0.02em] text-[clamp(30px,4.4vw,52px)] leading-[1.02]">
            The stack behind
            <br />
            every deploy.
          </h2>
        </div>
        <p className="font-body text-cream-dim text-[15px] max-w-[280px]">
          Cloud &amp; infra, orchestration, observability, and the languages
          that tie it together.
        </p>
      </motion.div>

      <div className="grid grid-cols-4 gap-10 max-lg:grid-cols-2 max-lg:gap-[34px] max-sm:grid-cols-1">
        {columns.map((col, ci) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: ci * 0.08 }}
          >
            <h4 className="font-mono text-[11.5px] tracking-[0.06em] uppercase text-accent mb-5 pb-3.5 border-b border-line">
              {col.title}
            </h4>
            <ul>
              {col.items.map((item) => (
                <li
                  key={item}
                  className="font-display text-base font-medium text-cream-dim py-[9px] hover:text-cream hover:pl-1.5 transition-all cursor-default"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
