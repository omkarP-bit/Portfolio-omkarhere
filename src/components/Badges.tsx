"use client";

const badges = [
  { src: "/badges/AWSClod101.png", name: "AWS Cloud Practitioner" },
  { src: "/badges/aws-educate-getting-started-with-cloud-ops-training.png", name: "AWS Cloud Operations" },
  { src: "/badges/aws-educate-machine-learning-foundations-training-b.png", name: "AWS Machine Learning" },
  { src: "/badges/lfs158-introduction-to-kubernetes.png", name: "Kubernetes Foundations" },
  { src: "/badges/aws-educate-getting-started-with-security-training-.png", name: "AWS Security" },
];

const achievements = [
  { value: "8.6", label: "CGPA / 10.0" },
  { value: "3", label: "Systems Shipped" },
  { value: "2028", label: "Graduating" },
];

export default function Badges() {
  return (
    <section id="credentials" className="py-24 px-6 max-w-[1200px] mx-auto relative z-[1]">
      <div className="kicker mb-6">Credentials</div>
      <h2 className="section-heading mb-12">My Badges.</h2>

      <div className="cred-grid mb-16">
        {badges.map((b) => (
          <div key={b.name} className="cred-card">
            <img
              src={b.src}
              alt={b.name}
              className="w-full h-auto max-w-[140px] mb-3"
            />
            <div className="cred-name font-mono text-[10px] font-semibold uppercase tracking-[0.04em]">
              {b.name}
            </div>
          </div>
        ))}
      </div>

      <div className="kicker mb-6">Achievements</div>
      <div className="achieve-strip">
        {[
          { value: "8.6", label: "CGPA / 10.0" },
          { value: "3", label: "Systems Shipped" },
          { value: "2028", label: "Graduating" },
        ].map((a) => (
          <div key={a.label} className="achieve-item">
            <div className="font-display font-bold text-[36px] leading-none">{a.value}</div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] mt-2">{a.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
