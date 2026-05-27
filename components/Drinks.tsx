"use client";

import { useState, useMemo } from "react";
import data from "@/data/wukong-items.json";

interface Drink {
  id: number;
  itemName: string;
  typeName: string;
  levelName: string;
  imageUrl: string;
  description: string;
  upTable: string | null;
  baseInfo: string | null;
  score: number;
  wayName: string | null;
  wayDescription: string | null;
}

const LEVEL_BG: Record<string, string> = {
  神珍: "bg-[#c4953a]/15 text-[#c4953a] border-[#c4953a]/30",
  仙品: "bg-purple-500/10 text-purple-300/80 border-purple-500/25",
  特品: "bg-blue-400/10 text-blue-300/70 border-blue-400/20",
  上品: "bg-emerald-400/8 text-emerald-300/60 border-emerald-400/15",
  凡品: "bg-white/5 text-white/30 border-white/10",
  良品: "bg-green-400/8 text-green-300/60 border-green-400/15",
};

const TYPE_ORDER = ["葫芦", "酒品", "泡酒物"];
const TYPE_ICONS: Record<string, string> = { 葫芦: "🏺", 酒品: "🍶", 泡酒物: "🌿" };

const drinks = data.drinking as Drink[];

function groupDrinks() {
  const groups: { type: string; items: Drink[] }[] = [];
  const typeMap = new Map<string, Drink[]>();

  for (const d of drinks) {
    if (!typeMap.has(d.typeName)) {
      typeMap.set(d.typeName, []);
      groups.push({ type: d.typeName, items: typeMap.get(d.typeName)! });
    }
    typeMap.get(d.typeName)!.push(d);
  }

  groups.sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  return groups;
}

function parseUpTable(raw: string) {
  try {
    return JSON.parse(raw) as { name: string; level: string; needed: number }[];
  } catch {
    return null;
  }
}

function parseBaseInfo(raw: string) {
  try {
    return JSON.parse(raw) as { goodTime?: number };
  } catch {
    return null;
  }
}

export default function Drinks() {
  const groups = useMemo(groupDrinks, []);
  const [activeId, setActiveId] = useState(drinks[0]?.id ?? 1);
  const current = drinks.find((d) => d.id === activeId) || drinks[0];

  const parts = current.description.split(/\n\n+/);
  const effect = parts[0] || "";
  const flavor = parts.slice(1).join("\n\n");

  const upTable = current.upTable ? parseUpTable(current.upTable) : null;
  const baseInfo = current.baseInfo ? parseBaseInfo(current.baseInfo) : null;

  return (
    <section id="drinks" className="page-section bg-[#0d0d0d]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(196,149,58,0.04)_0%,transparent_60%)]" />
      <div className="absolute inset-0 z-[1] opacity-[0.025]"><img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" /></div>
      <div className="max-w-[1200px] w-full relative z-[2] mx-auto">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">Brews & Elixirs</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] reveal">酒<span className="text-[#c4953a]">食</span></h2>
        <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/20 mt-[0.8vw] reveal">葫芦 10 · 酒品 9 · 泡酒物 27 · 共 46 种</p>

        <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] mt-[clamp(30px,5vw,60px)] reveal-stagger">
          {/* Left: List grouped by type */}
          <div className="lg:w-[32%] max-h-[55vh] overflow-y-auto space-y-1">
            {groups.map((group) => (
              <div key={group.type}>
                <div className="px-[clamp(14px,1.5vw,20px)] py-1.5 text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/12 font-['Cinzel',serif] tracking-[0.15em] uppercase flex items-center gap-2">
                  <span>{TYPE_ICONS[group.type] || ""}</span>
                  <span>{group.type} · {group.items.length}</span>
                </div>
                {group.items.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveId(d.id)}
                    className={`w-full text-left px-[clamp(18px,2vw,24px)] py-[clamp(7px,0.8vw,10px)] transition-all duration-200 flex items-center gap-3 ${
                      activeId === d.id
                        ? "bg-[#c4953a]/10 border-l-[3px] border-l-[#c4953a]"
                        : "border-l-[3px] border-l-transparent hover:bg-white/[0.02]"
                    }`}
                  >
                    <img
                      src={`/wukong/img/drink_${d.id}.png`}
                      alt={d.itemName}
                      className="w-[28px] h-[28px] object-contain opacity-80 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className={`text-[clamp(0.78rem,0.85vw,0.9rem)] tracking-[0.03em] block truncate ${activeId === d.id ? "text-white/85 font-bold" : "text-white/50"}`}>
                        {d.itemName}
                      </span>
                      <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/18 font-['Cinzel',serif] tracking-[0.1em]">{d.levelName} · 评分 {d.score?.toFixed(1)}</span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Right: Detail */}
          <div className="lg:w-[68%]">
            <div className="rounded-[2px] border border-white/[0.05] bg-white/[0.01] flex flex-col lg:flex-row min-h-[380px]">
              <div className="lg:w-[35%] bg-white/[0.01] flex items-center justify-center p-6">
                <img
                  src={`/wukong/img/drink_${current.id}.png`}
                  alt={current.itemName}
                  className="w-auto h-[160px] max-h-[220px] object-contain opacity-85"
                />
              </div>
              <div className="lg:w-[65%] p-[clamp(24px,2.5vw,36px)] flex flex-col">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className={`inline-block px-[0.6em] py-[0.15em] text-[clamp(0.55rem,0.6vw,0.65rem)] border rounded-[1px] font-['Cinzel',serif] tracking-[0.1em] ${LEVEL_BG[current.levelName] || LEVEL_BG["凡品"]}`}>
                    {current.levelName}
                  </span>
                  <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/15 bg-white/[0.03] px-[0.6em] py-[0.15em] rounded-[1px] font-['Cinzel',serif] tracking-[0.1em]">
                    {current.typeName}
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

                {baseInfo?.goodTime != null && (
                  <p className="text-[clamp(0.78rem,0.85vw,0.9rem)] text-white/25 mb-3">
                    <span className="text-white/15 text-[clamp(0.55rem,0.6vw,0.65rem)] font-['Cinzel',serif] tracking-[0.15em] mr-2">畅饮次数</span>
                    {baseInfo.goodTime} 口
                  </p>
                )}

                {upTable && (
                  <div className="mb-3 p-3 rounded-[2px] bg-white/[0.02] border border-white/[0.03]">
                    <p className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mb-2">升级路线</p>
                    <div className="flex items-center gap-1 flex-wrap">
                      {upTable.map((step, i) => (
                        <span key={step.name} className="flex items-center gap-1">
                          <span className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-white/35">{step.name}</span>
                          <span className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/12">{step.needed}口</span>
                          {i < upTable.length - 1 && (
                            <span className="text-white/8 text-[clamp(0.5rem,0.55vw,0.6rem)] mx-0.5">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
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
