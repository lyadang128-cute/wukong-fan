const CHAPTERS = [
  { num: "壹", title: "火照黑云", region: "黑风山", boss: "黑熊精", root: "眼看喜", en: "Black Wind Mountain" },
  { num: "贰", title: "风起黄昏", region: "黄风岭", boss: "黄风大圣", root: "耳听怒", en: "Yellow Wind Ridge" },
  { num: "叁", title: "夜生白露", region: "小西天", boss: "黄眉大王", root: "鼻嗅爱", en: "The New West" },
  { num: "肆", title: "曲度紫鸳", region: "盘丝岭", boss: "百眼魔君", root: "舌尝思", en: "The Webbed Hollow" },
  { num: "伍", title: "日落红尘", region: "火焰山", boss: "牛魔王", root: "身本忧", en: "Flaming Mountains" },
  { num: "陆", title: "未竟", region: "花果山", boss: "大圣残躯", root: "意见欲", en: "Mount Huaguo" },
];

export default function Lore() {
  return (
    <section id="lore" className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(196,149,58,0.04)_0%,transparent_60%)]" />
      <div className="absolute inset-0 z-[1] opacity-[0.03]"><img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" /></div>
      <div className="max-w-[1200px] w-full relative z-[2] mx-auto">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/70 mb-[1.5vw] uppercase reveal">Journey</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] mb-[0.6vw] reveal">天命<span className="text-[#c4953a]">之路</span></h2>
        <p className="text-[clamp(0.8rem,0.9vw,0.95rem)] text-white/25 leading-[1.8] mb-[clamp(30px,4vw,50px)] reveal max-w-[600px]">
          无名天命人循大圣足迹重走西游，<span className="text-white/50">六章山河、六件根器、六场宿命之战</span>——击败妖王、夺回六根，面临终极抉择：成佛，还是自由？
        </p>

        {/* Chapter timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[clamp(10px,1.2vw,16px)] reveal-stagger">
          {CHAPTERS.map((ch) => (
            <div
              key={ch.num}
              className="relative group bg-white/[0.015] border border-white/[0.05] rounded-[2px] p-[clamp(18px,2vw,28px)] hover:border-[#c4953a]/15 hover:bg-white/[0.025] transition-all duration-500"
              style={{ boxShadow: "0 0 0 rgba(196,149,58,0), inset 0 1px 0 rgba(255,255,255,0.01)" }}
            >
              {/* Chapter number */}
              <div className="flex items-start justify-between mb-[clamp(14px,1.8vw,24px)]">
                <span className="font-['Cinzel',serif] text-[clamp(2.6rem,3.5vw,4.2rem)] text-[#c4953a]/8 font-bold leading-none">{ch.num}</span>
                <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-[#c4953a]/35 font-['Cinzel',serif] tracking-[0.15em] mt-1">{ch.en}</span>
              </div>

              {/* Chapter title */}
              <h3 className="text-[clamp(1.15rem,1.3vw,1.5rem)] font-bold text-white/75 tracking-[0.06em] mb-[clamp(4px,0.4vw,6px)]">{ch.title}</h3>
              <p className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-white/20 mb-[clamp(12px,1.4vw,18px)]">{ch.region}</p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-[#c4953a]/15 to-transparent mb-[clamp(10px,1.2vw,16px)]" />

              {/* Detail row */}
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase shrink-0">关底妖王</span>
                <span className="text-[clamp(0.85rem,0.9vw,1rem)] text-white/50 font-bold text-right truncate">{ch.boss}</span>
              </div>
              <div className="flex items-baseline justify-between gap-2 mt-1.5">
                <span className="text-[clamp(0.5rem,0.55vw,0.6rem)] text-white/12 font-['Cinzel',serif] tracking-[0.15em] uppercase shrink-0">大圣根器</span>
                <span className="text-[clamp(0.8rem,0.85vw,0.9rem)] text-[#c4953a]/50 font-bold text-right">{ch.root}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <p className="text-center text-white/06 text-[clamp(0.7rem,0.8vw,0.85rem)] font-['Cinzel',serif] tracking-[0.2em] mt-[clamp(30px,4vw,50px)] reveal italic">
          「 敢问路在何方 · 路在脚下 」
        </p>
      </div>
    </section>
  );
}
