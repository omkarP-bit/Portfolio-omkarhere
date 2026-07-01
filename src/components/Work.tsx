"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const projects = [
  {
    idx: "01",
    title: "Cloud-Native Pothole Detection & Road Maintenance",
    tools: ["Flask", "PostGIS", "AWS RDS", "S3", "Scikit-learn"],
    stats: [
      { value: "100+", label: "reports served" },
      { value: "~85%", label: "scheduling accuracy" },
    ],
    image: "/assets/pothole.jpg",
  },
  {
    idx: "02",
    title: "IoT-Driven Wi-Fi Threat Detection Platform",
    tools: ["Kafka", "Kubernetes", "Prometheus", "Grafana", "ESP32"],
    stats: [
      { value: "<2s", label: "alert latency" },
      { value: "95%+", label: "uptime" },
    ],
    image: "/assets/wifi-threat.jpg",
  },
  {
    idx: "03",
    title: "AI-Driven Compliance Engine & Release Hardening Gate",
    tools: ["FastAPI", "Kubernetes", "GitHub Actions", "Policy-as-Code"],
    stats: [
      { value: "50+", label: "benchmark rules" },
      { value: "~60%", label: "fewer deploy failures" },
    ],
    image: "/assets/compliance.jpeg",
  },
];

function WorkItem({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="grid grid-cols-[70px_1.15fr_1fr] gap-9 items-center py-[38px] border-t border-line cursor-pointer group max-lg:grid-cols-1 max-lg:gap-4"
    >
      <div className="font-mono text-sm text-cream-faint max-lg:hidden">
        {project.idx}
      </div>
      <div className="max-lg:order-2">
        <h3 className="font-display font-bold text-[clamp(22px,2.6vw,34px)] tracking-tight mb-2.5 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <span
              key={t}
              className="font-mono text-[10.5px] text-cream-faint border border-line-soft px-[9px] py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-2.5 mt-3">
          {project.stats.map((s, i) => (
            <span key={i} className="font-mono text-[11px] text-cream-dim">
              <b className="text-cream">{s.value}</b> {s.label}
              {i < project.stats.length - 1 && <span className="ml-2.5">·</span>}
            </span>
          ))}
        </div>
      </div>
      <div className="h-[120px] max-lg:h-[150px] max-lg:order-1 rounded-[14px] overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-300">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-500"
        />
        <span className="absolute right-4 bottom-4 w-[34px] h-[34px] rounded-full bg-[rgba(10,10,9,0.16)] flex items-center justify-center text-[15px] text-bg z-[1] group-hover:rotate-45 group-hover:scale-110 transition-transform duration-300">
          ↗
        </span>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" className="py-32 px-6 md:px-11 max-w-[1320px] mx-auto relative z-[1]">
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
            Selected work — 03
          </div>
          <h2 className="font-display font-bold tracking-[-0.02em] text-[clamp(30px,4.4vw,52px)] leading-[1.02]">
            Systems I&apos;ve
            <br />
            designed &amp; shipped.
          </h2>
        </div>
        <p className="font-body text-cream-dim text-[15px] max-w-[280px]">
          From geospatial ML to real-time threat detection and policy-as-code
          enforcement.
        </p>
      </motion.div>

      <div className="flex flex-col">
        {projects.map((p, i) => (
          <WorkItem key={p.idx} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
