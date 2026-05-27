import { buildSystemPrompt } from "./lore-data";

const SYSTEM = buildSystemPrompt();

interface HistoryEntry {
  role: "user" | "assistant";
  content: string;
}

const store = new Map<string, HistoryEntry[]>();

export function getHistory(sid: string) {
  if (!store.has(sid)) store.set(sid, []);
  return store.get(sid)!;
}

export async function chat(message: string, sessionId: string) {
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) throw new Error("请设置 DEEPSEEK_API_KEY 环境变量");

  const history = getHistory(sessionId);

  const messages = [
    { role: "system", content: SYSTEM },
    ...history.map((h) => ({
      role: h.role,
      content: h.content,
    })),
    { role: "user", content: message },
  ];

  const resp = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      max_tokens: 300,
      temperature: 0.7,
      messages,
    }),
  });

  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`DeepSeek API 错误 (${resp.status}): ${err}`);
  }

  const data = await resp.json();
  const reply = data.choices?.[0]?.message?.content || "（无言）";

  history.push({ role: "user", content: message });
  history.push({ role: "assistant", content: reply });
  if (history.length > 20) history.splice(0, 2);

  return reply;
}
