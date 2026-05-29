"use client";

import { useState, useEffect } from "react";

const items = [
  { href: "#lore", label: "天命" },
  { href: "#arsenal", label: "兵器" },
  { href: "#forms", label: "变化" },
  { href: "#treasures", label: "珍玩" },
  { href: "#drinks", label: "酒食" },
  { href: "#bestiary", label: "影神图" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const secs = document.querySelectorAll(".page-section");
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.5 });
    secs.forEach((s) => obs.observe(s));

    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      setVisible(!pastHero);
    };

    const onMove = (e: MouseEvent) => {
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      setVisible(!pastHero || e.clientY < 60);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-[4vw] py-[2.5vw] flex items-center justify-between pointer-events-none max-sm:px-6 max-sm:py-5">
      <div className={`flex gap-[2.5vw] max-sm:gap-5 pointer-events-auto transition-transform duration-300 ${visible ? "translate-y-0 opacity-100" : "-translate-y-[120%] opacity-0"}`}>
        {items.map((i) => (
          <a key={i.href} href={i.href} className={`text-[0.85vw] max-sm:text-[11px] tracking-[0.15em] no-underline transition-all duration-400 ${active === i.href.slice(1) ? "text-white [text-shadow:0_0_12px_rgba(255,255,255,0.5)]" : "text-white/40 hover:text-white hover:[text-shadow:0_0_12px_rgba(255,255,255,0.5)]"}`}>{i.label}</a>
        ))}
      </div>
      <div className="flex items-center gap-[2vw] max-sm:gap-3 pointer-events-auto">
        <a href="https://www.heishenhua.com" target="_blank" rel="noopener noreferrer" className="text-white/25 text-[0.78vw] max-sm:text-[10px] tracking-[0.15em] font-['Cinzel',serif] no-underline hover:text-[#c4953a] transition-colors duration-300">官网 ↗</a>
        <span className="text-white/50 text-[0.85vw] max-sm:text-[11px] tracking-[0.2em] font-['Cinzel',serif]">BLACK MYTH · WUKONG</span>
      </div>
    </nav>
  );
}
