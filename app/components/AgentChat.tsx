"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, ChevronDown, ChevronUp, Loader2, Terminal, CheckCircle2 } from "lucide-react";

type MessageRole = "user" | "assistant";

interface ToolEvent {
  tool: string;
  id: string;
  input?: string;
  result?: string;
}

interface Message {
  role: MessageRole;
  text: string;
  tools?: ToolEvent[];
}

const QUICK_PROMPTS: Record<string, string[]> = {
  devops: [
    "Analyze the payments-service pipeline",
    "Generate Terraform for an AKS cluster on Azure",
    "Why is the auth-service build failing?",
    "Suggest a fix for ECONNREFUSED in test stage",
  ],
  sre: [
    "Check SLO status for api-gateway",
    "Correlate alerts from the last hour",
    "Generate a runbook for database connection pool exhaustion",
    "Predict burn rate for payments-service",
  ],
};

export default function AgentChat({ tab }: { tab: string }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const apiMessages = useRef<{ role: string; content: string }[]>([]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    setInput("");
    setLoading(true);

    const userMsg: Message = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    apiMessages.current.push({ role: "user", content: text });

    const assistantMsg: Message = { role: "assistant", text: "", tools: [] };
    setMessages((prev) => [...prev, assistantMsg]);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tab,
          messages: apiMessages.current.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let finalText = "";
      const toolMap: Record<string, ToolEvent> = {};

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const evt = JSON.parse(line.slice(6));

            if (evt.type === "text") {
              finalText += evt.delta;
              setMessages((prev) => {
                const next = [...prev];
                next[next.length - 1] = { ...next[next.length - 1], text: finalText };
                return next;
              });
            } else if (evt.type === "tool_start") {
              toolMap[evt.id] = { tool: evt.tool, id: evt.id, input: "" };
              setMessages((prev) => {
                const next = [...prev];
                const last = { ...next[next.length - 1] };
                last.tools = Object.values(toolMap);
                next[next.length - 1] = last;
                return next;
              });
            } else if (evt.type === "tool_input") {
              if (toolMap[evt.id]) toolMap[evt.id].input = (toolMap[evt.id].input ?? "") + evt.delta;
            } else if (evt.type === "tool_result") {
              if (toolMap[evt.id]) toolMap[evt.id].result = evt.result;
              setMessages((prev) => {
                const next = [...prev];
                const last = { ...next[next.length - 1] };
                last.tools = Object.values(toolMap);
                next[next.length - 1] = last;
                return next;
              });
            } else if (evt.type === "done") {
              apiMessages.current.push({ role: "assistant", content: finalText });
            }
          } catch { /* skip malformed */ }
        }
      }
    } catch (err) {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          ...next[next.length - 1],
          text: `Error: ${err instanceof Error ? err.message : "Request failed"}`,
        };
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 glass rounded-2xl overflow-hidden border border-white/[0.06]">
      {/* Header toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-blue-400" />
          </div>
          <span className="text-sm font-semibold text-white">
            AI {tab === "devops" ? "DevOps" : "SRE"} Assistant
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono">
            claude-haiku
          </span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </button>

      {open && (
        <div className="border-t border-white/[0.06]">
          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 flex flex-col gap-3 scroll-smooth">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <Bot className="w-8 h-8 text-slate-600" />
                <p className="text-xs text-slate-600 text-center max-w-xs">
                  Ask me anything about your {tab === "devops" ? "CI/CD pipelines, deployments, and IaC" : "SLOs, alerts, and incident response"}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {QUICK_PROMPTS[tab]?.map((p) => (
                    <button
                      key={p}
                      onClick={() => sendMessage(p)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${msg.role === "user" ? "bg-blue-500/20" : "bg-slate-700"}`}>
                  {msg.role === "user" ? <User className="w-3 h-3 text-blue-400" /> : <Bot className="w-3 h-3 text-slate-400" />}
                </div>
                <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  {/* Tool calls */}
                  {msg.tools && msg.tools.length > 0 && (
                    <div className="flex flex-col gap-1.5 w-full">
                      {msg.tools.map((t) => (
                        <div key={t.id} className="flex items-start gap-2 bg-[#0a1020] border border-white/[0.06] rounded-lg px-3 py-2">
                          <Terminal className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-amber-400">{t.tool}</span>
                              {t.result ? (
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Loader2 className="w-3 h-3 text-slate-500 animate-spin" />
                              )}
                            </div>
                            {t.input && (
                              <p className="text-xs text-slate-500 font-mono mt-0.5 truncate">
                                {t.input.slice(0, 80)}{t.input.length > 80 ? "…" : ""}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* Text bubble */}
                  {msg.text && (
                    <div className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-blue-600/20 text-blue-100 border border-blue-500/20"
                        : "bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                    }`}>
                      {msg.text}
                      {loading && i === messages.length - 1 && msg.role === "assistant" && (
                        <span className="inline-block w-1.5 h-3.5 bg-blue-400 ml-0.5 animate-pulse rounded-sm" />
                      )}
                    </div>
                  )}
                  {loading && i === messages.length - 1 && msg.role === "assistant" && !msg.text && (!msg.tools || msg.tools.length === 0) && (
                    <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl px-3.5 py-2.5">
                      <Loader2 className="w-3.5 h-3.5 text-slate-500 animate-spin" />
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts (after first message) */}
          {messages.length > 0 && !loading && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS[tab]?.slice(0, 2).map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-white/[0.06] p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
              placeholder={tab === "devops" ? "Ask about pipelines, IaC, deployments…" : "Ask about SLOs, alerts, incidents…"}
              className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
              disabled={loading}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors flex-shrink-0"
            >
              {loading ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Send className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
