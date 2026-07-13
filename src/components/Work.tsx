"use client";

const projects = [
  {
    idx: "01",
    title: "Cloud-Native Pothole Detection & Road Maintenance",
    tools: ["Flask", "PostGIS", "AWS RDS", "S3", "Scikit-learn"],
    stats: [
      { value: "100+", label: "reports served" },
      { value: "~85%", label: "scheduling accuracy" },
    ],
  },
  {
    idx: "02",
    title: "IoT-Driven Wi-Fi Threat Detection Platform",
    tools: ["Kafka", "Kubernetes", "Prometheus", "Grafana", "ESP32"],
    stats: [
      { value: "<2s", label: "alert latency" },
      { value: "95%+", label: "uptime" },
    ],
  },
  {
    idx: "03",
    title: "AI-Driven Compliance Engine & Release Hardening Gate",
    tools: ["FastAPI", "Kubernetes", "GitHub Actions", "Policy-as-Code"],
    stats: [
      { value: "50+", label: "benchmark rules" },
      { value: "~60%", label: "fewer deploy failures" },
    ],
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 px-6 max-w-[1200px] mx-auto relative z-[1]">
      <div className="kicker mb-6">Selected work — 03</div>
      <h2 className="section-heading mb-12">
        Systems I&apos;ve
        <br />
        designed &amp; shipped.
      </h2>

      <div className="flex flex-col gap-6">
        {projects.map((p, i) => (
          <div key={p.idx} className="project-card">
            <div className="flex items-start justify-between mb-4">
              <div className="font-mono text-xs font-semibold text-ink-faint">{p.idx}</div>
              <div className="project-arrow">↗</div>
            </div>
            <h3 className="font-display font-bold text-[clamp(22px,2.8vw,36px)] tracking-tight uppercase mb-3">
              {p.title}
            </h3>
            <div className="project-tools flex flex-wrap gap-2 mb-4">
              {p.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="flex gap-4 font-mono text-[11px] text-ink-dim">
              {p.stats.map((s, i) => (
                <span key={i}>
                  <b className="text-ink">{s.value}</b> {s.label}
                  {i < p.stats.length - 1 && <span className="ml-2">·</span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
