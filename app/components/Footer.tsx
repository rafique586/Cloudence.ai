import Link from "next/link";
import { Cloud } from "lucide-react";

const links = {
  Solutions: ["DevOps", "SRE", "FinOps", "AI Solutions"],
  Company: ["About", "Careers", "Blog", "Contact"],
  Resources: ["Documentation", "Case Studies", "SRE Playbooks", "FinOps Guides"],
  Platform: ["Portal Login", "Status Page", "Security", "Compliance"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030810] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Cloud className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-white">Cloudence</span>
                <span className="text-blue-400">.ai</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Engineering reliability and accelerating intelligence across Azure, GCP, and AWS.
            </p>
            <div className="flex gap-3 mt-2">
              {["Azure", "GCP", "AWS"].map((c) => (
                <span key={c} className="text-xs px-2 py-1 rounded-md glass text-slate-400 font-mono">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{category}</p>
              {items.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Cloudence.ai · All rights reserved
          </p>
          <p className="text-xs text-slate-600">
            Built for the AI era · Multi-cloud · SRE-first
          </p>
        </div>
      </div>
    </footer>
  );
}
