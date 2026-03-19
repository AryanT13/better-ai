"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Mic, MicOff, Plus, MessageSquare, Settings, Volume2, VolumeX, Trash2, RotateCcw, X, Zap, Sun, Moon } from "lucide-react";
import Link from "next/link";

interface Message {
  from: "user" | "ai";
  text: string;
  data?: { name: string; value: number }[];
  agents?: string[];
  ts: number;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

const SESSION_ID = "aria-" + Math.random().toString(36).slice(2, 8);
const STORAGE_KEY = "aria-chats";
const TRASH_KEY = "aria-trash";

function loadChats(): Chat[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function saveChats(chats: Chat[]) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(chats)); } catch {}
}
function loadTrash(): Chat[] {
  try {
    const raw = localStorage.getItem(TRASH_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function saveTrash(trash: Chat[]) {
  try { localStorage.setItem(TRASH_KEY, JSON.stringify(trash)); } catch {}
}

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [trash, setTrash] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [memoryMode, setMemoryMode] = useState<"short" | "long">("short");
  const [showTrash, setShowTrash] = useState(false);
  const [hoveredChat, setHoveredChat] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const savedChats = loadChats();
    const savedTrash = loadTrash();
    if (savedChats.length > 0) {
      setChats(savedChats);
      setActiveChatId(savedChats[0].id);
    } else {
      const id = Date.now().toString();
      const initial: Chat[] = [{ id, title: "New conversation", messages: [], createdAt: Date.now(), updatedAt: Date.now() }];
      setChats(initial);
      setActiveChatId(id);
      saveChats(initial);
    }
    setTrash(savedTrash);
  }, []);

  useEffect(() => { if (chats.length > 0) saveChats(chats); }, [chats]);
  useEffect(() => { saveTrash(trash); }, [trash]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chats, isLoading]);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  const speak = useCallback((text: string) => {
    if (!voiceMode) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/[#*`]/g, "").replace(/\[.*?\]/g, "").slice(0, 500);
    const utt = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) => v.name.includes("Google US English") || v.name.includes("Daniel"));
    if (preferred) utt.voice = preferred;
    utt.pitch = 0.95; utt.rate = 1.05;
    utt.onstart = () => setIsSpeaking(true);
    utt.onend = () => setIsSpeaking(false);
    utt.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utt);
  }, [voiceMode]);

  const stopSpeaking = () => { window.speechSynthesis.cancel(); setIsSpeaking(false); };

  const startListening = () => {
    const SR = (window as unknown as { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition
      || (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition;
    if (!SR) return alert("Voice input not supported in this browser.");
    stopSpeaking();
    const recognition = new SR();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const transcript = e.results[0][0].transcript;
      if (transcript.trim()) sendMessage(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  const stopListening = () => { recognitionRef.current?.stop(); setIsListening(false); };

  const newChat = () => {
    const id = Date.now().toString();
    const chat: Chat = { id, title: "New conversation", messages: [], createdAt: Date.now(), updatedAt: Date.now() };
    setChats((prev) => [chat, ...prev]);
    setActiveChatId(id);
  };

  const deleteChat = (id: string) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    setTrash((prev) => [{ ...chat }, ...prev]);
    setChats((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      if (activeChatId === id) {
        setActiveChatId(updated[0]?.id ?? null);
        if (updated.length === 0) {
          const newId = Date.now().toString();
          const fresh: Chat = { id: newId, title: "New conversation", messages: [], createdAt: Date.now(), updatedAt: Date.now() };
          setTimeout(() => { setChats([fresh]); setActiveChatId(newId); }, 0);
        }
      }
      return updated;
    });
  };

  const restoreChat = (id: string) => {
    const chat = trash.find((c) => c.id === id);
    if (!chat) return;
    setChats((prev) => [chat, ...prev]);
    setTrash((prev) => prev.filter((c) => c.id !== id));
    setActiveChatId(chat.id);
    setShowTrash(false);
  };

  const permanentDelete = (id: string) => setTrash((prev) => prev.filter((c) => c.id !== id));

  const sendMessage = async (overrideText?: string) => {
    const text = overrideText ?? input;
    if (!text.trim() || isLoading) return;
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "24px";
    setIsLoading(true);

    const userMsg: Message = { from: "user", text, ts: Date.now() };
    setChats((prev) => prev.map((c) => {
      if (c.id !== activeChatId) return c;
      const title = c.messages.length === 0 ? text.slice(0, 40) : c.title;
      return { ...c, title, messages: [...c.messages, userMsg], updatedAt: Date.now() };
    }));

    try {
      const res = await fetch("/api/orchestrator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ device: "web", sessionId: SESSION_ID, memoryMode, payload: { text } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed");

      const aiMsg: Message = {
        from: "ai",
        text: json.response?.text ?? "No response",
        data: json.response?.data,
        agents: json.agentsUsed,
        ts: Date.now(),
      };
      setChats((prev) => prev.map((c) => c.id !== activeChatId ? c : { ...c, messages: [...c.messages, aiMsg], updatedAt: Date.now() }));
      if (voiceMode) speak(aiMsg.text);
    } catch (err: unknown) {
      const errorMsg: Message = {
        from: "ai",
        text: `Error: ${err instanceof Error ? err.message : "Unknown error"}`,
        ts: Date.now(),
      };
      setChats((prev) => prev.map((c) => c.id !== activeChatId ? c : { ...c, messages: [...c.messages, errorMsg], updatedAt: Date.now() }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "24px";
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0c0c0f;
          --surface: #131318;
          --surface2: #1a1a24;
          --border: rgba(255,255,255,0.06);
          --border-hover: rgba(255,255,255,0.12);
          --text-primary: #f0f0f5;
          --text-secondary: #8b8b9e;
          --text-muted: #3d3d50;
          --accent: #6366f1;
          --accent-dim: rgba(99,102,241,0.15);
          --accent-glow: rgba(99,102,241,0.3);
          --user-bubble: #6366f1;
          --ai-bubble: #131318;
          --danger: #ef4444;
          --font: 'Sora', sans-serif;
          --mono: 'JetBrains Mono', monospace;
        }
        .light {
          --bg: #f5f5f8;
          --surface: #ffffff;
          --surface2: #ebebf0;
          --border: rgba(0,0,0,0.08);
          --border-hover: rgba(0,0,0,0.15);
          --text-primary: #111118;
          --text-secondary: #5a5a72;
          --text-muted: #a0a0b8;
          --accent: #6366f1;
          --accent-dim: rgba(99,102,241,0.1);
          --accent-glow: rgba(99,102,241,0.2);
          --user-bubble: #6366f1;
          --ai-bubble: #ffffff;
          --danger: #ef4444;
        }

        body { background: var(--bg); color: var(--text-primary); font-family: var(--font); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.75); } }

        .chat-item { transition: background 0.15s ease; border-radius: 8px; }
        .chat-item:hover { background: var(--surface2) !important; }
        .chat-item.active { background: var(--surface2) !important; }

        .sidebar-btn {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px; border-radius: 8px; border: none;
          background: transparent; color: var(--text-secondary);
          cursor: pointer; font-size: 13px; font-family: var(--font);
          width: 100%; text-align: left;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .sidebar-btn:hover { background: var(--surface2); color: var(--text-primary); }
        .sidebar-btn.active { background: var(--surface2); color: var(--text-primary); }

        .icon-btn {
          display: flex; align-items: center; justify-content: center;
          border: none; background: transparent; cursor: pointer;
          border-radius: 6px; transition: background 0.15s ease, color 0.15s ease;
          color: var(--text-muted);
        }
        .icon-btn:hover { background: var(--surface2); color: var(--text-secondary); }

        .send-btn {
          width: 34px; height: 34px; border-radius: 8px; border: none;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease; flex-shrink: 0;
        }
        .send-btn.active { background: var(--accent); box-shadow: 0 0 16px var(--accent-glow); }
        .send-btn.inactive { background: var(--surface2); cursor: not-allowed; }

        .mic-btn {
          width: 34px; height: 34px; border-radius: 8px; border: none;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease; flex-shrink: 0;
        }
        .mic-btn.listening { background: var(--danger); box-shadow: 0 0 12px rgba(239,68,68,0.4); }
        .mic-btn.idle { background: var(--surface2); }

        .voice-toggle {
          display: flex; align-items: center; gap: 7px;
          padding: 7px 14px; border-radius: 20px; border: 1px solid var(--border);
          background: transparent; color: var(--text-secondary);
          cursor: pointer; font-size: 12px; font-family: var(--font); font-weight: 500;
          transition: all 0.15s ease;
        }
        .voice-toggle.on { border-color: var(--accent); background: var(--accent-dim); color: var(--text-primary); }
        .voice-toggle:hover { border-color: var(--border-hover); }

        .theme-btn {
          padding: 7px; border: 1px solid var(--border); border-radius: 8px;
          background: transparent; color: var(--text-secondary);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.15s ease;
        }
        .theme-btn:hover { border-color: var(--border-hover); color: var(--text-primary); background: var(--surface2); }

        .message { animation: fadeUp 0.2s ease; }

        .markdown-body { font-size: 14px; line-height: 1.7; color: var(--text-primary); }
        .markdown-body p { margin: 0 0 10px 0; }
        .markdown-body p:last-child { margin: 0; }
        .markdown-body ul, .markdown-body ol { margin: 6px 0 10px 18px; }
        .markdown-body li { margin-bottom: 3px; }
        .markdown-body code { background: var(--surface2); padding: 2px 6px; border-radius: 4px; font-size: 12px; font-family: var(--mono); }
        .markdown-body pre { background: var(--bg); padding: 14px; border-radius: 8px; overflow-x: auto; margin: 10px 0; border: 1px solid var(--border); }
        .markdown-body pre code { background: none; padding: 0; }
        .markdown-body h1, .markdown-body h2, .markdown-body h3 { margin: 14px 0 6px; font-weight: 600; }
        .markdown-body strong { color: var(--text-primary); }

        .input-area {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          transition: border-color 0.2s ease;
        }
        .input-area:focus-within { border-color: rgba(99,102,241,0.4); }

        textarea { font-family: var(--font) !important; }

        .new-chat-btn {
          display: flex; align-items: center; gap: 9px;
          padding: 10px 14px; border-radius: 10px;
          border: 1px dashed var(--border);
          background: transparent; color: var(--text-secondary);
          cursor: pointer; font-size: 13px; font-family: var(--font);
          width: 100%; margin-bottom: 12px;
          transition: all 0.15s ease;
        }
        .new-chat-btn:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }

        .section-label {
          font-size: 10px; font-weight: 600; letter-spacing: 1.5px;
          color: var(--text-muted); padding: 0 12px; margin-bottom: 6px;
          text-transform: uppercase; font-family: var(--mono);
        }

        .trash-item { transition: background 0.15s ease; border-radius: 8px; }
        .trash-item:hover { background: var(--surface2); }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 4px; }
      `}</style>

      <div className={isDark ? "" : "light"} style={{ display: "flex", height: "100vh", background: "var(--bg)", overflow: "hidden" }}>

        {/* Sidebar */}
        <aside style={{
          width: "252px", flexShrink: 0,
          background: "var(--surface)",
          borderRight: "1px solid var(--border)",
          display: "flex", flexDirection: "column",
          padding: "16px 12px",
        }}>
          <div style={{ padding: "4px 12px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Zap size={14} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "700", letterSpacing: "1px", color: "var(--text-primary)" }}>ARIA</div>
                <div style={{ fontSize: "9px", color: "var(--text-muted)", letterSpacing: "1.5px", fontWeight: "500", fontFamily: "var(--mono)" }}>MULTI-AI</div>
              </div>
            </div>
          </div>

          <button className="new-chat-btn" onClick={newChat}>
            <Plus size={14} /> New conversation
          </button>

          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "2px" }}>
            {!showTrash && (
              <>
                {chats.length > 0 && <div className="section-label">Recent</div>}
                {chats.map((c) => (
                  <div
                    key={c.id}
                    className={`chat-item ${c.id === activeChatId ? "active" : ""}`}
                    onMouseEnter={() => setHoveredChat(c.id)}
                    onMouseLeave={() => setHoveredChat(null)}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <button
                      onClick={() => setActiveChatId(c.id)}
                      style={{
                        flex: 1, display: "flex", alignItems: "center", gap: "9px",
                        padding: "8px 10px", border: "none", background: "transparent",
                        color: c.id === activeChatId ? "var(--text-primary)" : "var(--text-secondary)",
                        cursor: "pointer", fontSize: "13px", textAlign: "left",
                        fontFamily: "var(--font)", fontWeight: c.id === activeChatId ? "500" : "400",
                        overflow: "hidden",
                      }}
                    >
                      <MessageSquare size={13} style={{ flexShrink: 0, opacity: 0.6 }} />
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</span>
                    </button>
                    {(hoveredChat === c.id || c.id === activeChatId) && (
                      <button className="icon-btn" onClick={(e) => { e.stopPropagation(); deleteChat(c.id); }} style={{ padding: "6px", marginRight: "4px", flexShrink: 0 }}>
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </>
            )}

            {showTrash && (
              <>
                <div className="section-label">Trash — {trash.length} item{trash.length !== 1 ? "s" : ""}</div>
                {trash.length === 0 && <div style={{ fontSize: "12px", color: "var(--text-muted)", padding: "8px 12px" }}>Trash is empty</div>}
                {trash.map((c) => (
                  <div key={c.id} className="trash-item" style={{ display: "flex", alignItems: "center", padding: "6px 10px", gap: "6px" }}>
                    <span style={{ flex: 1, fontSize: "12px", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</span>
                    <button className="icon-btn" onClick={() => restoreChat(c.id)} style={{ padding: "4px", color: "var(--accent)" }}><RotateCcw size={12} /></button>
                    <button className="icon-btn" onClick={() => permanentDelete(c.id)} style={{ padding: "4px", color: "var(--danger)" }}><X size={12} /></button>
                  </div>
                ))}
              </>
            )}
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "12px", display: "flex", flexDirection: "column", gap: "2px", marginTop: "8px" }}>
            <Link href="/voice" style={{ textDecoration: "none" }}>
              <button className="sidebar-btn" style={{ color: "var(--accent)" }}>
                <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "var(--accent-dim)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Zap size={10} color="var(--accent)" />
                </div>
                Voice mode
              </button>
            </Link>
            <button className={`sidebar-btn ${showTrash ? "active" : ""}`} onClick={() => setShowTrash((s) => !s)}>
              <Trash2 size={14} /> Trash {trash.length > 0 ? `(${trash.length})` : ""}
            </button>
            <button className="sidebar-btn" onClick={() => setMemoryMode((m) => m === "short" ? "long" : "short")}>
              <Settings size={14} /> {memoryMode === "short" ? "Session memory" : "Long-term memory"}
            </button>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          <header style={{
            padding: "14px 24px", borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            background: "var(--bg)",
          }}>
            <span style={{ fontSize: "14px", color: "var(--text-secondary)", fontWeight: "500", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "400px" }}>
              {activeChat?.title ?? ""}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {isSpeaking && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent)" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent)", animation: "pulse 1s infinite" }} />
                  Speaking
                  <button onClick={stopSpeaking} style={{ fontSize: "10px", color: "var(--accent)", background: "none", border: "none", cursor: "pointer", textDecoration: "underline", fontFamily: "var(--font)" }}>stop</button>
                </div>
              )}
              <button className="theme-btn" onClick={() => setIsDark((d) => !d)} title={isDark ? "Light mode" : "Dark mode"}>
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
              </button>
              <button className={`voice-toggle ${voiceMode ? "on" : ""}`} onClick={() => { setVoiceMode((v) => !v); stopSpeaking(); }}>
                {voiceMode ? <Volume2 size={13} /> : <VolumeX size={13} />}
                {voiceMode ? "Voice on" : "Voice off"}
              </button>
            </div>
          </header>

          <div style={{ flex: 1, overflowY: "auto", padding: "32px 0", display: "flex", flexDirection: "column" }}>
            <div style={{ maxWidth: "720px", width: "100%", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "28px" }}>

              {(!activeChat || activeChat.messages.length === 0) && (
                <div style={{ textAlign: "center", marginTop: "100px" }}>
                  <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "var(--accent)", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px var(--accent-glow)" }}>
                    <Zap size={24} color="#fff" />
                  </div>
                  <div style={{ fontSize: "20px", fontWeight: "600", color: "var(--text-primary)", marginBottom: "8px" }}>How can I help, sir?</div>
                  <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>Multi-model AI assistant · Ask anything</div>
                </div>
              )}

              {activeChat?.messages.map((msg, i) => (
                <div key={i} className="message">
                  {msg.from === "ai" && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "9px", flexShrink: 0, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px", boxShadow: "0 0 12px var(--accent-glow)" }}>
                        <Zap size={13} color="#fff" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ background: "var(--ai-bubble)", border: "1px solid var(--border)", borderRadius: "4px 16px 16px 16px", padding: "14px 18px" }}>
                          <div className="markdown-body"><ReactMarkdown>{msg.text}</ReactMarkdown></div>
                          {msg.data && msg.data.length > 0 && (
                            <div style={{ marginTop: "16px", height: "200px", background: "var(--bg)", borderRadius: "10px", padding: "12px", border: "1px solid var(--border)" }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={msg.data}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} fontFamily="var(--mono)" />
                                  <YAxis stroke="var(--text-muted)" fontSize={10} fontFamily="var(--mono)" />
                                  <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "11px", fontFamily: "var(--mono)", color: "var(--text-primary)" }} />
                                  <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} animationDuration={1000} />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>
                          )}
                        </div>
                        {msg.agents && (
                          <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "5px", paddingLeft: "2px", fontFamily: "var(--mono)" }}>
                            via {msg.agents.join(" → ")}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {msg.from === "user" && (
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <div style={{ background: "var(--user-bubble)", borderRadius: "16px 16px 4px 16px", padding: "11px 16px", fontSize: "14px", lineHeight: "1.6", color: "#fff", maxWidth: "80%", boxShadow: "0 2px 12px rgba(99,102,241,0.25)" }}>
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="message" style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <div style={{ width: "30px", height: "30px", borderRadius: "9px", flexShrink: 0, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px var(--accent-glow)" }}>
                    <Zap size={13} color="#fff" />
                  </div>
                  <div style={{ background: "var(--ai-bubble)", border: "1px solid var(--border)", borderRadius: "4px 16px 16px 16px", padding: "18px", display: "flex", gap: "5px", alignItems: "center" }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent)", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>

          <div style={{ padding: "16px 24px 20px", background: "var(--bg)" }}>
            <div style={{ maxWidth: "720px", margin: "0 auto" }}>
              <div className="input-area" style={{ padding: "12px 14px", display: "flex", gap: "10px", alignItems: "flex-end" }}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleTextareaInput}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                  placeholder="Message ARIA..."
                  rows={1}
                  style={{ flex: 1, background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "14px", outline: "none", resize: "none", lineHeight: "1.6", height: "24px", maxHeight: "160px", overflowY: "auto" }}
                />
                <div style={{ display: "flex", gap: "6px", alignItems: "center", paddingBottom: "2px" }}>
                  <button className={`mic-btn ${isListening ? "listening" : "idle"}`} onClick={isListening ? stopListening : startListening}>
                    {isListening ? <MicOff size={14} color="#fff" /> : <Mic size={14} color="var(--text-secondary)" />}
                  </button>
                  <button className={`send-btn ${!isLoading && input.trim() ? "active" : "inactive"}`} onClick={() => sendMessage()} disabled={isLoading || !input.trim()}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: "8px", fontSize: "11px", color: "var(--text-muted)", fontFamily: "var(--mono)" }}>
                ↵ send · ⇧↵ newline · mic for voice
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}