const stats = [
  { num: "203", label: "影神图", sub: "妖王 26 · 头目 55 · 人物 32 · 小妖 90" },
  { num: "20", label: "兵器", sub: "凡品→神珍 · 棍棒/枪/杖" },
  { num: "10", label: "七十二变", sub: "十种化身 · 各赋神通" },
  { num: "5", label: "奇术", sub: "定/安/铜/毫/散 · 变化之根基" },
  { num: "37", label: "珍玩", sub: "佩戴即获被动效果" },
  { num: "46", label: "酒食", sub: "葫芦/酒/泡酒物" },
];

export default function Quote() {
  return (
    <section className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(196,149,58,0.04)_0%,transparent_70%)]" />
      <div className="absolute inset-0 z-[1] opacity-[0.025]"><img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" /></div>
      <div className="absolute top-0 left-0 right-0 h-px z-0 bg-[linear-gradient(90deg,transparent,rgba(196,149,58,0.2),transparent)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px z-0 bg-[linear-gradient(90deg,transparent,rgba(196,149,58,0.2),transparent)]" />
      <div className="max-w-[1100px] w-full relative z-[2] mx-auto text-center">
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.75vw,12px)] tracking-[0.4em] text-[#c4953a]/60 mb-[1.5vw] uppercase reveal">Compendium</p>
        <h2 className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-white/85 tracking-[0.04em] leading-[1.2] mb-[0.5vw] reveal">西行<span className="text-[#c4953a]">总览</span></h2>
        <p className="text-[clamp(0.75rem,0.85vw,0.9rem)] text-white/18 mb-[clamp(30px,4vw,50px)] reveal">六章山河 · 一页尽览</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[clamp(10px,1.2vw,16px)] reveal-stagger">
          {stats.map((s) => (
            <div key={s.label} className="group bg-white/[0.012] border border-white/[0.04] rounded-[2px] p-[clamp(16px,1.8vw,28px)] hover:border-[#c4953a]/15 transition-all duration-500 flex flex-col items-center"
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.01)" }}>
              <span className="font-['Cinzel',serif] text-[clamp(2.4rem,3.2vw,3.8rem)] text-[#c4953a]/25 font-bold leading-none mb-[clamp(6px,0.6vw,10px)] group-hover:text-[#c4953a]/40 transition-colors duration-500">{s.num}</span>
              <span className="text-[clamp(0.85rem,0.9vw,1rem)] text-white/55 font-bold tracking-[0.06em] mb-1">{s.label}</span>
              <span className="text-[clamp(0.52rem,0.56vw,0.6rem)] text-white/15 leading-[1.6]">{s.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
