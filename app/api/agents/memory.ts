import fs from "fs";
import path from "path";

const LONG_TERM_FILE = path.join(process.cwd(), ".aria-memory.json");
const SHORT_TERM_TTL = 30 * 60 * 1000;

type Entry = { role: "user" | "ai"; text: string; ts: number };
type Session = { entries: Entry[]; updated: number };

const shortTerm = new Map<string, Session>();

export function addMemory(
  sessionId: string,
  role: "user" | "ai",
  text: string,
  mode: "short" | "long"
) {
  const entry: Entry = { role, text, ts: Date.now() };

  if (mode === "short") {
    const s = shortTerm.get(sessionId) ?? { entries: [], updated: 0 };
    s.entries.push(entry);
    s.updated = Date.now();
    shortTerm.set(sessionId, s);
  } else {
    let data: Record<string, Session> = {};
    try {
      if (fs.existsSync(LONG_TERM_FILE)) {
        data = JSON.parse(fs.readFileSync(LONG_TERM_FILE, "utf-8"));
      }
    } catch {}
    if (!data[sessionId]) data[sessionId] = { entries: [], updated: 0 };
    data[sessionId].entries.push(entry);
    data[sessionId].updated = Date.now();
    fs.writeFileSync(LONG_TERM_FILE, JSON.stringify(data, null, 2));
  }
}

export function getMemory(sessionId: string, mode: "short" | "long"): string {
  let entries: Entry[] = [];

  if (mode === "short") {
    const s = shortTerm.get(sessionId);
    if (!s) return "";
    const cutoff = Date.now() - SHORT_TERM_TTL;
    entries = s.entries.filter((e) => e.ts > cutoff).slice(-20);
  } else {
    try {
      if (!fs.existsSync(LONG_TERM_FILE)) return "";
      const data: Record<string, Session> = JSON.parse(
        fs.readFileSync(LONG_TERM_FILE, "utf-8")
      );
      entries = (data[sessionId]?.entries ?? []).slice(-40);
    } catch {
      return "";
    }
  }

  return entries
    .map((e) => `${e.role === "user" ? "User" : "ARIA"}: ${e.text}`)
    .join("\n");
}

export function cleanShortTerm() {
  const cutoff = Date.now() - SHORT_TERM_TTL;
  for (const [id, s] of shortTerm.entries()) {
    if (s.updated < cutoff) shortTerm.delete(id);
  }
}