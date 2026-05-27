"use client";

import { useState } from "react";
import data from "@/data/wukong-items.json";

interface Toy {
  id: number;
  itemName: string;
  levelName: string;
  imageUrl: string;
  description: string;
  useInfo: string;
  wayName: string;
  wayDescription: string;
  score: number;
}

const LEVEL_BG: Record<string, string> = {
  神珍: "bg-[#c4953a]/15 text-[#c4953a] border-[#c4953a]/30",
  仙品: "bg-purple-500/10 text-purple-300/80 border-purple-500/25",
  特品: "bg-blue-400/10 text-blue-300/70 border-blue-400/20",
  上品: "bg-emerald-400/8 text-emerald-300/60 border-emerald-400/15",
  凡品: "bg-white/5 text-white/30 border-white/10",
  良品: "bg-green-400/8 text-green-300/60 border-green-400/15",
};

const toys = data.toy as Toy[];

export default function Treasures() {
  const [activeId, setActiveId] = useState(toys[0]?.id ?? 1);
  const current = toys.find((t) => t.id === activeId) || toys[0];

  // Parse description: first line is effect, rest is flavor text
  const parts = current.description.split(/\n\n+/);
  const effect = parts[0] || "";
  const flavor = parts.slice(1).join("\n\n");

  return (
    <section id="treasures" className="page-section bg-[#0d0d0d]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,149,58,0.04)_0%,transparent_60%)]" />
      <div className="absolute inset-0 z-[1] opacity-[0.025]"><img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" /></div>
      <div className="max-w-[1200px] w-full relative z-[2] mx-auto">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">Curios</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] reveal">珍<span className="text-[#c4953a]">玩</span></h2>
        <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/20 mt-[0.8vw] reveal">37 件奇珍异宝 · 佩戴即可获得被动效果</p>

        <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] mt-[clamp(30px,5vw,60px)] reveal-stagger">
          {/* Left: List */}
          <div className="lg:w-[32%] max-h-[55vh] overflow-y-auto space-y-[1px]">
            {toys.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveId(t.id)}
                className={`w-full text-left px-[clamp(14px,1.5vw,20px)] py-[clamp(7px,0.8vw,10px)] transition-all duration-200 flex items-center gap-3 ${
                  activeId === t.id
                    ? "bg-[#c4953a]/10 border-l-[3px] border-l-[#c4953a]"
                    : "border-l-[3px] border-l-transparent hover:bg-white/[0.02]"
                }`}
              >
                <img
                  src={`/wukong/img/toy_${t.id}.png`}
                  alt={t.itemName}
                  className="w-[30px] h-[44px] object-contain opacity-80 shrink-0"
                />
                <div className="min-w-0">
                  <span className={`text-[clamp(0.78rem,0.85vw,0.9rem)] tracking-[0.03em] block truncate ${activeId === t.id ? "text-white/85 font-bold" : "text-white/50"}`}>
                    {t.itemName}
                  </span>
                  <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/18 font-['Cinzel',serif] tracking-[0.1em]">{t.levelName} · 评分 {t.score?.toFixed(1)}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail */}
          <div className="lg:w-[68%]">
            <div className="rounded-[2px] border border-white/[0.05] bg-white/[0.01] flex flex-col lg:flex-row min-h-[380px]">
              <div className="lg:w-[35%] bg-white/[0.01] flex items-center justify-center p-6">
                <img
                  src={`/wukong/img/toy_${current.id}.png`}
                  alt={current.itemName}
                  className="w-auto h-[180px] max-h-[240px] object-contain opacity-85"
                />
              </div>
              <div className="lg:w-[65%] p-[clamp(24px,2.5vw,36px)] flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`inline-block px-[0.6em] py-[0.15em] text-[clamp(0.55rem,0.6vw,0.65rem)] border rounded-[1px] font-['Cinzel',serif] tracking-[0.1em] ${LEVEL_BG[current.levelName] || LEVEL_BG["凡品"]}`}>
                    {current.levelName}
                  </span>
                  <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/25 font-['Cinzel',serif] tracking-[0.1em]">
                    评分 {current.score?.toFixed(1)}
                  </span>
                </div>
                <h3 className="text-[clamp(1.5rem,2vw,2.2rem)] font-bold text-white/80 tracking-[0.04em] mb-3">{current.itemName}</h3>

                {effect && (
                  <p className="text-[clamp(0.82rem,0.9vw,0.95rem)] text-white/35 leading-[1.8] mb-3">
                    <span className="text-[#c4953a]/60 text-[clamp(0.55rem,0.6vw,0.65rem)] font-['Cinzel',serif] tracking-[0.15em] mr-2">效果</span>
                    {effect}
                  </p>
                )}

                {current.useInfo && (
                  <p className="text-[clamp(0.75rem,0.8vw,0.85rem)] text-white/22 leading-[1.7] mb-2">{current.useInfo}</p>
                )}

                {current.wayDescription && (
                  <div className="mt-auto pt-4 border-t border-white/[0.03]">
                    <p className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/15 font-['Cinzel',serif] tracking-[0.1em] uppercase mb-1">获取方式 · {current.wayName}</p>
                    <p className="text-[clamp(0.7rem,0.78vw,0.82rem)] text-white/22 leading-[1.6]">{current.wayDescription}</p>
                  </div>
                )}

                {flavor && (
                  <p className="text-[clamp(0.72rem,0.78vw,0.82rem)] text-[#c4953a]/25 italic mt-3 leading-[1.7]">{flavor}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
