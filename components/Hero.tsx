"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  useEffect(() => {
    const s = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          if (bgRef.current) bgRef.current.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.08)`;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", s, { passive: true });
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <section id="hero" className="page-section justify-end text-center bg-[#0a0a0a]">
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ backgroundImage: "url('/wukong/steam_library_hero.jpg')" }}
      />
      {/* Dramatic overlay: deep vignette + bottom fade */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,10,0.45)_60%,rgba(10,10,10,0.82)_100%),linear-gradient(to_bottom,rgba(10,10,10,0.3)_0%,transparent_25%,transparent_65%,rgba(10,10,10,0.9)_100%)]" />
      {/* Subtle gold accent layer at top */}
      <div className="absolute top-0 left-0 right-0 h-[15%] z-[2] bg-[linear-gradient(to_bottom,rgba(196,149,58,0.06)_0%,transparent_100%)]" />
      <div className="ink-corner tl" /><div className="ink-corner br" />

      <div className="max-w-[900px] w-full relative z-[2] mx-auto text-center pb-[clamp(40px,6vw,100px)]">
        <div className="text-[clamp(1.6rem,2.5vw,3.2rem)] text-white/80 font-bold tracking-[0.06em] leading-[1.8] mb-[2vw] reveal space-y-[clamp(2px,0.3vw,6px)] [text-shadow:0_4px_60px_rgba(0,0,0,0.95),0_0_120px_rgba(0,0,0,0.7)]">
          <p className="text-white/40 text-[clamp(1rem,1.6vw,1.8rem)]">「大圣，此去欲何？」</p>
          <p>「踏南天，<span className="text-[#c4953a] [text-shadow:0_0_40px_rgba(196,149,58,0.5)]">碎凌霄</span>！」</p>
          <p className="text-white/40 text-[clamp(1rem,1.6vw,1.8rem)]">「若一去不回？」</p>
          <p>「便<span className="text-[#c4953a] [text-shadow:0_0_40px_rgba(196,149,58,0.5)]">一去</span>不回！」</p>
        </div>
        <div className="w-24 h-px mx-auto mb-[1.5vw] bg-[linear-gradient(90deg,transparent,rgba(196,149,58,0.5),transparent)] reveal" />
        <p className="font-['Cinzel',serif] text-[clamp(9px,0.8vw,12px)] tracking-[0.4em] text-white/25 reveal">
          天命人 · THE DESTINED ONE&emsp;—&emsp;BLACK MYTH: WUKONG
        </p>
      </div>
    </section>
  );
}
