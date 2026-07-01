"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const badges = [
  { src: "/badges/AWSClod101.png", name: "AWS Cloud Practitioner", featured: false },
  { src: "/badges/aws-educate-getting-started-with-cloud-ops-training.png", name: "AWS Cloud Operations", featured: false },
  { src: "/badges/aws-educate-machine-learning-foundations-training-b.png", name: "AWS Machine Learning", featured: false },
  { src: "/badges/lfs158-introduction-to-kubernetes.png", name: "Kubernetes Foundations", featured: true },
  { src: "/badges/aws-educate-getting-started-with-security-training-.png", name: "AWS Security", featured: false },
];

const row1 = badges.slice(0, 2);
const row2 = badges.slice(2);

export default function Badges() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="credentials" className="py-32 px-6 md:px-11 max-w-[1320px] mx-auto relative z-[1]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="font-mono text-xs tracking-[0.1em] uppercase text-accent flex items-center gap-2.5 mb-[18px]">
          <span className="w-[26px] h-px bg-accent" />
          Credentials
        </div>
        <h2 className="font-display font-bold tracking-[-0.02em] text-[clamp(30px,4.4vw,52px)] leading-[1.02] mb-16">
          My Badges.
        </h2>
      </motion.div>

      <div className="flex flex-col items-center gap-8">
        {/* Row 1: 2 badges */}
        <div className="flex gap-12 justify-center items-center flex-wrap">
          {row1.map((b, i) => (
            <BadgeCard key={b.name} badge={b} index={i} inView={inView} />
          ))}
        </div>

        {/* Row 2: 2 normal + 1 featured center */}
        <div className="flex gap-12 justify-center items-center flex-wrap">
          {row2.map((b, i) => (
            <BadgeCard key={b.name} badge={b} index={i + 2} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BadgeCard({
  badge,
  index,
  inView,
}: {
  badge: (typeof badges)[0];
  index: number;
  inView: boolean;
}) {
  const size = badge.featured ? "w-[200px] h-[200px] rounded-[24px]" : "w-[160px] h-[160px] rounded-[20px]";
  const animStyle = badge.featured
    ? { animation: "badgeFloatBig 5s ease-in-out infinite" }
    : { animation: `badgeFloat 4s ease-in-out ${index % 2 === 0 ? "0s" : "1.5s"} infinite` };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative ${size} overflow-hidden border border-line bg-bg-1 cursor-pointer group`}
      style={animStyle}
    >
      <div className="absolute inset-0 p-2">
        <Image
          src={badge.src}
          alt={badge.name}
          fill
          className="object-cover grayscale-[0.2] brightness-90 group-hover:grayscale-0 group-hover:brightness-110 transition-all duration-300 rounded-[inherit]"
        />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 translate-y-1 bg-bg border border-accent text-accent font-mono text-[9px] tracking-[0.06em] uppercase px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
        {badge.name}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-accent" />
      </div>

      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: badge.featured
            ? "0 0 30px rgba(94,234,212,0.3), 0 10px 40px rgba(0,0,0,0.5)"
            : "0 0 24px rgba(94,234,212,0.2), 0 8px 32px rgba(0,0,0,0.5)",
        }}
      />
    </motion.div>
  );
}
