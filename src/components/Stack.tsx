"use client";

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
  return (
    <section id="stack" className="py-24 px-6 max-w-[1200px] mx-auto relative z-[1]">
      <div className="kicker mb-6">Toolbox</div>
      <h2 className="section-heading mb-12">
        The stack behind
        <br />
        every deploy.
      </h2>

      <div className="stack-groups">
        {columns.map((col) => (
          <div key={col.title} className="stack-group">
            <h4>{col.title}</h4>
            <ul>
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
