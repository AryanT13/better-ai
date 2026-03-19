import { NextRequest, NextResponse } from "next/server";
import { runMetaRouter } from "../agents/metarouter";
import { runEnsemble } from "../agents/ensemble";
import { addMemory, getMemory, cleanShortTerm } from "../agents/memory";

const rateLimitMap = new Map<string, { count: number; ts: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const e = rateLimitMap.get(ip);
  if (!e || now - e.ts > 60_000) {
    rateLimitMap.set(ip, { count: 1, ts: now });
    return true;
  }
  if (e.count >= 30) return false;
  e.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const start = Date.now();
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const payload = body.payload as Record<string, string>;
  const message = payload?.text?.trim();
  const sessionId = (body.sessionId as string) ?? "default";
  const memoryMode = (body.memoryMode as "short" | "long") ?? "short";

  if (!message) {
    return NextResponse.json({ error: "No input" }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY ?? "";
  if (!apiKey) {
    return NextResponse.json({ error: "API key missing" }, { status: 503 });
  }

  cleanShortTerm();

  const memory = getMemory(sessionId, memoryMode);
  addMemory(sessionId, "user", message, memoryMode);

  try {
    const decision = await runMetaRouter(message, memory, apiKey);
    const { text, data, agentsUsed } = await runEnsemble(
      decision,
      message,
      memory,
      apiKey
    );

    addMemory(sessionId, "ai", text, memoryMode);

    return NextResponse.json({
      response: { text, data },
      agentsUsed,
      taskType: decision.mode,
      latencyMs: Date.now() - start,
    });
  } catch (err) {
    console.error("Orchestrator error:", err);
    return NextResponse.json({ error: "Agent call failed" }, { status: 500 });
  }
}