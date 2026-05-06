const values = [
  { icon: "🎯", title: "Reliability First", desc: "We treat reliability as a product feature, not an afterthought. SLOs are non-negotiable." },
  { icon: "🔬", title: "AI-Native Thinking", desc: "Every solution we build is designed for the AI era — GPU-aware, LLM-ready, and cost-conscious." },
  { icon: "🌐", title: "No Vendor Lock-In", desc: "We're cloud-agnostic by design. Your infrastructure should serve your business, not a vendor's roadmap." },
  { icon: "📐", title: "Engineering Discipline", desc: "Meticulously planned, clinically executed — no shortcuts, no technical debt by design." },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div className="flex flex-col gap-6">
            <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20">
              About Cloudence
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              We fulfil the{" "}
              <span className="gradient-text">aspiration</span> of finding your cadence in the cloud.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Cloudence.ai is a team of digital transformation mavericks and reliability engineers who
              believe every organisation can realise its competitive advantage through cloud-native
              architecture — now powered by AI.
            </p>
            <p className="text-slate-400 leading-relaxed">
              We ensure your cloud journey — whether migration, modernisation, or AI adoption — is
              meticulously planned, clinically executed, and always aligned with your business goals.
            </p>
            <div className="flex items-center gap-8 pt-2">
              <div>
                <p className="text-2xl font-extrabold text-white">8+</p>
                <p className="text-xs text-slate-500">Years of Cloud Engineering</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-extrabold text-white">120+</p>
                <p className="text-xs text-slate-500">Enterprise Clients</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-extrabold text-white">3</p>
                <p className="text-xs text-slate-500">Cloud Platforms</p>
              </div>
            </div>
          </div>

          {/* Right values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="glass glass-hover rounded-2xl p-6 flex flex-col gap-3">
                <span className="text-2xl">{v.icon}</span>
                <h4 className="font-bold text-white text-sm">{v.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
