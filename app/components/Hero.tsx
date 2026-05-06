"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const clouds = [
  { name: "Azure", color: "#0078d4", ring: "rgba(0,120,212,0.25)" },
  { name: "GCP", color: "#4285f4", ring: "rgba(66,133,244,0.25)" },
  { name: "AWS", color: "#ff9900", ring: "rgba(255,153,0,0.25)" },
];

const stats = [
  { value: "99.99%", label: "Uptime SLA" },
  { value: "60%", label: "Cost Reduction" },
  { value: "10×", label: "Deploy Velocity" },
  { value: "500+", label: "Workloads Managed" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    setSize();

    const particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${p.a})`;
        ctx.fill();
      });

      // draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(96,165,250,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-gradient grid-bg">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center text-center gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-semibold text-blue-300 tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          AI-Native Cloud Operations Platform
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl">
          <span className="text-white">Engineering Reliability.</span>
          <br />
          <span className="gradient-text">Accelerating Intelligence.</span>
        </h1>

        <p className="max-w-2xl text-lg text-slate-400 leading-relaxed">
          Cloudence.ai is your AI-native SRE and DevOps partner — keeping mission-critical workloads
          running reliably across{" "}
          <span className="text-[#0078d4] font-semibold">Azure</span>,{" "}
          <span className="text-[#4285f4] font-semibold">GCP</span>, and{" "}
          <span className="text-[#ff9900] font-semibold">AWS</span> while driving down cost and
          accelerating AI adoption.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/portal"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all duration-200 group"
          >
            Explore the Portal
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#solutions"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover text-sm font-semibold text-slate-300 hover:text-white transition-all duration-200"
          >
            View Solutions
          </Link>
        </div>

        {/* Cloud badges */}
        <div className="flex items-center gap-4 mt-4">
          {clouds.map((c) => (
            <div
              key={c.name}
              className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-xs font-bold"
              style={{ boxShadow: `0 0 20px ${c.ring}` }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
              <span style={{ color: c.color }}>{c.name}</span>
            </div>
          ))}
          <div className="px-3 py-2 text-xs text-slate-500 font-medium">Hybrid Multi-Cloud</div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 w-full max-w-3xl">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-xl p-4 flex flex-col items-center gap-1">
              <span className="text-2xl font-extrabold gradient-text">{s.value}</span>
              <span className="text-xs text-slate-500 font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}
