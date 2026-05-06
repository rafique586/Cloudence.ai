"use client";

const clouds = [
  {
    name: "Microsoft Azure",
    short: "Azure",
    color: "#0078d4",
    bg: "rgba(0,120,212,0.08)",
    border: "rgba(0,120,212,0.2)",
    services: ["AKS", "Azure DevOps", "Azure Monitor", "Cosmos DB", "Azure OpenAI"],
    logo: "Az",
  },
  {
    name: "Google Cloud",
    short: "GCP",
    color: "#4285f4",
    bg: "rgba(66,133,244,0.08)",
    border: "rgba(66,133,244,0.2)",
    services: ["GKE", "Cloud Build", "BigQuery", "Vertex AI", "Cloud Spanner"],
    logo: "G",
  },
  {
    name: "Amazon Web Services",
    short: "AWS",
    color: "#ff9900",
    bg: "rgba(255,153,0,0.08)",
    border: "rgba(255,153,0,0.2)",
    services: ["EKS", "CodePipeline", "CloudWatch", "SageMaker", "RDS Aurora"],
    logo: "AWS",
  },
];

const capabilities = [
  { icon: "🔄", title: "Unified Control Plane", desc: "Single pane of glass across all three clouds — one dashboard, one team." },
  { icon: "🔐", title: "Identity Federation", desc: "Federated IAM and zero-trust policies enforced consistently across providers." },
  { icon: "📊", title: "Cross-Cloud Observability", desc: "Metrics, logs, and traces aggregated regardless of originating cloud." },
  { icon: "💸", title: "Hybrid FinOps", desc: "Consolidated billing analysis and cost allocation across Azure, GCP, and AWS." },
];

export default function MultiCloud() {
  return (
    <section id="multicloud" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4">
            Multi-Cloud Architecture
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            One Team.{" "}
            <span className="gradient-text">Three Clouds.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We eliminate cloud silos — managing hybrid and multi-cloud environments as one coherent
            system, without vendor lock-in.
          </p>
        </div>

        {/* Cloud cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {clouds.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1"
              style={{ background: c.bg, border: `1px solid ${c.border}` }}
            >
              {/* Logo mark */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-extrabold text-sm"
                  style={{ background: c.color }}
                >
                  {c.logo}
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: c.color }}>
                    {c.short}
                  </div>
                  <div className="text-xs text-slate-500">{c.name}</div>
                </div>
              </div>

              {/* Services */}
              <div className="flex flex-col gap-2 mt-2">
                {c.services.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 text-xs text-slate-300 font-mono"
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: c.color }}
                    />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Connector line */}
        <div className="hidden md:flex items-center justify-center -mt-12 mb-10 pointer-events-none">
          <div className="w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent relative">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/50" />
          </div>
        </div>

        {/* Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {capabilities.map((cap) => (
            <div key={cap.title} className="glass glass-hover rounded-xl p-5 flex flex-col gap-3">
              <span className="text-2xl">{cap.icon}</span>
              <h4 className="text-sm font-bold text-white">{cap.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
