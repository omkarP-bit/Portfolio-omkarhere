"use client";

export default function Marquee() {
  const items = [
    "KUBERNETES", "AWS", "DOCKER", "CI/CD",
    "DEVSECOPS", "PROMETHEUS", "GRAFANA", "TERRAFORM",
  ];

  return (
    <div className="border-y border-line py-[22px] overflow-hidden whitespace-nowrap bg-bg-1 relative z-[1]">
      <div className="inline-flex gap-0 animate-[mq_32s_linear_infinite]">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-display font-semibold text-[26px] tracking-tight px-[26px] inline-flex items-center gap-[26px] ${
              i % 2 === 0 ? "text-cream" : "text-cream-faint"
            }`}
          >
            {item}
            <span className="text-accent text-sm">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
