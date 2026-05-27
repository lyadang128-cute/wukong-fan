"use client";

import { useState } from "react";

interface Weapon {
  name: string;
  rarity: string;
  cat: string;
  atk: number;
  crit: string;
  desc: string;
  source: string;
  craft?: string;
}

const weapons: Weapon[] = [
  // 孤品
  { name: "柳木棍", rarity: "凡品", cat: "棍棒", atk: 30, crit: "2%", source: "初始获得", desc: "天命人最初的兵器。由花果山千年柳木削制，看似简陋却柔韧无比。见证大圣归来之路的起点，虽平凡却意义非凡。" },
  { name: "铜云棒", rarity: "良品", cat: "棍棒", atk: 40, crit: "3%", source: "豪华版特典", desc: "豪华版奖励武器。通体青铜锻造，云纹浮雕暗藏仙气。比柳木棍更趁手，是早期过渡的不错选择。不计入全武器成就。" },
  { name: "磬槌", rarity: "上品", cat: "棍棒", atk: 65, crit: "3%", source: "击败特定敌人获得", desc: "形如佛寺磬锤的奇门兵器。攻击附带音波震荡，可打断敌人施法动作。对僧侣类、诵经类敌人有奇效。" },
  { name: "楮白枪", rarity: "特品", cat: "枪", atk: 88, crit: "7%", source: "第三章·小张太子支线", desc: "收集四魔将精魂提交给浮屠塔小张太子后获得。枪身轻盈如纸，戳棍连击速度极快，每连续刺中3次触发一段额外伤害。" },
  { name: "狼牙棒", rarity: "仙品", cat: "棍棒", atk: 110, crit: "3%", source: "第三章·击败黄眉大王", desc: "获得关键素材「万象圆光」后铸造。基础攻击极高但出手缓慢，每击杀一个敌人叠加5%攻击力（最多6层）。适合劈棍蓄力流。" },
  { name: "如意金箍棒", rarity: "神珍", cat: "棍棒", atk: 135, crit: "6%", source: "第六章·水帘洞", desc: "大圣遗物，重一万三千五百斤。集齐大圣套装后前往花果山水帘洞获得。攻击力最高，第四段连击附带大范围震荡波，可随心意变化长短。" },
  { name: "三尖两刃枪", rarity: "神珍", cat: "枪", atk: 128, crit: "8%", source: "隐·梅山·击败二郎神", desc: "完成梅山七怪剧情后击败二郎显圣真君获得。枪尖三刃，暴击率冠绝全武器。搭配戳棍法可触发「月牙突刺」，无视敌方30%防御。" },

  // 兽棍系列
  { name: "兽棍·熊罴", rarity: "上品", cat: "棍棒", atk: 72, crit: "3%", source: "第一回·击败黑熊精", craft: "柳木棍 + 烈火乌金", desc: "以黑熊精之脊骨锻造。劈棍蓄力期间获得霸体效果，蓄满三段后攻击力翻倍。前期最强的单发爆发武器。" },
  { name: "兽棍·貂鼠", rarity: "上品", cat: "棍棒", atk: 78, crit: "3%", source: "第二回·击败黄风大圣", craft: "兽棍·熊罴 + 神风玛瑙", desc: "以黄风大圣之灵骨锻造。攻击附带风属性，连续攻击可形成风刃护盾，反弹小型飞行道具。" },
  { name: "兽棍·金睛", rarity: "特品", cat: "棍棒", atk: 95, crit: "4%", source: "第五回·击败避水金睛兽", craft: "兽棍·貂鼠 + 金睛兽嚼", desc: "融合避水金睛兽之牙锻造。攻击附带水属性，立棍架势下每秒回复1%生命值。水战环境伤害翻倍。" },
  { name: "兽棍·神锋", rarity: "仙品", cat: "棍棒", atk: 105, crit: "5%", source: "二周目·特殊铸造", craft: "兽棍·金睛 + 神锋之角", desc: "二周目限定。兽棍的终极形态，融合神兽之角锻造。攻击力大幅提升，每段攻击均有10%概率触发双倍伤害。" },

  // 鳞棍系列
  { name: "鳞棍·双蛇", rarity: "良品", cat: "棍棒", atk: 55, crit: "3%", source: "第一回·击败白衣秀士", craft: "柳木棍 + 玉垂牙", desc: "白衣秀士的蛇鳞锻造而成。攻击附带微量毒伤，是前期最早可获取的属性武器之一，可进化为鳞棍·亢金。" },
  { name: "鳞棍·亢金", rarity: "上品", cat: "棍棒", atk: 68, crit: "3%", source: "第三回·击败亢金龙", craft: "鳞棍·双蛇 + 银星雾角", desc: "以亢金龙之龙角锻造。攻击附带雷属性，对金属性敌人有1.3倍克制。戳棍架势下攻击范围增大。" },
  { name: "鳞棍·蟠龙", rarity: "特品", cat: "棍棒", atk: 85, crit: "5%", source: "击败赤髯龙+小骊龙", craft: "鳞棍·亢金 + 掣电尾 + 振雷骨", desc: "融合两条龙的材料锻造。棍身缠绕赤色蟠龙虚影，立棍架势下防反伤害提升40%，是立棍防反流派的核心兵器。" },
  { name: "飞龙宝杖", rarity: "仙品", cat: "棍棒", atk: 100, crit: "5%", source: "击败青背龙+小黄龙", craft: "鳞棍·蟠龙 + 摇山爪 + 驾海筋 + 先天锟钢×2", desc: "以四条神龙之力锻造的宝杖。所有攻击附带龙威，对龙族敌人造成2倍伤害。可召唤龙影协同攻击。" },
  { name: "天龙棍", rarity: "神珍", cat: "棍棒", atk: 120, crit: "6%", source: "二周目·集齐9颗龙珠", desc: "二周目限定神兵。集齐9颗龙珠后铸造，攻击时召唤九条龙影环绕自身，每一条龙影提升5%攻击力。是大圣之外最强的棍棒之一。" },

  // 出云棍系列
  { name: "出云棍", rarity: "特品", cat: "棍棒", atk: 82, crit: "4%", source: "第二回·击败石敢当", craft: "柳木棍 + 铁石心", desc: "收集6颗佛目珠召唤并击败石敢当后获得素材。轻击连段速度快，适合快速积累棍势。可进化为业火杖或混铁棍。" },
  { name: "业火杖", rarity: "仙品", cat: "杖", atk: 105, crit: "5%", source: "第五回·火焰山", craft: "出云棍 + 业火晶×3", desc: "击败燧先锋、燧统领、火灵元母各获得业火晶。通体燃烧烈焰，每一击附带火焰灼烧，对冰属性敌人有2倍克制。" },
  { name: "混铁棍", rarity: "神珍", cat: "棍棒", atk: 118, crit: "5%", source: "二周目·碧水洞", craft: "业火杖 + 大力铁角", desc: "二周目限定。大力铁角可在碧水洞宝箱和避水金睛兽处获得。通体暗红如烙铁，蓄力重击可触发「业火爆裂」，是火焰山毕业武器。" },

  // 几丁棍系列
  { name: "几丁棍", rarity: "上品", cat: "棍棒", atk: 65, crit: "4%", source: "第四回·击败二姐", craft: "柳木棍 + 青丝刺", desc: "以蜘蛛精二姐的青丝刺锻造。攻击附带毒属性，毒素可叠加3层，适合持久战消耗流。" },
  { name: "昆棍·蛛仙", rarity: "特品", cat: "棍棒", atk: 82, crit: "4%", source: "第四回·击败紫蛛儿", craft: "几丁棍 + 连理肢", desc: "融合紫蛛儿的连理肢锻造。毒素效果大增，攻击可释放蛛网减速敌人3秒，对虫类敌人有1.5倍克制。" },
  { name: "昆棍·百眼", rarity: "仙品", cat: "棍棒", atk: 98, crit: "6%", source: "第四回·击败百眼魔君", craft: "昆棍·蛛仙 + 金光眼眸", desc: "以百眼魔君的金光眼眸锻造。攻击附带金光属性，每10秒自动释放一次金光领域，范围内敌人持续受到伤害。" },
  { name: "昆棍·不僵", rarity: "仙品", cat: "棍棒", atk: 102, crit: "5%", source: "隐藏·特殊铸造", desc: "昆棍的变异形态。不僵之意在于死后不屈，天命人生命值低于20%时攻击力提升50%且不会硬直。绝境反击的极致之选。" },
  { name: "昆棍·通天", rarity: "神珍", cat: "棍棒", atk: 115, crit: "6%", source: "二周目·击败蝜蝂或毒敌大王", craft: "昆棍·百眼 + 通天角", desc: "二周目限定。攻击时召唤百眼金光阵，全屏敌人持续受到伤害且移速降低。是群体战斗的终极武器。" },
];

const spells = [
  { name: "定身术", ch: "定", desc: "消耗神力将敌人定在原地数秒，定身期间配合蓄力重击可打出致命连段。天命人最早习得的核心法术，消耗少、出手快。", cost: "30 法力" },
  { name: "安身法", ch: "安", desc: "于脚下画一圈火焰结界，圈内不受伤害且缓慢恢复生命。持续约8秒，对抗大面积AOE和Boss狂暴阶段的必备保命法术。", cost: "45 法力" },
  { name: "铜头铁臂", ch: "铜", desc: "全身化为精钢，弹反敌人近战攻击并造成高额硬直。弹反窗口约0.3秒，高风险高回报，熟练后可无伤单挑大部分妖王。", cost: "20 法力" },
  { name: "身外身法", ch: "毫", desc: "拔毫毛化为数十个分身群殴敌人，每个分身继承30%攻击力，持续12秒。大圣招牌技能，群战清怪和打断Boss出招的神技。", cost: "80 法力" },
  { name: "聚形散气", ch: "散", desc: "化身无形气劲躲避一切攻击，可穿越窄缝与机关。持续约4秒，期间可移动但不能攻击。逃命与解谜的核心，冷却短。", cost: "15 法力" },
];

const RARITY_STYLE: Record<string, string> = {
  神珍: "bg-red-500/10 text-red-400/80 border-red-500/25",
  仙品: "bg-amber-400/10 text-amber-400/80 border-amber-400/25",
  特品: "bg-purple-400/10 text-purple-300/80 border-purple-400/25",
  上品: "bg-blue-400/10 text-blue-300/80 border-blue-400/25",
  良品: "bg-green-400/8 text-green-300/70 border-green-400/20",
  凡品: "bg-white/5 text-white/40 border-white/10",
};

const RARITY_COLOR: Record<string, string> = {
  神珍: "239,68,68",
  仙品: "251,191,36",
  特品: "168,85,247",
  上品: "59,130,246",
  良品: "74,222,128",
  凡品: "180,180,180",
};

const RARITY_BG: Record<string, string> = {
  神珍: "from-red-500/20 via-red-500/5 to-transparent",
  仙品: "from-amber-400/18 via-amber-400/5 to-transparent",
  特品: "from-purple-400/18 via-purple-400/5 to-transparent",
  上品: "from-blue-400/18 via-blue-400/5 to-transparent",
  良品: "from-green-400/15 via-green-400/3 to-transparent",
  凡品: "from-white/8 via-white/2 to-transparent",
};

function imgName(name: string) {
  return `/wukong/img/weapons/${name.replace(/[·]/g, '_')}.png`;
}

export default function Arsenal() {
  const [activeName, setActiveName] = useState(weapons[0].name);
  const current = weapons.find((w) => w.name === activeName) || weapons[0];

  return (
    <section id="arsenal" className="page-section bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,149,58,0.04)_0%,transparent_60%)]" />
      <div className="absolute inset-0 z-[1] opacity-[0.025]"><img src="/wukong/画卷.png" alt="" className="w-full h-full object-cover" /></div>
      <div className="max-w-[1300px] w-full relative z-[2] mx-auto">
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
                  <img
                    src={imgName(w.name)}
                    alt={w.name}
                    className="w-[30px] h-[30px] object-contain opacity-80"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <span className={`text-[clamp(0.82rem,0.88vw,0.92rem)] font-bold tracking-[0.04em] block truncate ${activeName === w.name ? "text-white/85" : "text-white/50"}`}>{w.name}</span>
                  <span className="text-[clamp(0.52rem,0.56vw,0.62rem)] text-white/18 font-['Cinzel',serif] tracking-[0.08em]">{w.cat} · ATK {w.atk} · CRT {w.crit}</span>
                </div>
                <span className={`shrink-0 text-[clamp(0.5rem,0.55vw,0.6rem)] font-['Cinzel',serif] tracking-[0.1em] px-[0.4em] py-[0.1em] border rounded-[1px] ${RARITY_STYLE[w.rarity]}`}>{w.rarity}</span>
              </button>
            ))}
          </div>

          {/* Right: Weapon detail + spells */}
          <div className="lg:w-[68%]">
            {/* Weapon detail card */}
            <div className="rounded-[2px] overflow-hidden border border-white/[0.05] flex flex-col lg:flex-row min-h-[380px] relative"
              style={{
                background: `linear-gradient(135deg, rgba(${RARITY_COLOR[current.rarity]},0.06) 0%, transparent 40%, rgba(${RARITY_COLOR[current.rarity]},0.03) 100%), radial-gradient(ellipse at 50% 30%, rgba(${RARITY_COLOR[current.rarity]},0.15) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.5) 0%, transparent 45%), rgba(255,255,255,0.01)`,
              }}
            >
              {/* Corner accents */}
              <span className="absolute top-0 left-0 w-[40px] h-[40px] border-t border-l rounded-tl-[2px] opacity-40 z-10"
                style={{ borderColor: `rgba(${RARITY_COLOR[current.rarity]},0.5)` }} />
              <span className="absolute bottom-0 right-0 w-[40px] h-[40px] border-b border-r rounded-br-[2px] opacity-40 z-10"
                style={{ borderColor: `rgba(${RARITY_COLOR[current.rarity]},0.5)` }} />

              {/* Diagonal light beam */}
              <div className="absolute inset-0 z-0 overflow-hidden rounded-[2px] pointer-events-none">
                <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[160%] rotate-[25deg]"
                  style={{ background: `linear-gradient(180deg, rgba(${RARITY_COLOR[current.rarity]},0.06) 0%, transparent 100%)` }} />
              </div>

              <div className="lg:w-[40%] flex items-center justify-center p-6 relative z-[1]">
                <img
                  src={imgName(current.name)}
                  alt={current.name}
                  className="w-auto h-[210px] max-h-[270px] object-contain"
                  style={{ filter: `drop-shadow(0 0 25px rgba(${RARITY_COLOR[current.rarity]},0.35)) drop-shadow(0 8px 20px rgba(0,0,0,0.7))` }}
                />
              </div>
              <div className="lg:w-[60%] p-[clamp(24px,2.8vw,40px)] flex flex-col">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className={`inline-block px-[0.6em] py-[0.15em] text-[clamp(0.55rem,0.6vw,0.65rem)] border rounded-[1px] font-['Cinzel',serif] tracking-[0.1em] ${RARITY_STYLE[current.rarity]}`}>
                    {current.rarity}
                  </span>
                  <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">{current.cat}</span>
                  <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">攻击 {current.atk}</span>
                  <span className="text-[clamp(0.6rem,0.65vw,0.7rem)] text-white/20 font-['Cinzel',serif] tracking-[0.1em]">暴击率 {current.crit}</span>
                </div>
                <h3 className="text-[clamp(1.6rem,2.2vw,2.6rem)] font-bold text-white/80 tracking-[0.04em] mb-3">{current.name}</h3>
                <p className="text-[clamp(0.82rem,0.9vw,0.95rem)] text-white/35 leading-[1.9] mb-2">{current.desc}</p>
                {current.craft && (
                  <p className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-[#c4953a]/35 font-['Cinzel',serif] tracking-[0.08em]">铸造：{current.craft}</p>
                )}
                <p className="text-[clamp(0.65rem,0.7vw,0.75rem)] text-white/20 font-['Cinzel',serif] tracking-[0.08em] mt-1">获取：{current.source}</p>
              </div>
            </div>

            {/* Spells row */}
            <p className="text-[clamp(0.55rem,0.6vw,0.65rem)] text-white/15 font-['Cinzel',serif] tracking-[0.15em] uppercase mt-5 mb-3">五式奇术 · 变化之根基</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[clamp(8px,1vw,12px)]">
              {spells.map((s) => (
                <div key={s.name} className="group bg-white/[0.015] border border-white/[0.04] rounded-[2px] p-[clamp(14px,1.5vw,20px)] hover:border-[#c4953a]/20 transition-all duration-500 hover:bg-white/[0.03] flex flex-col items-center text-center"
                  style={{ boxShadow: "0 0 0 rgba(196,149,58,0)" }}>
                  {/* Seal icon */}
                  <div className="relative mb-[clamp(10px,1.2vw,14px)]">
                    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: "radial-gradient(circle, rgba(196,149,58,0.12) 0%, transparent 70%)", transform: "scale(1.6)" }} />
                    <div className="relative w-[clamp(44px,4.5vw,56px)] h-[clamp(44px,4.5vw,56px)] rounded-full border border-[#c4953a]/30 flex items-center justify-center bg-[#c4953a]/6 group-hover:border-[#c4953a]/50 group-hover:bg-[#c4953a]/12 transition-all duration-500"
                      style={{ boxShadow: "0 0 18px rgba(196,149,58,0.08), inset 0 0 12px rgba(196,149,58,0.04)" }}>
                      <span className="text-[#c4953a]/70 text-[clamp(1rem,1.2vw,1.4rem)] font-bold group-hover:text-[#c4953a] transition-colors"
                        style={{ textShadow: "0 0 8px rgba(196,149,58,0.3)" }}>{s.ch}</span>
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
      </div>
    </section>
  );
}
