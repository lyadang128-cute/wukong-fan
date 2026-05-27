"use client";

import { useState } from "react";

interface Form {
  name: string;
  en: string;
  ch: string;
  chapter: string;
  desc: string;
  img: string;
  source: string;
  video?: string;
}

const forms: Form[] = [
  {
    name: "广智", en: "Guangzhi", ch: "赤潮", chapter: "第一回·黑风山",
    source: "击败苍狼林刀狼教头广智",
    desc: "赤浪三分，灼灼逼人。变身化作狼妖，攻击赋予火焚灾劫。偃月轻击连斩积攒气势，赶月重击蓄力劈杀，闪避派生多样招式。前期最强的速攻形态。",
    img: "/wukong/img/transformations/变化-赤潮-图标.png",
    video: "",
  },
  {
    name: "寅虎", en: "Yin Hu", ch: "乌川", chapter: "第三回·小西天",
    source: "在六六村左边的大院里找到并挑战寅虎",
    desc: "乌风既起，退存进取。变身化作寅虎，横刀格挡亦可化风突进。惊尘巨刃斩击，破土蓄力劈下，挽澜格挡免伤反击，飒沓化风瞬间欺身。高爆发近战形态。",
    img: "/wukong/img/transformations/变化-乌川-图标.png",
    video: "",
  },
  {
    name: "石中人", en: "Shi Zhongren", ch: "碧尘", chapter: "第二回·黄风岭",
    source: "击败石中人获取",
    desc: "碧石化形，磊磊坚硬。变身化作石精，四灾不惧，遭击打可积累气势。裂地三连砸击，冲山全力撞击，压顶高高跃起坠落，全抗+999的超级坦克。",
    img: "/wukong/img/transformations/变化-碧尘-图标.png",
    video: "",
  },
  {
    name: "赤尻马猴", en: "Red-Rump Gibbon", ch: "玄渊", chapter: "第三回·小西天",
    source: "打完boss黄眉获取",
    desc: "玄中浸血，长命衰绝。变身化作赤尻马猴，寒冻不侵，刀气赋予寒冻灾劫。春荣刀光旋舞，冬枯沉缓重斩，云来召唤风雪进入寒意状态，雾往瞬间欺身。",
    img: "/wukong/img/transformations/变化-玄渊-图标.png",
    video: "",
  },
  {
    name: "马天霸", en: "Ma Tianba", ch: "黯雷", chapter: "第五回·火焰山",
    source: "从第一章与马天霸交谈直到第五章击败火焰山土地后，回到五行战车获取",
    desc: "黯中孕变，耿耿向前。变身化作马妖，雷蛰不侵，攻击赋予雷蛰灾劫。连电四连抽打，旋光四连甩鞭，激荡状态解锁新招式，藏蛰布下雷阵落霹雳。",
    img: "/wukong/img/transformations/变化-黯雷-图标.png",
    video: "",
  },
  {
    name: "二王子", en: "Second Prince", ch: "灰蛰", chapter: "第三回·小西天",
    source: "击败第三章魔将莲眼后，回到一层最初牢房隔壁，从三王子身上获取",
    desc: "见灰吹火，盛日无多。变身化作鼠妖，火焚不侵，攻击赋予火焚灾劫。劈风挥舞铁刀连斩，吹火持续焚伤对手，爆躯舍身自爆造成范围火伤。",
    img: "/wukong/img/transformations/变化-灰蛰-图标.png",
    video: "",
  },
  {
    name: "海上僧", en: "Hai Shang Seng", ch: "皓霜", chapter: "第三回·小西天",
    source: "击败海上僧后获取",
    desc: "皓日不追，冥夜有悔。变身化作妖僧，寒冻不侵，攻击赋予寒冻灾劫。甩袖轮番抽击，拂袖大范围反抡，白练舞造出冻土控场，掷袖抛袖远程消耗。",
    img: "/wukong/img/transformations/变化-皓霜-图标.png",
    video: "",
  },
  {
    name: "靡道人", en: "Mi Daoren", ch: "藕雹", chapter: "第四回·盘丝岭",
    source: "击败第四章靡道人后，与红依对话获取",
    desc: "藕丝寸断，虽胜犹残。变身化作虫妖，毒伤不侵，攻击赋予毒伤灾劫。毁人挥刃划伤，虐己自伤叠卵寄生，功成引爆毒虫，部分虫群返回治愈生命。",
    img: "/wukong/img/transformations/变化-藕雹-图标.png",
    video: "",
  },
  {
    name: "小黄龙", en: "Yellow Dragon", ch: "金岚", chapter: "第四回·盘丝岭",
    source: "击败盘丝洞小黄龙",
    desc: "金雷掣电，腾挪翩跹。变身化作小黄龙，雷蛰不侵，攻击时识破敌人招式。浮光挑舞刀光连斩，掠影直扑面门，三千阳春引雷三连跳劈，伤害极为可观。",
    img: "/wukong/img/transformations/变化-金岚-图标.png",
    video: "",
  },
  {
    name: "法天象地", en: "Fa Tian Xiang Di", ch: "青穹", chapter: "第六回·花果山",
    source: "击败boss二郎神君杨戬获取",
    desc: "青天为瓦，日月作窗。变身化作石猿，毒雷不侵，可吸收冰火灾劫强化自身。搠地猛拳砸击，擎天蓄力猛击，万法通继承天命人法术，最强变身形态。",
    img: "/wukong/img/transformations/变化-青穹-图标.png",
    video: "",
  },
];

function videoName(ch: string) {
  return `/wukong/img/transformations/${ch}.mp4`;
}

export default function Transformations() {
  const [activeName, setActiveName] = useState(forms[0].name);
  const [videoReady, setVideoReady] = useState(false);
  const current = forms.find((f) => f.name === activeName) || forms[0];

  return (
    <section id="forms" className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(196,149,58,0.04)_0%,transparent_50%)]" />
      <div className="max-w-[1300px] w-full relative z-[2] mx-auto">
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
                <img
                  src={f.img}
                  alt={f.ch}
                  className="w-[36px] h-[36px] object-contain shrink-0 opacity-85"
                />
                <div className="min-w-0 flex-1">
                  <span className={`text-[clamp(0.9rem,1vw,1.1rem)] font-bold tracking-[0.06em] block truncate ${activeName === f.name ? "text-white/85" : "text-white/50"}`}>{f.ch}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail + Video */}
          <div className="lg:w-[72%] reveal">
            {/* Video area */}
            <div className="relative rounded-[2px] border border-white/[0.05] bg-black/40 mb-[clamp(16px,2vw,24px)] overflow-hidden"
              style={{ boxShadow: "0 0 60px rgba(196,149,58,0.02), inset 0 0 80px rgba(196,149,58,0.02)" }}>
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
                    {/* Decorative radial glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(196,149,58,0.06)_0%,transparent_65%)]" />
                    {/* Corner accents */}
                    <span className="absolute top-0 left-0 w-[clamp(40px,5vw,80px)] h-[1px] bg-gradient-to-r from-[#c4953a]/25 to-transparent" />
                    <span className="absolute top-0 left-0 h-[clamp(40px,5vw,80px)] w-[1px] bg-gradient-to-b from-[#c4953a]/25 to-transparent" />
                    <span className="absolute bottom-0 right-0 w-[clamp(40px,5vw,80px)] h-[1px] bg-gradient-to-l from-[#c4953a]/25 to-transparent" />
                    <span className="absolute bottom-0 right-0 h-[clamp(40px,5vw,80px)] w-[1px] bg-gradient-to-t from-[#c4953a]/25 to-transparent" />
                    {/* Icon */}
                    <img
                      src={current.img}
                      alt={current.ch}
                      className="w-[clamp(64px,6vw,96px)] h-[clamp(64px,6vw,96px)] object-contain relative z-[1]"
                      style={{ filter: "drop-shadow(0 0 20px rgba(196,149,58,0.25))" }}
                    />
                    {/* Play button ring */}
                    <div className="relative z-[1] flex flex-col items-center gap-[clamp(10px,1.2vw,16px)]">
                      <div className="w-[clamp(44px,4vw,56px)] h-[clamp(44px,4vw,56px)] rounded-full border border-[#c4953a]/30 flex items-center justify-center bg-[#c4953a]/8 hover:bg-[#c4953a]/15 transition-colors duration-300 cursor-pointer group"
                        style={{ boxShadow: "0 0 30px rgba(196,149,58,0.1)" }}
                        onClick={() => {
                          const el = document.querySelector(`video[src="${current.video || videoName(current.ch)}"]`) as HTMLVideoElement | null;
                          el?.play();
                        }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#c4953a]/70 group-hover:text-[#c4953a] transition-colors ml-[2px]">
                          <polygon points="5,3 19,12 5,21" />
                        </svg>
                      </div>
                      <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/12 font-['Cinzel',serif] tracking-[0.15em] uppercase">{current.ch} · 演示视频</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* Info bar below video */}
            <div className="flex items-center gap-3 mb-[clamp(16px,2vw,24px)]">
              <img
                src={current.img}
                alt={current.ch}
                className="w-[clamp(40px,3.5vw,52px)] h-[clamp(40px,3.5vw,52px)] object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-[clamp(1.4rem,1.8vw,2.2rem)] font-bold text-white/90 tracking-[0.04em] leading-[1.1]">{current.ch}</h3>
                <span className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/25 font-['Cinzel',serif] tracking-[0.08em]">{current.name} · {current.en}</span>
              </div>
            </div>

            {/* Info cards row */}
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

            {/* Description */}
            <p className="text-[clamp(0.8rem,0.88vw,0.92rem)] text-white/30 leading-[2] mt-[clamp(14px,1.5vw,20px)]">{current.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
