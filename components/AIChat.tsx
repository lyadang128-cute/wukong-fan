"use client";

import { useState, useRef, useEffect } from "react";

interface Msg {
  role: "user" | "bot";
  text: string;
}

export default function AIChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [msgs]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMsgs((prev) => [...prev, { role: "user", text }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId: "default" }),
      });
      const data = await res.json();
      setMsgs((prev) => [...prev, { role: "bot", text: data.reply || data.error || "……" }]);
    } catch {
      setMsgs((prev) => [...prev, { role: "bot", text: "俺老孙去也——" }]);
    }
    setLoading(false);
  };

  return (
    <section className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(196,149,58,0.04)_0%,transparent_60%)]" />
      <div className="max-w-[1100px] w-full relative z-[2] mx-auto">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase text-center reveal">AI Nexus</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] text-center reveal">问<span className="text-[#c4953a]">大圣</span></h2>
        <p className="text-[clamp(0.85rem,0.95vw,1rem)] text-white/25 text-center mt-[1vw] mb-[2vw] reveal">以大圣口吻回答一切。问西游、问天命、问那根棒子为何一万三千五百斤。</p>

        <div className="max-w-[700px] mx-auto reveal">
          <div className="bg-white/[0.012] border border-white/[0.06] rounded-[3px] overflow-hidden"
            style={{ boxShadow: "0 0 40px rgba(196,149,58,0.03), inset 0 1px 0 rgba(255,255,255,0.02)" }}>
            {/* Chat header */}
            <div className="flex items-center gap-3 px-[clamp(18px,2vw,24px)] py-[clamp(12px,1.4vw,18px)] border-b border-white/[0.05] bg-white/[0.01]">
              <div className="shrink-0 w-[36px] h-[36px] rounded-full bg-[#c4953a]/15 border border-[#c4953a]/25 flex items-center justify-center text-[#c4953a] text-[clamp(0.9rem,1vw,1.1rem)] font-bold font-['Cinzel',serif]">圣</div>
              <div>
                <p className="text-white/60 text-[clamp(0.78rem,0.85vw,0.9rem)] font-bold tracking-[0.04em]">齐天大圣</p>
                <p className="text-white/15 text-[clamp(0.52rem,0.56vw,0.6rem)] font-['Cinzel',serif] tracking-[0.1em]">花果山水帘洞 · 在线</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={listRef} className="h-[360px] overflow-y-auto p-[clamp(16px,2vw,24px)] space-y-[clamp(12px,1.4vw,18px)]">
              {msgs.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                  <div className="w-[48px] h-[48px] rounded-full bg-[#c4953a]/6 border border-[#c4953a]/10 flex items-center justify-center text-[#c4953a]/30 text-2xl font-['Cinzel',serif]">?</div>
                  <div>
                    <p className="text-white/12 text-[clamp(0.85rem,0.95vw,1rem)] leading-loose">
                      敢问路在何方？
                    </p>
                    <p className="text-white/06 text-[clamp(0.7rem,0.75vw,0.8rem)] mt-1">
                      只管问，俺老孙自有话说。
                    </p>
                  </div>
                </div>
              )}

              {msgs.map((m, i) => (
                <div key={i} className={`flex gap-[clamp(8px,1vw,12px)] ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  {/* Avatar */}
                  <span className={`shrink-0 inline-flex items-center justify-center w-[30px] h-[30px] rounded-full border text-[clamp(0.55rem,0.6vw,0.65rem)] font-bold font-['Cinzel',serif] ${
                    m.role === "user"
                      ? "bg-white/5 border-white/10 text-white/25"
                      : "bg-[#c4953a]/10 border-[#c4953a]/20 text-[#c4953a]"
                  }`}>
                    {m.role === "user" ? "命" : "圣"}
                  </span>
                  <div className={`max-w-[75%] px-[clamp(12px,1.3vw,18px)] py-[clamp(8px,1vw,14px)] rounded-[3px] text-[clamp(0.8rem,0.88vw,0.92rem)] leading-[1.9] ${
                    m.role === "user"
                      ? "bg-white/[0.04] border border-white/[0.06] text-white/55 rounded-tr-[1px]"
                      : "bg-[#c4953a]/4 border border-[#c4953a]/10 text-white/60 rounded-tl-[1px]"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-[clamp(8px,1vw,12px)]">
                  <span className="shrink-0 inline-flex items-center justify-center w-[30px] h-[30px] rounded-full bg-[#c4953a]/10 border border-[#c4953a]/20 text-[#c4953a] text-[clamp(0.55rem,0.6vw,0.65rem)] font-bold font-['Cinzel',serif]">圣</span>
                  <div className="bg-[#c4953a]/4 border border-[#c4953a]/10 rounded-[3px] rounded-tl-[1px] px-[clamp(12px,1.3vw,18px)] py-[clamp(8px,1vw,14px)]">
                    <span className="flex gap-1.5">
                      <span className="w-[5px] h-[5px] rounded-full bg-[#c4953a]/40 animate-[dotBounce_1.4s_ease-in-out_infinite]" />
                      <span className="w-[5px] h-[5px] rounded-full bg-[#c4953a]/40 animate-[dotBounce_1.4s_ease-in-out_0.2s_infinite]" />
                      <span className="w-[5px] h-[5px] rounded-full bg-[#c4953a]/40 animate-[dotBounce_1.4s_ease-in-out_0.4s_infinite]" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-white/[0.05] p-[clamp(10px,1.2vw,16px)] flex items-center gap-[clamp(8px,1vw,12px)] bg-white/[0.01]">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="问大圣……"
                className="flex-1 bg-transparent px-[0.6em] py-[0.5em] text-white/65 text-[clamp(0.82rem,0.9vw,0.95rem)] outline-none placeholder:text-white/12"
              />
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                className="shrink-0 w-[clamp(34px,3vw,38px)] h-[clamp(34px,3vw,38px)] rounded-[3px] flex items-center justify-center transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed"
                style={{
                  background: input.trim() ? "rgba(196,149,58,0.2)" : "rgba(255,255,255,0.04)",
                  border: input.trim() ? "1px solid rgba(196,149,58,0.3)" : "1px solid rgba(255,255,255,0.06)",
                  color: input.trim() ? "#c4953a" : "rgba(255,255,255,0.2)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22,2 15,22 11,13 2,9" />
                </svg>
              </button>
            </div>
          </div>

          <p className="text-center text-white/08 text-[clamp(0.55rem,0.6vw,0.65rem)] font-['Cinzel',serif] tracking-[0.12em] mt-[1.5vw]">
            POWERED BY DEEPSEEK · 七十二般变化，不如一问
          </p>
        </div>
      </div>
    </section>
  );
}
