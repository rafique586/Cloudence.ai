"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Activity, TrendingDown, Bot, GitBranch, CheckCircle, AlertCircle, Clock } from "lucide-react";
import AgentChat from "../components/AgentChat";

type TabId = "devops" | "sre" | "finops" | "ai";

const tabs: { id: TabId; label: string; icon: string; gradient: string }[] = [
  { id: "devops", label: "DevOps", icon: "⚙️", gradient: "from-blue-600 to-cyan-500" },
  { id: "sre", label: "SRE", icon: "🛡️", gradient: "from-violet-600 to-purple-500" },
  { id: "finops", label: "FinOps", icon: "💰", gradient: "from-emerald-600 to-teal-500" },
  { id: "ai", label: "AI Solutions", icon: "🤖", gradient: "from-orange-500 to-rose-500" },
];

// ── DevOps Panel ─────────────────────────────────────────────────────────────
function DevOpsPanel() {
  const pipelines = [
    { name: "api-gateway-deploy", status: "success", branch: "main", time: "2m 14s", cloud: "Azure" },
    { name: "ml-inference-build", status: "running", branch: "feat/gpu-opt", time: "1m 03s", cloud: "GCP" },
    { name: "data-pipeline-sync", status: "success", branch: "main", time: "4m 52s", cloud: "AWS" },
    { name: "frontend-cdn-deploy", status: "failed", branch: "feat/v2-ui", time: "0m 48s", cloud: "Azure" },
    { name: "db-migration-prod", status: "queued", branch: "release/2.4", time: "—", cloud: "AWS" },
  ];

  const statusIcon = (s: string) => {
    if (s === "success") return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    if (s === "running") return <Activity className="w-4 h-4 text-blue-400 animate-pulse" />;
    if (s === "failed") return <AlertCircle className="w-4 h-4 text-red-400" />;
    return <Clock className="w-4 h-4 text-slate-500" />;
  };

  const cloudColor = (c: string) =>
    c === "Azure" ? "text-[#0078d4]" : c === "GCP" ? "text-[#4285f4]" : "text-[#ff9900]";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Metrics */}
      {[
        { label: "Deploy Frequency", value: "47/day", sub: "+12% vs last week", up: true },
        { label: "Lead Time", value: "8.3 min", sub: "−23% vs last week", up: true },
        { label: "Change Failure Rate", value: "1.2%", sub: "Industry avg: 4.8%", up: true },
      ].map((m) => (
        <div key={m.label} className="glass rounded-2xl p-6">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-2">{m.label}</p>
          <p className="text-3xl font-extrabold text-white mb-1">{m.value}</p>
          <p className="text-xs text-emerald-400">{m.sub}</p>
        </div>
      ))}

      {/* Pipeline table */}
      <div className="lg:col-span-3 glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-blue-400" /> Active Pipelines
          </h3>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Live
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {pipelines.map((p) => (
            <div key={p.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors group cursor-pointer">
              <div className="flex items-center gap-3">
                {statusIcon(p.status)}
                <div>
                  <p className="text-sm font-mono font-medium text-slate-200">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.branch}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`text-xs font-bold ${cloudColor(p.cloud)}`}>{p.cloud}</span>
                <span className="text-xs text-slate-500 font-mono">{p.time}</span>
                <span className={`text-xs capitalize font-semibold ${
                  p.status === "success" ? "text-emerald-400" :
                  p.status === "running" ? "text-blue-400" :
                  p.status === "failed" ? "text-red-400" : "text-slate-500"
                }`}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AgentChat tab="devops" />
    </div>
  );
}

// ── SRE Panel ────────────────────────────────────────────────────────────────
function SREPanel() {
  const services = [
    { name: "Payment API", slo: 99.97, target: 99.95, status: "healthy", latency: "42ms" },
    { name: "Auth Service", slo: 99.91, target: 99.9, status: "healthy", latency: "18ms" },
    { name: "ML Inference", slo: 99.74, target: 99.9, status: "warning", latency: "180ms" },
    { name: "Data Pipeline", slo: 99.99, target: 99.5, status: "healthy", latency: "—" },
    { name: "CDN Edge", slo: 100.0, target: 99.99, status: "healthy", latency: "8ms" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {[
        { label: "Overall SLO Compliance", value: "99.94%", target: "Target: 99.9%" },
        { label: "MTTR (P95)", value: "4.2 min", target: "−64% vs Q1" },
        { label: "Error Budget Remaining", value: "73%", target: "14 days left" },
      ].map((m) => (
        <div key={m.label} className="glass rounded-2xl p-6">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-2">{m.label}</p>
          <p className="text-3xl font-extrabold text-white mb-1">{m.value}</p>
          <p className="text-xs text-violet-400">{m.target}</p>
        </div>
      ))}

      {/* SLO table */}
      <div className="lg:col-span-3 glass rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
          <Activity className="w-4 h-4 text-violet-400" /> Service SLO Tracker
        </h3>
        <div className="flex flex-col gap-3">
          {services.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${s.status === "healthy" ? "bg-emerald-400" : "bg-yellow-400 animate-pulse"}`} />
                <span className="text-sm font-medium text-slate-200">{s.name}</span>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className={`text-sm font-bold ${s.slo >= s.target ? "text-emerald-400" : "text-yellow-400"}`}>
                    {s.slo.toFixed(2)}%
                  </p>
                  <p className="text-xs text-slate-600">Target: {s.target}%</p>
                </div>
                <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${s.slo >= s.target ? "bg-emerald-500" : "bg-yellow-500"}`}
                    style={{ width: `${Math.min((s.slo / 100) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 font-mono w-14 text-right">{s.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AgentChat tab="sre" />
    </div>
  );
}

// ── FinOps Panel ─────────────────────────────────────────────────────────────
function FinOpsPanel() {
  const breakdown = [
    { cloud: "Azure", spend: 28400, budget: 32000, color: "#0078d4", pct: 89 },
    { cloud: "GCP", spend: 19700, budget: 25000, color: "#4285f4", pct: 79 },
    { cloud: "AWS", spend: 34100, budget: 40000, color: "#ff9900", pct: 85 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {[
        { label: "Total Monthly Spend", value: "$82,200", sub: "−$14,300 vs last month" },
        { label: "Savings Identified", value: "$24,800", sub: "Recommendations pending" },
        { label: "RI Coverage", value: "68%", sub: "Target: 80% by Q3" },
      ].map((m) => (
        <div key={m.label} className="glass rounded-2xl p-6">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-2">{m.label}</p>
          <p className="text-3xl font-extrabold text-white mb-1">{m.value}</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1">
            <TrendingDown className="w-3 h-3" /> {m.sub}
          </p>
        </div>
      ))}

      {/* Spend breakdown */}
      <div className="lg:col-span-3 glass rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5">Cloud Spend by Provider</h3>
        <div className="flex flex-col gap-5">
          {breakdown.map((b) => (
            <div key={b.cloud} className="flex items-center gap-4">
              <span className="text-xs font-bold w-10" style={{ color: b.color }}>{b.cloud}</span>
              <div className="flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${b.pct}%`, background: b.color }}
                />
              </div>
              <div className="text-right w-32">
                <span className="text-sm font-bold text-white">${b.spend.toLocaleString()}</span>
                <span className="text-xs text-slate-500"> / ${b.budget.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Top savings */}
        <div className="mt-6 pt-6 border-t border-white/[0.06]">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Top Savings Opportunities</h4>
          {[
            { item: "Idle EC2 instances (us-east-1)", saving: "$4,200/mo", action: "Terminate or resize" },
            { item: "Unattached Azure Managed Disks", saving: "$1,800/mo", action: "Delete 23 volumes" },
            { item: "GCP committed use conversion", saving: "$8,400/mo", action: "Purchase 3-yr CUD" },
          ].map((r) => (
            <div key={r.item} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
              <div>
                <p className="text-xs font-medium text-slate-300">{r.item}</p>
                <p className="text-xs text-slate-600">{r.action}</p>
              </div>
              <span className="text-xs font-bold text-emerald-400">Save {r.saving}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AI Panel ─────────────────────────────────────────────────────────────────
function AIPanel() {
  const models = [
    { name: "GPT-4o (Azure)", status: "serving", rpm: 4820, latency: "380ms", cloud: "Azure" },
    { name: "Gemini 1.5 Pro", status: "serving", rpm: 2140, latency: "290ms", cloud: "GCP" },
    { name: "Claude 3.5 Sonnet", status: "serving", rpm: 3670, latency: "220ms", cloud: "AWS" },
    { name: "Custom LLaMA 3 (fine-tuned)", status: "training", rpm: 0, latency: "—", cloud: "GCP" },
    { name: "Embedding v3 (OpenAI)", status: "serving", rpm: 11200, latency: "45ms", cloud: "Azure" },
  ];

  const cloudColor = (c: string) =>
    c === "Azure" ? "text-[#0078d4]" : c === "GCP" ? "text-[#4285f4]" : "text-[#ff9900]";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {[
        { label: "Models in Production", value: "12", sub: "4 clouds, 3 regions" },
        { label: "Total Inference / Day", value: "4.2M", sub: "Requests served today" },
        { label: "Avg GPU Utilization", value: "81%", sub: "A100 cluster health: good" },
      ].map((m) => (
        <div key={m.label} className="glass rounded-2xl p-6">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-2">{m.label}</p>
          <p className="text-3xl font-extrabold text-white mb-1">{m.value}</p>
          <p className="text-xs text-orange-400 flex items-center gap-1">
            <Bot className="w-3 h-3" /> {m.sub}
          </p>
        </div>
      ))}

      {/* Model table */}
      <div className="lg:col-span-3 glass rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
          <Bot className="w-4 h-4 text-orange-400" /> AI Model Fleet
        </h3>
        <div className="flex flex-col gap-3">
          {models.map((m) => (
            <div key={m.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${m.status === "serving" ? "bg-emerald-400" : "bg-yellow-400 animate-pulse"}`} />
                <div>
                  <p className="text-sm font-medium text-slate-200">{m.name}</p>
                  <p className={`text-xs font-semibold ${cloudColor(m.cloud)}`}>{m.cloud}</p>
                </div>
              </div>
              <div className="flex items-center gap-8 text-right">
                <div>
                  <p className="text-xs text-slate-500">RPM</p>
                  <p className="text-sm font-bold text-white">{m.rpm.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Latency</p>
                  <p className="text-sm font-bold text-white font-mono">{m.latency}</p>
                </div>
                <span className={`text-xs capitalize font-semibold px-2 py-0.5 rounded-full ${
                  m.status === "serving" ? "bg-emerald-500/10 text-emerald-400" : "bg-yellow-500/10 text-yellow-400"
                }`}>{m.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Portal Shell ─────────────────────────────────────────────────────────────
function PortalContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabId) ?? "devops";
  const [active, setActive] = useState<TabId>(initialTab);

  const panelMap: Record<TabId, React.ReactNode> = {
    devops: <DevOpsPanel />,
    sre: <SREPanel />,
    finops: <FinOpsPanel />,
    ai: <AIPanel />,
  };

  const current = tabs.find((t) => t.id === active)!;

  return (
    <div className="min-h-screen bg-[#050a14] grid-bg">
      {/* Top bar */}
      <header className="border-b border-white/[0.06] bg-[#050a14]/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Cloudence.ai
          </Link>
          <span className="text-slate-700">/</span>
          <span className="text-sm font-semibold text-white">Operations Portal</span>
          <span className="ml-auto flex items-center gap-2 text-xs text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> All Systems Operational
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Tab bar */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                active === t.id
                  ? `bg-gradient-to-r ${t.gradient} text-white shadow-lg`
                  : "glass glass-hover text-slate-400 hover:text-white"
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-white mb-1">
            {current.icon} {current.label} Dashboard
          </h1>
          <p className="text-sm text-slate-400">
            Real-time metrics and operational intelligence across Azure, GCP, and AWS.
          </p>
        </div>

        {/* Panel content */}
        {panelMap[active]}
      </main>
    </div>
  );
}

export default function PortalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050a14] flex items-center justify-center text-slate-400">Loading portal...</div>}>
      <PortalContent />
    </Suspense>
  );
}
