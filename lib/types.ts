// ── Shared rarity/level badge styles ──
export const LEVEL_BG: Record<string, string> = {
  神珍: "bg-[#c4953a]/15 text-[#c4953a] border-[#c4953a]/30",
  仙品: "bg-purple-500/10 text-purple-300/80 border-purple-500/25",
  特品: "bg-blue-400/10 text-blue-300/70 border-blue-400/20",
  上品: "bg-emerald-400/8 text-emerald-300/60 border-emerald-400/15",
  良品: "bg-green-400/8 text-green-300/60 border-green-400/15",
  凡品: "bg-white/5 text-white/30 border-white/10",
};

// RGB colours for dynamic inline styles
export const RARITY_RGB: Record<string, string> = {
  神珍: "239,68,68",
  仙品: "251,191,36",
  特品: "168,85,247",
  上品: "59,130,246",
  良品: "74,222,128",
  凡品: "180,180,180",
};

// Gradient backgrounds per rarity (used by Arsenal)
export const RARITY_BG: Record<string, string> = {
  神珍: "from-red-500/20 via-red-500/5 to-transparent",
  仙品: "from-amber-400/18 via-amber-400/5 to-transparent",
  特品: "from-purple-400/18 via-purple-400/5 to-transparent",
  上品: "from-blue-400/18 via-blue-400/5 to-transparent",
  良品: "from-green-400/15 via-green-400/3 to-transparent",
  凡品: "from-white/8 via-white/2 to-transparent",
};

// ── Item interfaces ──
export interface Weapon {
  name: string;
  rarity: string;
  cat: string;
  atk: number;
  crit: string;
  desc: string;
  source: string;
  craft?: string;
}

export interface Spell {
  name: string;
  ch: string;
  desc: string;
  cost: string;
}

export interface Form {
  name: string;
  en: string;
  ch: string;
  chapter: string;
  desc: string;
  img: string;
  source: string;
  video?: string;
}

export interface BestiaryItem {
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

export interface Toy {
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

export interface Drink {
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
