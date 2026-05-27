"use client";

import { useEffect, useRef } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Lore from "@/components/Lore";
import Arsenal from "@/components/Arsenal";
import Transformations from "@/components/Transformations";
import Bestiary from "@/components/Bestiary";
import Treasures from "@/components/Treasures";
import Drinks from "@/components/Drinks";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";
import AIChat from "@/components/AIChat";

export default function Home() {
  const ticking = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15, rootMargin: "0px 0px -20px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => obs.observe(el));

    const guide = document.querySelector(".scroll-guide") as HTMLElement | null;
    const onScroll = () => {
      if (guide) guide.style.opacity = window.scrollY > 100 ? "0" : "1";
      if (!ticking.current) {
        requestAnimationFrame(() => {
          document.querySelectorAll(".ink-corner").forEach((el) => {
            (el as HTMLElement).style.transform = `translateY(${window.scrollY * 0.03}px)`;
          });
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <div className="fixed bottom-[2.5vw] left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2.5 scroll-guide transition-opacity duration-600 max-sm:hidden">
        <div className="w-5 h-5 border-r border-b border-white/25 rotate-45 animate-[scrollBounce_2.5s_ease-in-out_infinite]" />
        <span className="font-['Cinzel',serif] text-[0.65vw] tracking-[0.3em] text-white/20">SCROLL</span>
      </div>
      <Lore />
      <Arsenal />
      <Transformations />
      <Treasures />
      <Drinks />
      <Quote />
      <Bestiary />
      <Footer />
      <AIChat />
    </>
  );
}
