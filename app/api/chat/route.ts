import { NextRequest, NextResponse } from "next/server";
import { chat } from "@/lib/chain";

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = (await req.json()) as { message: string; sessionId: string };
    if (!message?.trim()) return NextResponse.json({ error: "消息为空" }, { status: 400 });

    const reply = await chat(message, sessionId || "default");
    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "未知错误";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
