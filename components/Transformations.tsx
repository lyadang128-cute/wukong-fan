"use client";

import { useState } from "react";
import Section from "@/components/shared/Section";
import type { Form } from "@/lib/types";
import data from "@/data/wukong-transformations.json";

const forms = data.forms as Form[];

function videoName(ch: string) {
  return `/wukong/img/transformations/${ch}.mp4`;
}

export default function Transformations() {
  const [activeName, setActiveName] = useState(forms[0].name);
  const [videoReady, setVideoReady] = useState(false);
  const current = forms.find((f) => f.name === activeName) || forms[0];

  return (
    <Section
      id="forms"
      gradient="ellipse_at_20%_80%,rgba(196,149,58,0.04)_0%,transparent_50%"
      showPainting={false}
    >
      <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">72 Transformations</p>
      <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] reveal">七十<span className="text-[#c4953a]">二变</span></h2>
      <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/20 mt-[0.8vw] reveal">击败妖王与头目即可化身其形，继承其力量与招式。天命人已掌握的十种变化形态。</p>

      <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] mt-[clamp(30px,5vw,60px)]">
        {/* Left: Directory */}
        <div className="lg:w-[28%] max-h-[62vh] overflow-y-auto space-y-[1px] reveal">
          {forms.map((f) => (
            <button
              key={f.name}
              onClick={() => setActiveName(f.name)}
              className={`w-full text-left px-[clamp(10px,1.2vw,16px)] py-[clamp(8px,0.8vw,11px)] transition-all duration-200 flex items-center gap-3 rounded-[2px] ${
                activeName === f.name
                  ? "bg-[#c4953a]/10 border border-[#c4953a]/20"
                  : "border border-transparent hover:bg-white/[0.02] hover:border-white/[0.03]"
              }`}
            >
              <img src={f.img} alt={f.ch} className="w-[36px] h-[36px] object-contain shrink-0 opacity-85" />
              <div className="min-w-0 flex-1">
                <span className={`text-[clamp(0.9rem,1vw,1.1rem)] font-bold tracking-[0.06em] block truncate ${activeName === f.name ? "text-white/85" : "text-white/50"}`}>{f.ch}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Detail + Video */}
        <div className="lg:w-[72%] reveal">
          <div className="relative rounded-[2px] border border-white/[0.05] bg-black/40 mb-[clamp(16px,2vw,24px)] overflow-hidden" style={{ boxShadow: "0 0 60px rgba(196,149,58,0.02), inset 0 0 80px rgba(196,149,58,0.02)" }}>
            <div className="aspect-video w-full relative">
              <video
                key={current.ch}
                ref={(el) => {
                  if (el) {
                    el.onplay = () => setVideoReady(true);
                    el.onpause = () => setVideoReady(false);
                    el.onended = () => setVideoReady(false);
                    el.onerror = () => { el.style.display = "none"; };
                  }
                }}
                src={current.video || videoName(current.ch)}
                controls
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {!videoReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(16px,2vw,24px)] bg-[#0a0a0a]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(196,149,58,0.06)_0%,transparent_65%)]" />
                  <span className="absolute top-0 left-0 w-[clamp(40px,5vw,80px)] h-[1px] bg-gradient-to-r from-[#c4953a]/25 to-transparent" />
                  <span className="absolute top-0 left-0 h-[clamp(40px,5vw,80px)] w-[1px] bg-gradient-to-b from-[#c4953a]/25 to-transparent" />
                  <span className="absolute bottom-0 right-0 w-[clamp(40px,5vw,80px)] h-[1px] bg-gradient-to-l from-[#c4953a]/25 to-transparent" />
                  <span className="absolute bottom-0 right-0 h-[clamp(40px,5vw,80px)] w-[1px] bg-gradient-to-t from-[#c4953a]/25 to-transparent" />
                  <img src={current.img} alt={current.ch} className="w-[clamp(64px,6vw,96px)] h-[clamp(64px,6vw,96px)] object-contain relative z-[1]" style={{ filter: "drop-shadow(0 0 20px rgba(196,149,58,0.25))" }} />
                  <div className="relative z-[1] flex flex-col items-center gap-[clamp(10px,1.2vw,16px)]">
                    <div className="w-[clamp(44px,4vw,56px)] h-[clamp(44px,4vw,56px)] rounded-full border border-[#c4953a]/30 flex items-center justify-center bg-[#c4953a]/8 hover:bg-[#c4953a]/15 transition-colors duration-300 cursor-pointer group" style={{ boxShadow: "0 0 30px rgba(196,149,58,0.1)" }} onClick={() => { const el = document.querySelector(`video[src="${current.video || videoName(current.ch)}"]`) as HTMLVideoElement | null; el?.play(); }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#c4953a]/70 group-hover:text-[#c4953a] transition-colors ml-[2px]"><polygon points="5,3 19,12 5,21" /></svg>
                    </div>
                    <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/12 font-['Cinzel',serif] tracking-[0.15em] uppercase">{current.ch} · 演示视频</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-[clamp(16px,2vw,24px)]">
            <img src={current.img} alt={current.ch} className="w-[clamp(40px,3.5vw,52px)] h-[clamp(40px,3.5vw,52px)] object-contain shrink-0" />
            <div className="min-w-0">
              <h3 className="text-[clamp(1.4rem,1.8vw,2.2rem)] font-bold text-white/90 tracking-[0.04em] leading-[1.1]">{current.ch}</h3>
              <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/25 font-['Cinzel',serif] tracking-[0.08em]">{current.name} · {current.en}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[clamp(10px,1vw,14px)]">
            <div className="bg-white/[0.015] border border-white/[0.04] rounded-[2px] p-[clamp(14px,1.5vw,20px)]">
              <p className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mb-1">章节</p>
              <p className="text-[clamp(0.85rem,0.95vw,1rem)] text-white/60 font-bold">{current.chapter}</p>
            </div>
            <div className="bg-white/[0.015] border border-white/[0.04] rounded-[2px] p-[clamp(14px,1.5vw,20px)]">
              <p className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mb-1">获取方式</p>
              <p className="text-[clamp(0.78rem,0.85vw,0.9rem)] text-white/45 leading-[1.5]">{current.source}</p>
            </div>
            <div className="bg-white/[0.015] border border-white/[0.04] rounded-[2px] p-[clamp(14px,1.5vw,20px)]">
              <p className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mb-1">变身原型</p>
              <p className="text-[clamp(0.85rem,0.95vw,1rem)] text-white/60 font-bold">{current.name}</p>
            </div>
          </div>

          <p className="text-[clamp(0.8rem,0.88vw,0.92rem)] text-white/30 leading-[2] mt-[clamp(14px,1.5vw,20px)]">{current.desc}</p>
        </div>
      </div>
    </Section>
  );
}
