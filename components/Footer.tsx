export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] py-[clamp(30px,4vw,60px)] border-t border-white/[0.04]">
      <div className="max-w-[1100px] w-full mx-auto px-[4vw] flex flex-col items-center gap-[1.5vw]">
        <p className="font-['Cinzel',serif] text-[clamp(14px,1.4vw,18px)] tracking-[0.3em] text-[#c4953a]">BLACK MYTH · WUKONG</p>
        <p className="text-[clamp(11px,0.8vw,13px)] tracking-[0.1em] text-white/20">游戏科学 · Game Science · 2024.08.20</p>
        <p className="text-[clamp(10px,0.7vw,12px)] tracking-[0.05em] text-white/12 mt-1">本网站为粉丝自制作品，与 Game Science / 游戏科学 无任何关联。</p>
        <div className="flex gap-[2vw] mt-[1vw]">
          <a href="https://www.heishenhua.com" className="text-white/15 text-[clamp(9px,0.7vw,11px)] tracking-[0.1em] no-underline hover:text-[#c4953a] transition-colors duration-300">官网</a>
          <a href="https://store.steampowered.com/app/2358720" className="text-white/15 text-[clamp(9px,0.7vw,11px)] tracking-[0.1em] no-underline hover:text-[#c4953a] transition-colors duration-300">Steam</a>
          <a href="https://space.bilibili.com/642775251" className="text-white/15 text-[clamp(9px,0.7vw,11px)] tracking-[0.1em] no-underline hover:text-[#c4953a] transition-colors duration-300">Bilibili</a>
        </div>
      </div>
    </footer>
  );
}
