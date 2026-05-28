# 黑神话：悟空 「天命人」粉丝站

> 踏南天，碎凌霄！若一去不回，便一去不回！

基于 **Next.js + Claude Code** 从零构建的《黑神话：悟空》粉丝致敬站。暗黑东方美学 + 金属金点缀，6 大板块单页应用，搭载 DeepSeek「AI 大圣」智能问答。

**在线演示**: [wukong-fan.vercel.app](https://wukong-fan.vercel.app)

---

## 页面截图

| 首页 | 天命之路 |
|------|----------|
| ![首页](screenshots/首页.png) | ![天命之路](screenshots/天命之路.png) |

| 兵器法宝 | 七十二变 |
|----------|----------|
| ![兵器](screenshots/兵器法宝.png) | ![变化](screenshots/变化.png) |

| 影神图 | 珍玩 | 酒食 |
|--------|------|------|
| ![影神图](screenshots/影神图.png) | ![珍玩](screenshots/珍玩.png) | ![酒食](screenshots/酒食.png) |

| AI 大圣问答 |
|-------------|
| ![AI问答](screenshots/AI大圣.png) |

---

## 功能模块

| 模块 | 内容 |
|------|------|
| **天命之路** | 六章山河卡片：火照黑云 → 未竟，每章展示关底妖王与大圣根器 |
| **兵器法宝** | 24 把兵器（孤品/兽棍/鳞棍/出云棍/几丁棍）+ 5 式核心法术 |
| **七十二变** | 10 种变身形态（赤潮/乌川/碧尘/玄渊/黯雷/灰蛰/皓霜/藕雹/金岚/青穹） |
| **影神图** | 203 位人物图鉴：妖王 26 · 头目 55 · 人物 32 · 小妖 90 |
| **珍玩** | 37 件珍玩，佩戴即获被动效果 |
| **酒食** | 葫芦 10 · 酒品 9 · 泡酒物 27，共 46 种 |
| **AI 大圣** | DeepSeek API 驱动，以大圣口吻回答西游相关问题，含 13 条知识库 |

---

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16 · React 19 · TypeScript |
| 样式 | Tailwind CSS v4 · `clamp()` 响应式排版 · 零手写媒体查询 |
| AI | DeepSeek API (`deepseek-chat`) · AI 角色扮演 · 知识库 RAG |
| 动效 | CSS `@keyframes` · `IntersectionObserver` 滚动渐现 · `mousemove` 导航交互 |
| 部署 | Vercel · GitHub |

### 开发方式

**100% Claude Code 自然语言驱动开发。** 从页面结构到样式细节到动效交互，全部通过自然语言指令生成。零手写 CSS 媒体查询，完整验证「人机协作」全栈交付模式。

---

## 本地运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 启动生产服务
npm run start
```

需要创建 `.env.local` 文件配置 DeepSeek API Key：

```env
DEEPSEEK_API_KEY=sk-your-key-here
```

---

## 项目结构

```
├── app/
│   ├── page.tsx              # 主页面（6 大 section 串联）
│   ├── layout.tsx            # 根布局
│   └── api/chat/route.ts     # AI 对话 API 路由
├── components/
│   ├── Nav.tsx               # 智能导航栏（滚动隐藏 + 鼠标唤醒）
│   ├── Hero.tsx              # 首页（视差背景 + 四句对话）
│   ├── Lore.tsx              # 天命之路（六章卡片网格）
│   ├── Quote.tsx             # 西行总览（数据统计）
│   ├── Arsenal.tsx           # 兵器法宝（兵器列表 + 法术卡片）
│   ├── Transformations.tsx   # 七十二变（视频演示 + 技能详情）
│   ├── Bestiary.tsx          # 影神图（六章分类 + 判词详情）
│   ├── Treasures.tsx         # 珍玩列表
│   ├── Drinks.tsx            # 酒食系统
│   └── AIChat.tsx            # AI 大圣问答界面
├── lib/
│   ├── lore-data.ts          # AI 知识库（13 条游戏资料）
│   └── chain.ts              # DeepSeek API 调用 + 会话管理
├── data/
│   ├── wukong-items.json     # 兵器/珍玩/酒食数据
│   └── wukong-bestiary.json  # 影神图数据
└── public/wukong/
    ├── img/                  # 图片资源（武器、变身图标等）
    └── 画卷.png              # 装饰纹理背景
```

---

## 许可

本项目为粉丝致敬作品，与游戏科学 (Game Science) 无关。游戏图片与资料版权归游戏科学所有。
