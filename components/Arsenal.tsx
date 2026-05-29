"use client";

import { useState } from "react";
import Section from "@/components/shared/Section";
import { LEVEL_BG, RARITY_RGB, RARITY_BG } from "@/lib/types";
import type { Weapon } from "@/lib/types";
import arsenal from "@/data/wukong-arsenal.json";

const weapons = arsenal.weapons as Weapon[];
const spells = arsenal.spells;

function imgName(name: string) {
  return `/wukong/img/weapons/${name.replace(/[·]/g, "_")}.png`;
}

export default function Arsenal() {
  const [activeName, setActiveName] = useState(weapons[0].name);
  const current = weapons.find((w) => w.name === activeName) || weapons[0];

  return (
    <Section
      id="arsenal"
      gradient="ellipse_at_50%_0%,rgba(196,149,58,0.04)_0%,transparent_60%"
    >
      <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">Arsenal</p>
      <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] reveal">兵器<span className="text-[#c4953a]">法宝</span></h2>
      <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/20 mt-[0.8vw] reveal">孤品 7 · 兽棍 4 · 鳞棍 5 · 出云棍 3 · 几丁棍 5 · 五式奇术 · 共 24 种兵器</p>

      <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] mt-[clamp(30px,5vw,60px)] reveal-stagger">
        {/* Left: Weapon list */}
        <div className="lg:w-[32%] max-h-[58vh] overflow-y-auto space-y-[2px]">
          {weapons.map((w) => (
            <button
              key={w.name}
              onClick={() => setActiveName(w.name)}
              className={`w-full text-left px-[clamp(10px,1.2vw,16px)] py-[clamp(6px,0.7vw,9px)] transition-all duration-200 flex items-center gap-3 rounded-[2px] ${
                activeName === w.name
                  ? "bg-[#c4953a]/10 border border-[#c4953a]/20"
                  : "border border-transparent hover:bg-white/[0.02] hover:border-white/[0.03]"
              }`}
            >
              <span className="shrink-0 inline-flex items-center justify-center w-[40px] h-[40px] rounded-[3px]">
                <img src={imgName(w.name)} alt={w.name} className="w-[30px] h-[30px] object-contain opacity-80" />
              </span>
              <div className="min-w-0 flex-1">
                <span className={`text-[clamp(0.82rem,0.88vw,0.92rem)] font-bold tracking-[0.04em] block truncate ${activeName === w.name ? "text-white/85" : "text-white/50"}`}>{w.name}</span>
                <span className="text-[clamp(0.52rem,0.56vw,0.62rem)] text-white/18 font-['Cinzel',serif] tracking-[0.08em]">{w.cat} · ATK {w.atk} · CRT {w.crit}</span>
              </div>
              <span className={`shrink-0 text-[clamp(0.5rem,0.55vw,0.6rem)] font-['Cinzel',serif] tracking-[0.1em] px-[0.4em] py-[0.1em] border rounded-[1px] ${LEVEL_BG[w.rarity]}`}>{w.rarity}</span>
            </button>
          ))}
        </div>

        {/* Right: Weapon detail + spells */}
        <div className="lg:w-[68%]">
          <div
            className="rounded-[2px] overflow-hidden border border-white/[0.05] flex flex-col lg:flex-row min-h-[380px] relative"
            style={{
              background: `linear-gradient(135deg, rgba(${RARITY_RGB[current.rarity]},0.06) 0%, transparent 40%, rgba(${RARITY_RGB[current.rarity]},0.03) 100%), radial-gradient(ellipse at 50% 30%, rgba(${RARITY_RGB[current.rarity]},0.15) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.5) 0%, transparent 45%), rgba(255,255,255,0.01)`,
            }}
          >
            <span className="absolute top-0 left-0 w-[40px] h-[40px] border-t border-l rounded-tl-[2px] opacity-40 z-10" style={{ borderColor: `rgba(${RARITY_RGB[current.rarity]},0.5)` }} />
            <span className="absolute bottom-0 right-0 w-[40px] h-[40px] border-b border-r rounded-br-[2px] opacity-40 z-10" style={{ borderColor: `rgba(${RARITY_RGB[current.rarity]},0.5)` }} />
            <div className="absolute inset-0 z-0 overflow-hidden rounded-[2px] pointer-events-none">
              <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[160%] rotate-[25deg]" style={{ background: `linear-gradient(180deg, rgba(${RARITY_RGB[current.rarity]},0.06) 0%, transparent 100%)` }} />
            </div>
            <div className="lg:w-[40%] flex items-center justify-center p-6 relative z-[1]">
              <img src={imgName(current.name)} alt={current.name} className="w-auto h-[210px] max-h-[270px] object-contain" style={{ filter: `drop-shadow(0 0 25px rgba(${RARITY_RGB[current.rarity]},0.35)) drop-shadow(0 8px 20px rgba(0,0,0,0.7))` }} />
            </div>
            <div className="lg:w-[60%] p-[clamp(24px,2.8vw,40px)] flex flex-col">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className={`inline-block px-[0.6em] py-[0.15em] text-[clamp(0.55rem,0.6vw,0.65rem)] border rounded-[1px] font-['Cinzel',serif] tracking-[0.1em] ${LEVEL_BG[current.rarity]}`}>{current.rarity}</span>
                <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">{current.cat}</span>
                <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">攻击 {current.atk}</span>
                <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">暴击率 {current.crit}</span>
              </div>
              <h3 className="text-[clamp(1.6rem,2.2vw,2.6rem)] font-bold text-white/80 tracking-[0.04em] mb-3">{current.name}</h3>
              <p className="text-[clamp(0.82rem,0.9vw,0.95rem)] text-white/35 leading-[1.9] mb-2">{current.desc}</p>
              {current.craft && <p className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-[#c4953a]/35 font-['Cinzel',serif] tracking-[0.08em]">铸造：{current.craft}</p>}
              <p className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-white/20 font-['Cinzel',serif] tracking-[0.08em] mt-1">获取：{current.source}</p>
            </div>
          </div>

          {/* Spells row */}
          <p className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mt-5 mb-3">五式奇术 · 变化之根基</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[clamp(8px,1vw,12px)]">
            {spells.map((s) => (
              <div key={s.name} className="group bg-white/[0.015] border border-white/[0.04] rounded-[2px] p-[clamp(14px,1.5vw,20px)] hover:border-[#c4953a]/20 transition-all duration-500 hover:bg-white/[0.03] flex flex-col items-center text-center" style={{ boxShadow: "0 0 0 rgba(196,149,58,0)" }}>
                <div className="relative mb-[clamp(10px,1.2vw,14px)]">
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(circle, rgba(196,149,58,0.12) 0%, transparent 70%)", transform: "scale(1.6)" }} />
                  <div className="relative w-[clamp(44px,4.5vw,56px)] h-[clamp(44px,4.5vw,56px)] rounded-full border border-[#c4953a]/30 flex items-center justify-center bg-[#c4953a]/6 group-hover:border-[#c4953a]/50 group-hover:bg-[#c4953a]/12 transition-all duration-500" style={{ boxShadow: "0 0 18px rgba(196,149,58,0.08), inset 0 0 12px rgba(196,149,58,0.04)" }}>
                    <span className="text-[#c4953a]/70 text-[clamp(1rem,1.2vw,1.4rem)] font-bold group-hover:text-[#c4953a] transition-colors" style={{ textShadow: "0 0 8px rgba(196,149,58,0.3)" }}>{s.ch}</span>
                  </div>
                </div>
                <h4 className="text-[clamp(0.78rem,0.85vw,0.9rem)] font-bold text-white/65 mb-1">{s.name}</h4>
                <span className="text-[clamp(0.52rem,0.56vw,0.6rem)] text-[#c4953a]/30 font-['Cinzel',serif] tracking-[0.1em] mb-2">{s.cost}</span>
                <p className="text-[clamp(0.62rem,0.68vw,0.72rem)] text-white/22 leading-[1.7]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
