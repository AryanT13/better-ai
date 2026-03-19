export type DeviceType = "web" | "glasses" | "eeg" | "mobile" | "api";

export type DeviceInput = {
  device: DeviceType;
  sessionId: string;
  userId?: string;
  payload: {
    text?: string;
    imageBase64?: string;
    eegData?: number[];
    audioBase64?: string;
  };
  metadata?: Record<string, unknown>;
};

export type DeviceOutput = {
  device: DeviceType;
  sessionId: string;
  taskType: string;
  agentUsed: string;
  response: {
    text?: string;
    imageUrl?: string;
    action?: string;
    data?: unknown;
  };
  latencyMs: number;
  error?: string;
};

export function normalizeInput(raw: unknown): DeviceInput {
  const r = raw as Record<string, unknown>;
  return {
    device: (r.device as DeviceType) ?? "web",
    sessionId: (r.sessionId as string) ?? crypto.randomUUID(),
    userId: r.userId as string | undefined,
    payload: (r.payload as DeviceInput["payload"]) ?? { text: r.message as string },
    metadata: r.metadata as Record<string, unknown> | undefined,
  };
}
