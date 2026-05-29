import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  gradient?: string; // e.g. "ellipse_at_50%_0%,rgba(196,149,58,0.04)_0%,transparent_60%"
  maxWidth?: string; // e.g. "1300px" (without the max-w-[…] wrapper)
  bg?: string;
  showPainting?: boolean;
}

export default function Section({
  id,
  children,
  gradient = "ellipse_at_50%_0%,rgba(196,149,58,0.04)_0%,transparent_60%",
  maxWidth = "1300",
  bg = "#0a0a0a",
  showPainting = true,
}: SectionProps) {
  return (
    <section id={id} className="page-section" style={{ backgroundColor: bg }}>
      <div
        className="absolute inset-0 z-0"
        style={{ background: `radial-gradient(${gradient})` }}
      />
      {showPainting && (
        <div className="absolute inset-0 z-[1] opacity-[0.025]">
          <img
            src="/wukong/画卷.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div
        className="w-full relative z-[2] mx-auto"
        style={{ maxWidth: `${maxWidth}px` }}
      >
        {children}
      </div>
    </section>
  );
}
