import { TaskType } from "./registry";

const TASK_KEYWORDS: Record<TaskType, string[]> = {
  simulation: ["simulate", "simulation", "predict", "forecast", "model", "stock", "scenario"],
  vision: ["look at", "see", "image", "photo", "camera", "what is this", "describe"],
  eeg: ["eeg", "brainwave", "focus", "mental state", "muse", "stress level"],
  voice: ["say", "speak", "read aloud", "voice"],
  research: ["research", "find", "search", "news", "latest", "what happened"],
  code: ["code", "write a function", "debug", "script", "program"],
  image: ["generate image", "draw", "create image", "picture of"],
  chat: [],
};

export function classifyTask(input: string): TaskType {
  const lower = input.toLowerCase();
  for (const [task, keywords] of Object.entries(TASK_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return task as TaskType;
    }
  }
  return "chat";
}
