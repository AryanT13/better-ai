export type MetaRouterDecision = {
  mode: "single" | "ensemble";
  agents: { id: string; subtask: string }[];
};

const ENSEMBLE_KEYWORDS = [
  "simulate", "simulation", "analysis", "analyse", "analyze",
  "compare", "forecast", "predict", "graph", "chart", "data",
  "explain", "breakdown", "research", "pros and cons", "versus", "vs",
];

export async function runMetaRouter(
  message: string,
  _memory: string,
  _apiKey: string
): Promise<MetaRouterDecision> {
  const lower = message.toLowerCase();
  const needsEnsemble = ENSEMBLE_KEYWORDS.some((k) => lower.includes(k));

  if (needsEnsemble) {
    return {
      mode: "ensemble",
      agents: [
        { id: "mistral", subtask: message },
        { id: "llama", subtask: message },
      ],
    };
  }

  return {
    mode: "single",
    agents: [{ id: "llama", subtask: message }],
  };
}