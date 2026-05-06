"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const pillars = [
  {
    id: "devops",
    icon: "⚙️",
    label: "DevOps",
    title: "Ship Faster. Break Nothing.",
    description:
      "CI/CD pipelines, GitOps workflows, Infrastructure-as-Code, and container orchestration built for enterprise scale — across any cloud.",
    features: ["CI/CD Automation", "GitOps & ArgoCD", "Terraform / Pulumi IaC", "Kubernetes & Helm", "Docker & Container Registry"],
    gradient: "from-blue-600 to-cyan-500",
    glow: "rgba(59,130,246,0.2)",
    href: "/portal?tab=devops",
  },
  {
    id: "sre",
    icon: "🛡️",
    label: "SRE",
    title: "Reliability as a Product.",
    description:
      "SLO-driven reliability engineering — observability stacks, incident management, chaos engineering, and on-call intelligence powered by AI.",
    features: ["SLO / SLA Management", "Observability Stack", "Incident Response AI", "Chaos Engineering", "Capacity Planning"],
    gradient: "from-violet-600 to-purple-500",
    glow: "rgba(139,92,246,0.2)",
    href: "/portal?tab=sre",
  },
  {
    id: "finops",
    icon: "💰",
    label: "FinOps",
    title: "Every Dollar Accountable.",
    description:
      "Real-time cloud cost visibility, automated rightsizing, reserved instance optimization, and showback/chargeback across all three clouds.",
    features: ["Cost Visibility Dashboard", "Rightsizing Engine", "RI / CUD Optimizer", "Showback & Chargeback", "Anomaly Detection"],
    gradient: "from-emerald-600 to-teal-500",
    glow: "rgba(16,185,129,0.2)",
    href: "/portal?tab=finops",
  },
  {
    id: "ai",
    icon: "🤖",
    label: "AI Solutions",
    title: "AI Infrastructure That Scales.",
    description:
      "MLOps pipelines, LLM deployment, vector database management, AI observability, and GPU orchestration — from prototype to production.",
    features: ["MLOps Pipelines", "LLM Deployment & Serving", "Vector DB Management", "AI Observability", "GPU Orchestration"],
    gradient: "from-orange-500 to-rose-500",
    glow: "rgba(249,115,22,0.2)",
    href: "/portal?tab=ai",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-4">
            Our Solutions
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Four Pillars of{" "}
            <span className="gradient-text">Cloud Excellence</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            An integrated platform covering every dimension of modern cloud operations — from
            delivery pipelines to AI infrastructure.
          </p>
        </div>

        {/* Pillar grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div
              key={p.id}
              className="glass glass-hover rounded-2xl p-8 flex flex-col gap-5 group cursor-pointer transition-all duration-300"
              style={{ boxShadow: `0 0 0 0 ${p.glow}` }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 40px ${p.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 0 ${p.glow}`;
              }}
            >
              {/* Icon + label */}
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center text-xl shadow-lg`}>
                  {p.icon}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>
                  {p.label}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>
              </div>

              {/* Feature list */}
              <ul className="flex flex-col gap-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${p.gradient} flex-shrink-0`} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={p.href}
                className={`mt-auto flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-200`}
              >
                Explore {p.label} Portal
                <ArrowRight className={`w-4 h-4 text-white opacity-60 group-hover:opacity-100 transition-opacity`} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
