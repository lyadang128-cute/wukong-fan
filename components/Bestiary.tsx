"use client";

import { useState, useMemo } from "react";
import data from "@/data/wukong-bestiary.json";

interface Item {
  id: number;
  name: string;
  type: string;
  chapter: string;
  image: string;
  description: string;
  yingShenTu: string;
  achievement: string;
  achievementDesc: string;
}

const items = data.items as Item[];

const TYPE_ORDER = ["妖王", "头目", "人物", "小妖"];
const TYPE_LABELS: Record<string, string> = { 妖王: "妖王", 头目: "头目", 人物: "人物", 小妖: "小妖" };

// Group items by chapter then type
function groupItems() {
  const chapters: { chapter: string; types: { type: string; items: Item[] }[] }[] = [];
  const chapterMap = new Map<string, { type: string; items: Item[] }[]>();

  for (const item of items) {
    if (!chapterMap.has(item.chapter)) {
      chapterMap.set(item.chapter, []);
      chapters.push({ chapter: item.chapter, types: chapterMap.get(item.chapter)! });
    }
    const types = chapterMap.get(item.chapter)!;
    let typeGroup = types.find((t) => t.type === item.type);
    if (!typeGroup) {
      typeGroup = { type: item.type, items: [] };
      types.push(typeGroup);
    }
    typeGroup.items.push(item);
  }

  // Sort types within each chapter by TYPE_ORDER
  for (const ch of chapters) {
    ch.types.sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  }

  return chapters;
}

export default function Bestiary() {
  const chapters = useMemo(groupItems, []);
  const [activeId, setActiveId] = useState(items[0]?.id ?? 1);
  const [collapsedChapters, setCollapsedChapters] = useState<Set<string>>(new Set());

  const current = items.find((i) => i.id === activeId) || items[0];

  const toggleChapter = (ch: string) => {
    setCollapsedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(ch)) next.delete(ch); else next.add(ch);
      return next;
    });
  };

  // Split yingShenTu: first paragraph is the poem, rest is the story
  const parseYingShenTu = (text: string) => {
    const parts = text.split(/\n\n+/);
    if (parts.length >= 2) {
      return { poem: parts[0], story: parts.slice(1).join("\n\n") };
    }
    return { poem: "", story: text };
  };

  const lore = current?.yingShenTu ? parseYingShenTu(current.yingShenTu) : { poem: "", story: "" };

  return (
    <section id="bestiary" className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(196,149,58,0.05)_0%,transparent_60%)]" />
      {/* Scroll painting background */}
      <div className="absolute inset-0 z-[1] opacity-[0.035]">
        <img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-[1300px] w-full relative z-[2] mx-auto">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">Compendium</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] reveal">影神<span className="text-[#c4953a]">图</span></h2>
        <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/20 mt-[0.8vw] reveal">六章西游路 · 妖王 26 · 头目 55 · 人物 32 · 小妖 90 · 共 203 位</p>

        <div className="flex flex-col lg:flex-row gap-[clamp(20px,3vw,40px)] mt-[clamp(30px,5vw,60px)] reveal-stagger">
          {/* Left: Item list with chapters */}
          <div className="lg:w-[34%] max-h-[62vh] overflow-y-auto space-y-1">
            {chapters.map((ch) => (
              <div key={ch.chapter}>
                {/* Chapter header */}
                <button
                  onClick={() => toggleChapter(ch.chapter)}
                  className="w-full text-left px-[clamp(14px,1.8vw,20px)] py-[clamp(8px,1vw,12px)] flex items-center justify-between sticky top-0 bg-[#0a0a0a]/95 z-10 border-b border-white/[0.03] hover:border-[#c4953a]/15 transition-colors"
                >
                  <span className="text-[clamp(0.75rem,0.8vw,0.85rem)] text-[#c4953a]/80 font-bold tracking-[0.1em]">{ch.chapter}</span>
                  <span className={`text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 transition-transform duration-300 ${collapsedChapters.has(ch.chapter) ? "" : "rotate-90"}`}>▶</span>
                </button>

                {/* Chapter items */}
                {!collapsedChapters.has(ch.chapter) && ch.types.map((tg) => (
                  <div key={tg.type} className="mb-1">
                    <div className="px-[clamp(14px,1.8vw,20px)] py-1 text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/12 font-['Cinzel',serif] tracking-[0.15em] uppercase">
                      {TYPE_LABELS[tg.type] || tg.type} · {tg.items.length}
                    </div>
                    {tg.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveId(item.id)}
                        className={`w-full text-left px-[clamp(16px,2vw,24px)] py-[clamp(6px,0.7vw,9px)] transition-all duration-200 flex items-center gap-2 ${
                          activeId === item.id
                            ? "bg-[#c4953a]/10 border-l-[3px] border-l-[#c4953a]"
                            : "border-l-[3px] border-l-transparent hover:bg-white/[0.02]"
                        }`}
                      >
                        <span className={`text-[clamp(0.78rem,0.85vw,0.9rem)] tracking-[0.03em] block truncate ${activeId === item.id ? "text-white/85 font-bold" : "text-white/45"}`}>
                          {item.name}
                        </span>
                        {item.image && (
                          <span className={`shrink-0 ml-auto w-[5px] h-[5px] rounded-full ${activeId === item.id ? "bg-[#c4953a]/60" : "bg-white/8"}`} />
                        )}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Right: Detail panel */}
          <div className="lg:w-[66%]">
            {current && (
              <div className="rounded-[2px] overflow-hidden border border-white/[0.05] min-h-[500px] flex flex-col lg:flex-row relative"
                style={{ background: "linear-gradient(180deg, rgba(196,149,58,0.03) 0%, rgba(196,149,58,0.01) 50%, rgba(196,149,58,0.03) 100%)" }}>
                {/* 画卷 texture overlay */}
                <img src="/wukong/画卷.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none z-0" />
                {/* Image area */}
                <div className="lg:w-[40%] relative z-[1] bg-white/[0.01] flex items-center justify-center min-h-[300px]">
                  {current.image ? (
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-auto h-[90%] max-h-[420px] object-contain opacity-85"
                    />
                  ) : (
                    <div className="text-white/8 text-[clamp(0.7rem,0.8vw,0.9rem)] font-['Cinzel',serif] tracking-[0.2em] pb-8">暂无画像</div>
                  )}
                </div>

                {/* Text area */}
                <div className="lg:w-[60%] p-[clamp(24px,3vw,40px)] flex flex-col overflow-y-auto max-h-[520px] relative z-[1]">
                  {/* Badges */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-[0.7em] py-[0.2em] text-[clamp(0.6rem,0.65vw,0.7rem)] bg-[#c4953a]/15 text-[#c4953a] border border-[#c4953a]/25 rounded-[1px] font-['Cinzel',serif] tracking-[0.1em]">
                      {current.type}
                    </span>
                    <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">
                      {current.chapter}
                    </span>
                    {current.achievement && (
                      <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/15 truncate max-w-[180px]" title={current.achievement}>
                        🏆 {current.achievement}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[clamp(1.6rem,2.2vw,2.4rem)] font-bold text-white/80 tracking-[0.04em] mb-4">{current.name}</h3>

                  {/* Description */}
                  {current.description && (
                    <p className="text-[clamp(0.8rem,0.88vw,0.95rem)] text-white/30 leading-[1.8] mb-4 italic border-l-2 border-[#c4953a]/15 pl-4">
                      {current.description}
                    </p>
                  )}

                  {/* 影神图 content */}
                  {lore.poem && (
                    <div className="mb-3">
                      <p className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-[#c4953a]/50 font-['Cinzel',serif] tracking-[0.2em] uppercase mb-2">影神图</p>
                      <p className="text-[clamp(0.82rem,0.9vw,0.95rem)] text-[#c4953a]/45 leading-[2] whitespace-pre-line">
                        {lore.poem}
                      </p>
                    </div>
                  )}

                  {lore.story && (
                    <div className="mt-2">
                      <p className="text-[clamp(0.78rem,0.85vw,0.9rem)] text-white/28 leading-[2] whitespace-pre-line">
                        {lore.story}
                      </p>
                    </div>
                  )}

                  {/* Empty state */}
                  {!current.description && !current.yingShenTu && (
                    <p className="text-white/15 text-[clamp(0.8rem,0.88vw,0.95rem)] leading-loose">暂无详细资料</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
