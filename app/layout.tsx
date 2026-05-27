import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Black Myth: Wukong — 天命人 · 粉丝站",
  description: "《黑神话：悟空》粉丝致敬站——天命人重走西游路，夺回大圣六根。兵器法宝、七十二变、妖王图鉴，以及 AI 大圣问答。",
  openGraph: {
    title: "Black Myth: Wukong — 天命人",
    description: "《黑神话：悟空》粉丝致敬站 · 兵器法宝 · 七十二变 · 妖王图鉴",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@200;300;400;600;700;900&family=Cinzel:wght@400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
