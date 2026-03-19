export type TaskType = "chat" | "simulation" | "research" | "code" | "vision";

export type AgentConfig = {
  id: string;
  name: string;
  model: string;
  tasks: TaskType[];
  strengths: string;
  enabled: boolean;
};

export const AGENT_REGISTRY: AgentConfig[] = [
  {
    id: "llama",
    name: "Llama 3.3 70B",
    model: "meta-llama/llama-3.3-70b-instruct:free",
    tasks: ["chat", "research"],
    strengths: "Conversational reasoning, human-like responses, general knowledge",
    enabled: true,
  },
  {
    id: "mistral",
    name: "Mistral Small 3.1",
    model: "mistralai/mistral-small-3.1-24b-instruct:free",
    tasks: ["simulation", "code"],
    strengths: "Data analysis, simulations, structured output, math",
    enabled: true,
  },
  {
    id: "deepseek",
    name: "DeepSeek R1",
    model: "deepseek/deepseek-r1:free",
    tasks: ["code", "simulation", "research"],
    strengths: "Step-by-step reasoning, code, complex analysis",
    enabled: true,
  },
  {
    id: "qwen",
    name: "Qwen 2.5 72B",
    model: "qwen/qwen2.5-72b-instruct:free",
    tasks: ["chat", "research", "simulation", "code"],
    strengths: "Versatile, strong multilingual, good at structured tasks",
    enabled: true,
  },
  {
    id: "gemma",
    name: "Gemma 3 27B",
    model: "google/gemma-3-27b-it:free",
    tasks: ["chat", "research", "vision"],
    strengths: "Conversational, vision capable, research",
    enabled: true,
  },
  {
    id: "phi",
    name: "Phi 4",
    model: "microsoft/phi-4:free",
    tasks: ["code", "simulation"],
    strengths: "Lightweight, fast, strong at code and math",
    enabled: true,
  },
  {
    id: "fallback",
    name: "Free Router",
    model: "openrouter/free",
    tasks: ["chat", "simulation", "research", "code", "vision"],
    strengths: "General fallback for any task",
    enabled: true,
  },
];

// Priority order per task — best model first
const TASK_PRIORITY: Record<TaskType, string[]> = {
  chat:       ["llama", "qwen", "gemma", "mistral", "phi", "fallback"],
  simulation: ["mistral", "deepseek", "qwen", "phi", "llama", "fallback"],
  research:   ["llama", "qwen", "deepseek", "gemma", "mistral", "fallback"],
  code:       ["deepseek", "phi", "mistral", "qwen", "llama", "fallback"],
  vision:     ["gemma", "llama", "qwen", "fallback"],
};

export function getAgentById(id: string): AgentConfig | null {
  return AGENT_REGISTRY.find((a) => a.enabled && a.id === id) ?? null;
}

export function getFallbackChain(task: TaskType): AgentConfig[] {
  const order = TASK_PRIORITY[task] ?? TASK_PRIORITY.chat;
  return order
    .map((id) => AGENT_REGISTRY.find((a) => a.enabled && a.id === id))
    .filter((a): a is AgentConfig => a !== undefined);
}

export function getAgentSummary(): string {
  return AGENT_REGISTRY.filter((a) => a.enabled)
    .map((a) => `- ${a.id}: ${a.strengths}`)
    .join("\n");
}