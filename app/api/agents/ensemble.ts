import OpenAI from "openai";
import { getFallbackChain, AgentConfig } from "./registry";
import { MetaRouterDecision } from "./metarouter";
import { TaskType } from "./registry";

const client = (apiKey: string) =>
  new OpenAI({ baseURL: "https://openrouter.ai/api/v1", apiKey });

const ARIA_PROMPT = `You are ARIA, an advanced AI assistant modelled after JARVIS from Iron Man. Rules:
- Address the user as "sir" naturally, not in every sentence
- Be decisive, confident, and concise — never ask clarifying questions
- Always act on the most reasonable interpretation of the request immediately
- If data or a simulation is requested, generate plausible values and include them — never ask for confirmation
- For simulations or data requests, include a JSON data block at the end EXACTLY like this:
[DATA_START] [{"name":"Day 1","value":100},{"name":"Day 2","value":110}] [DATA_END]
- Do not use ASCII charts — only the JSON block above
- Sound intelligent, dry, and helpful — never robotic or overly enthusiastic`;

// Infer task type from message for fallback chain selection
function inferTask(message: string): TaskType {
  const lower = message.toLowerCase();
  if (/\b(code|function|script|bug|error|program|implement)\b/.test(lower)) return "code";
  if (/\b(simulate|simulation|forecast|predict|graph|chart|data|trend)\b/.test(lower)) return "simulation";
  if (/\b(research|find|search|explain|what is|who is|history)\b/.test(lower)) return "research";
  if (/\b(image|picture|photo|see|look|vision)\b/.test(lower)) return "vision";
  return "chat";
}

async function callAgentWithFallback(
  subtask: string,
  memory: string,
  apiKey: string,
  task: TaskType
): Promise<{ result: string; agentUsed: AgentConfig }> {
  const chain = getFallbackChain(task);

  const messages: { role: "system" | "user"; content: string }[] = [
    { role: "system", content: ARIA_PROMPT },
  ];
  if (memory) {
    messages.push({ role: "system", content: `Conversation history:\n${memory}` });
  }
  messages.push({ role: "user", content: subtask });

  for (const agent of chain) {
    try {
      const res = await client(apiKey).chat.completions.create({
        model: agent.model,
        messages,
      });
      const result = res.choices[0]?.message?.content ?? "";
      if (result) return { result, agentUsed: agent };
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      // On 429 or 5xx, try next model. On other errors, also try next.
      console.warn(`Agent ${agent.id} failed (${status ?? "error"}), trying next...`);
      continue;
    }
  }

  throw new Error("All models exhausted — no response available");
}

async function mergeResponses(
  parts: { agentId: string; result: string }[],
  originalMessage: string,
  apiKey: string
): Promise<string> {
  const combined = parts.map((p) => `[${p.agentId}]: ${p.result}`).join("\n\n");
  const prompt = `Merge these AI contributions into one seamless ARIA response. Sound like one intelligent assistant. Keep any [DATA_START] blocks at the very end. Do not mention multiple AIs.

Original request: "${originalMessage}"
Contributions:
${combined}`;

  try {
    const chain = getFallbackChain("chat");
    for (const agent of chain) {
      try {
        const res = await client(apiKey).chat.completions.create({
          model: agent.model,
          messages: [
            { role: "system", content: ARIA_PROMPT },
            { role: "user", content: prompt },
          ],
        });
        const result = res.choices[0]?.message?.content;
        if (result) return result;
      } catch {
        continue;
      }
    }
  } catch {}
  return combined;
}

export async function runEnsemble(
  decision: MetaRouterDecision,
  originalMessage: string,
  memory: string,
  apiKey: string
): Promise<{ text: string; data: unknown; agentsUsed: string[] }> {
  const task = inferTask(originalMessage);

  const results = await Promise.all(
    decision.agents.map(async (a) => {
      const { result, agentUsed } = await callAgentWithFallback(
        a.subtask,
        memory,
        apiKey,
        task
      );
      return { agentId: agentUsed.id, result };
    })
  );

  const fullText =
    decision.mode === "single"
      ? results[0].result
      : await mergeResponses(results, originalMessage, apiKey);

  let text = fullText;
  let data = null;

  const match = fullText.match(/\[DATA_START\]([\s\S]*?)\[DATA_END\]/);
  if (match) {
    try {
      data = JSON.parse(match[1].trim());
      text = fullText.replace(/\[DATA_START\][\s\S]*?\[DATA_END\]/, "").trim();
    } catch {
      // keep original text if parse fails
    }
  }

  return { text, data, agentsUsed: results.map((r) => r.agentId) };
}