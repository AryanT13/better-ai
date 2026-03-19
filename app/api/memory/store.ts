import fs from "fs";
import path from "path";

const SHORT_TERM_TTL = 30 * 60 * 1000; // 30 minutes
const LONG_TERM_FILE = path.join(process.cwd(), ".memory.json");

type MemoryEntry = {
  role: "user" | "ai";
  text: string;
  timestamp: number;
};

type SessionMemory = {
  entries: MemoryEntry[];
  lastUpdated: number;
};

const shortTermStore = new Map<string, SessionMemory>();

export function addToMemory(
  sessionId: string,
  role: "user" | "ai",
  text: string,
  mode: "short" | "long"
) {
  const entry: MemoryEntry = { role, text, timestamp: Date.now() };

  if (mode === "short") {
    const existing = shortTermStore.get(sessionId) ?? { entries: [], lastUpdated: 0 };
    existing.entries.push(entry);
    existing.lastUpdated = Date.now();
    shortTermStore.set(sessionId, existing);
  } else {
    let data: Record<string, SessionMemory> = {};
    if (fs.existsSync(LONG_TERM_FILE)) {
      data = JSON.parse(fs.readFileSync(LONG_TERM_FILE, "utf-8"));
    }
    if (!data[sessionId]) data[sessionId] = { entries: [], lastUpdated: 0 };
    data[sessionId].entries.push(entry);
    data[sessionId].lastUpdated = Date.now();
    fs.writeFileSync(LONG_TERM_FILE, JSON.stringify(data, null, 2));
  }
}

export function getMemory(sessionId: string, mode: "short" | "long"): string {
  let entries: MemoryEntry[] = [];

  if (mode === "short") {
    const session = shortTermStore.get(sessionId);
    if (!session) return "";
    const cutoff = Date.now() - SHORT_TERM_TTL;
    entries = session.entries.filter((e) => e.timestamp > cutoff).slice(-20);
  } else {
    if (!fs.existsSync(LONG_TERM_FILE)) return "";
    const data: Record<string, SessionMemory> = JSON.parse(
      fs.readFileSync(LONG_TERM_FILE, "utf-8")
    );
    entries = (data[sessionId]?.entries ?? []).slice(-40);
  }

  return entries.map((e) => `${e.role === "user" ? "User" : "AI"}: ${e.text}`).join("\n");
}

export function cleanExpiredShortTerm() {
  const cutoff = Date.now() - SHORT_TERM_TTL;
  for (const [id, session] of shortTermStore.entries()) {
    if (session.lastUpdated < cutoff) shortTermStore.delete(id);
  }
}
