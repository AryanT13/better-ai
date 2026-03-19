"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { X, Home, Zap, Sun, Moon, Mic, MicOff, Radio } from "lucide-react";
import Link from "next/link";

interface Message {
  from: "user" | "ai";
  text: string;
  data?: { name: string; value: number }[];
  ts: number;
  panelId?: string;
}

interface GraphPanel {
  id: string;
  title: string;
  data: { name: string; value: number }[];
  summary: string;
  side: "right" | "left";
  collapsed: boolean;
  messageTs: number;
}

type OrbState = "idle" | "listening" | "thinking" | "speaking" | "passive";
type Mode = "conversational" | "concrete";
type InputMode = "push" | "always";

const SESSION_ID = "aria-voice-" + Math.random().toString(36).slice(2, 8);
const MAX_PANELS_PER_SIDE = 3;

export default function VoicePage() {
  const [orbState, setOrbState] = useState<OrbState>("idle");
  const [transcript, setTranscript] = useState<Message[]>([]);
  const [panels, setPanels] = useState<GraphPanel[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState("Tap to speak");
  const [lastAriaSentence, setLastAriaSentence] = useState("");
  const [mode, setMode] = useState<Mode>("conversational");
  const [inputMode, setInputMode] = useState<InputMode>("push");
  const [isDark, setIsDark] = useState(true);
  const [showCloseDialog, setShowCloseDialog] = useState(false);
  const [pendingPanelData, setPendingPanelData] = useState<Omit<GraphPanel, "id" | "side" | "collapsed"> | null>(null);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isSpeakingRef = useRef(false);
  const isListeningRef = useRef(false);
  const lastAriaSentenceRef = useRef("");

  useEffect(() => { lastAriaSentenceRef.current = lastAriaSentence; }, [lastAriaSentence]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [transcript, isLoading]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      recognitionRef.current?.stop();
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel();
    isSpeakingRef.current = false;
    setOrbState("idle");
    setStatusText(inputMode === "always" ? "Listening continuously..." : "Tap to speak");
  }, [inputMode]);

  const speak = useCallback((text: string) => {
    window.speechSynthesis.cancel();
    const modePrefix = mode === "concrete" ? "" : "";
    const clean = (modePrefix + text).replace(/[#*`]/g, "").replace(/\[.*?\]/g, "").slice(0, 1000);
    const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
    let index = 0;

    const speakNext = () => {
      if (index >= sentences.length || !isSpeakingRef.current) {
        isSpeakingRef.current = false;
        setOrbState(inputMode === "always" ? "passive" : "idle");
        setStatusText(inputMode === "always" ? "Listening continuously..." : "Tap to speak");
        // Resume always-on listening after speaking
        if (inputMode === "always") startContinuousListening();
        return;
      }
      const sentence = sentences[index].trim();
      if (sentence) setLastAriaSentence(sentence);
      const utt = new SpeechSynthesisUtterance(sentence);
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) => v.name.includes("Google US English") || v.name.includes("Daniel"));
      if (preferred) utt.voice = preferred;
      utt.pitch = mode === "concrete" ? 1.0 : 0.92;
      utt.rate = mode === "concrete" ? 1.1 : 1.0;
      utt.onend = () => { index++; speakNext(); };
      utt.onerror = () => { isSpeakingRef.current = false; setOrbState("idle"); setStatusText("Tap to speak"); };
      window.speechSynthesis.speak(utt);
    };

    isSpeakingRef.current = true;
    setOrbState("speaking");
    setStatusText("ARIA is speaking — tap to interrupt");
    speakNext();
  }, [mode, inputMode]); // eslint-disable-line

  const addPanel = useCallback((panelData: Omit<GraphPanel, "id" | "side" | "collapsed">) => {
    setPanels((prev) => {
      const rightCount = prev.filter((p) => p.side === "right").length;
      const leftCount = prev.filter((p) => p.side === "left").length;

      if (rightCount < MAX_PANELS_PER_SIDE) {
        return [...prev, { ...panelData, id: Date.now().toString(), side: "right", collapsed: false }];
      } else if (leftCount < MAX_PANELS_PER_SIDE) {
        return [...prev, { ...panelData, id: Date.now().toString(), side: "left", collapsed: false }];
      }
      // All slots full — trigger dialog
      setPendingPanelData(panelData);
      setShowCloseDialog(true);
      return prev;
    });
  }, []);

  const sendMessage = useCallback(async (text: string, interruptContext?: string) => {
    if (!text.trim() || isLoading) return;
    setIsLoading(true);
    setOrbState("thinking");
    setStatusText("Thinking...");

    const modeInstruction = mode === "concrete"
      ? "[CONCRETE MODE: Be direct and factual. No small talk. Bullet points where appropriate.]"
      : "[CONVERSATIONAL MODE: Be warm, natural, and human-like. Flow like a real conversation.]";

    const fullText = interruptContext
      ? `${modeInstruction} [Context: You were just saying "${interruptContext}". User interrupted with:] ${text}`
      : `${modeInstruction} ${text}`;

    const userMsg: Message = { from: "user", text, ts: Date.now() };
    setTranscript((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/orchestrator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          device: "voice",
          sessionId: SESSION_ID,
          memoryMode: "short",
          payload: { text: fullText },
        }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed");

      const aiText = json.response?.text ?? "No response";
      const aiData = json.response?.data;
      const panelId = aiData?.length > 0 ? Date.now().toString() : undefined;

      const aiMsg: Message = { from: "ai", text: aiText, data: aiData, ts: Date.now(), panelId };
      setTranscript((prev) => [...prev, aiMsg]);

      if (aiData && aiData.length > 0) {
        addPanel({
          title: text.slice(0, 40),
          data: aiData,
          summary: aiText.slice(0, 150),
          messageTs: aiMsg.ts,
        });
      }

      speak(aiText);
    } catch (err: unknown) {
      const errText = `Sorry sir, I encountered an error: ${err instanceof Error ? err.message : "Unknown error"}`;
      setTranscript((prev) => [...prev, { from: "ai", text: errText, ts: Date.now() }]);
      speak(errText);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, mode, speak, addPanel]);

  const getSR = () => {
    const SR = (window as unknown as {
      SpeechRecognition?: new () => SpeechRecognition;
      webkitSpeechRecognition?: new () => SpeechRecognition;
    }).SpeechRecognition || (window as unknown as {
      webkitSpeechRecognition?: new () => SpeechRecognition;
    }).webkitSpeechRecognition;
    return SR ?? null;
  };

  const startContinuousListening = useCallback(() => {
    if (isListeningRef.current) return;
    const SR = getSR();
    if (!SR) return;
    const recognition = new SR();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onstart = () => {
      isListeningRef.current = true;
      setOrbState("passive");
      setStatusText("Listening continuously — speak anytime");
    };
    recognition.onend = () => {
      isListeningRef.current = false;
      if (inputMode === "always" && !isSpeakingRef.current) {
        // Restart automatically
        setTimeout(() => startContinuousListening(), 300);
      }
    };
    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const text = e.results[e.results.length - 1][0].transcript;
      if (text.trim()) {
        if (isSpeakingRef.current) {
          stopSpeaking();
          sendMessage(text, lastAriaSentenceRef.current);
        } else {
          sendMessage(text);
        }
      }
    };
    recognition.onerror = () => { isListeningRef.current = false; };
    recognition.start();
  }, [inputMode, sendMessage, stopSpeaking]);

  const startPushToTalk = useCallback(() => {
    const isInterrupting = isSpeakingRef.current;
    const context = isInterrupting ? lastAriaSentenceRef.current : undefined;
    stopSpeaking();
    const SR = getSR();
    if (!SR) return alert("Voice input not supported in this browser.");
    const recognition = new SR();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => {
      isListeningRef.current = true;
      setOrbState("listening");
      setStatusText(isInterrupting ? "Interrupting — go ahead, sir" : "Listening...");
    };
    recognition.onend = () => {
      isListeningRef.current = false;
      if (orbState !== "thinking" && orbState !== "speaking") {
        setOrbState("idle");
        setStatusText("Tap to speak");
      }
    };
    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const text = e.results[0][0].transcript;
      if (text.trim()) sendMessage(text, context);
    };
    recognition.onerror = () => { isListeningRef.current = false; setOrbState("idle"); setStatusText("Tap to speak"); };
    recognition.start();
  }, [orbState, sendMessage, stopSpeaking]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    isListeningRef.current = false;
    setOrbState("idle");
    setStatusText("Tap to speak");
  }, []);

  const toggleInputMode = () => {
    if (inputMode === "push") {
      setInputMode("always");
      stopSpeaking();
      startContinuousListening();
    } else {
      setInputMode("push");
      recognitionRef.current?.stop();
      isListeningRef.current = false;
      setOrbState("idle");
      setStatusText("Tap to speak");
    }
  };

  const handleOrbClick = () => {
    if (inputMode === "always") return;
    if (orbState === "listening") { stopListening(); return; }
    if (orbState === "speaking") { startPushToTalk(); return; }
    if (orbState === "idle") { startPushToTalk(); return; }
  };

  const removePanel = (id: string) => setPanels((prev) => prev.filter((p) => p.id !== id));
  const togglePanel = (id: string) => setPanels((prev) => prev.map((p) => p.id === id ? { ...p, collapsed: !p.collapsed } : p));

  const handleAICloseChoice = () => {
    if (!pendingPanelData) return;
    setPanels((prev) => {
      const rightPanels = prev.filter((p) => p.side === "right");
      const oldest = rightPanels[0];
      const updated = prev.filter((p) => p.id !== oldest?.id);
      return [...updated, { ...pendingPanelData, id: Date.now().toString(), side: "right", collapsed: false, messageTs: Date.now() }];
    });
    setPendingPanelData(null);
    setShowCloseDialog(false);
  };

  const orbColors: Record<OrbState, string> = {
    idle: "#6366f1",
    listening: "#22c55e",
    thinking: "#f59e0b",
    speaking: "#8b5cf6",
    passive: "#06b6d4",
  };

  const orbColor = orbColors[orbState];

  const rightPanels = panels.filter((p) => p.side === "right");
  const leftPanels = panels.filter((p) => p.side === "left");
  const hasPanels = panels.length > 0;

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
        @keyframes orbRing { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes orbRing2 { 0% { transform: scale(1); opacity: 0.2; } 100% { transform: scale(2); opacity: 0; } }
        @keyframes thinkPulse { 0%, 100% { transform: scale(1); opacity: 0.2; } 50% { transform: scale(1.15); opacity: 0.4; } }
        @keyframes passivePulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }

        .message { animation: fadeUp 0.2s ease; }
        .panel-right { animation: slideInRight 0.25s ease; }
        .panel-left { animation: slideInLeft 0.25s ease; }

        .markdown-body { font-size: 13px; line-height: 1.7; color: var(--text-primary); }
        .markdown-body p { margin: 0 0 8px 0; }
        .markdown-body p:last-child { margin: 0; }
        .markdown-body ul, .markdown-body ol { margin: 4px 0 8px 16px; }
        .markdown-body code { background: var(--surface2); padding: 2px 5px; border-radius: 4px; font-size: 11px; font-family: var(--mono); }

        .mode-btn {
          padding: 6px 14px; border-radius: 20px; border: 1px solid var(--border);
          background: transparent; color: var(--text-secondary);
          cursor: pointer; font-size: 11px; font-family: var(--font); font-weight: 500;
          transition: all 0.15s ease;
        }
        .mode-btn.active { border-color: var(--accent); background: var(--accent-dim); color: var(--text-primary); }
        .mode-btn:hover { border-color: var(--border-hover); }

        .nav-btn {
          display: flex; align-items: center; justify-content: center;
          padding: 7px; border: 1px solid var(--border); border-radius: 8px;
          background: transparent; color: var(--text-secondary);
          cursor: pointer; transition: all 0.15s ease;
        }
        .nav-btn:hover { border-color: var(--border-hover); color: var(--text-primary); background: var(--surface2); }

        .always-btn {
          display: flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 20px; border: 1px solid var(--border);
          background: transparent; color: var(--text-secondary);
          cursor: pointer; font-size: 11px; font-family: var(--font); font-weight: 500;
          transition: all 0.15s ease;
        }
        .always-btn.active { border-color: #06b6d4; background: rgba(6,182,212,0.1); color: #06b6d4; }

        .panel-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 10px;
        }
        .panel-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 14px; cursor: pointer;
          transition: background 0.15s ease;
        }
        .panel-header:hover { background: var(--surface2); }

        .icon-btn {
          display: flex; align-items: center; justify-content: center;
          border: none; background: transparent; cursor: pointer;
          border-radius: 6px; padding: 4px;
          transition: background 0.15s ease, color 0.15s ease;
          color: var(--text-muted);
        }
        .icon-btn:hover { background: var(--surface2); color: var(--text-secondary); }

        .dialog-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.6);
          display: flex; align-items: center; justify-content: center;
          z-index: 100; backdrop-filter: blur(4px);
        }
        .dialog {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 16px; padding: 24px; max-width: 360px; width: 90%;
        }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 4px; }
      `}</style>

      <div className={isDark ? "" : "light"} style={{ display: "flex", height: "100vh", background: "var(--bg)", overflow: "hidden", position: "relative" }}>

        {/* Left panels */}
        {leftPanels.length > 0 && (
          <div style={{ width: "300px", flexShrink: 0, padding: "16px 12px", overflowY: "auto", borderRight: "1px solid var(--border)" }}>
            <div style={{ fontSize: "10px", fontFamily: "var(--mono)", color: "var(--text-muted)", letterSpacing: "1.5px", marginBottom: "12px", paddingLeft: "4px" }}>
              VISUALS — LEFT
            </div>
            {leftPanels.map((panel) => (
              <div key={panel.id} className="panel-card panel-left">
                <div className="panel-header" onClick={() => togglePanel(panel.id)}>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "200px" }}>
                    {panel.title}
                  </span>
                  <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                    <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "var(--mono)" }}>{panel.collapsed ? "▸" : "▾"}</span>
                    <button className="icon-btn" onClick={(e) => { e.stopPropagation(); removePanel(panel.id); }}>
                      <X size={11} />
                    </button>
                  </div>
                </div>
                {!panel.collapsed && (
                  <div style={{ padding: "0 14px 14px" }}>
                    <div style={{ height: "160px", background: "var(--bg)", borderRadius: "8px", padding: "10px", border: "1px solid var(--border)" }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={panel.data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={9} fontFamily="var(--mono)" />
                          <YAxis stroke="var(--text-muted)" fontSize={9} fontFamily="var(--mono)" />
                          <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "10px", fontFamily: "var(--mono)", color: "var(--text-primary)" }} />
                          <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} animationDuration={800} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "11px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                      {panel.summary}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

          {/* Header */}
          <header style={{
            padding: "14px 20px", borderBottom: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            background: "var(--bg)", flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "26px", height: "26px", borderRadius: "8px", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 10px var(--accent-glow)" }}>
                <Zap size={12} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1px", color: "var(--text-primary)" }}>ARIA</div>
                <div style={{ fontSize: "9px", color: "var(--text-muted)", letterSpacing: "1.5px", fontFamily: "var(--mono)" }}>VOICE</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {/* Mode toggles */}
              <button className={`mode-btn ${mode === "conversational" ? "active" : ""}`} onClick={() => setMode("conversational")}>
                Conversational
              </button>
              <button className={`mode-btn ${mode === "concrete" ? "active" : ""}`} onClick={() => setMode("concrete")}>
                Concrete
              </button>

              <div style={{ width: "1px", height: "20px", background: "var(--border)", margin: "0 4px" }} />

              {/* Always listening toggle */}
              <button className={`always-btn ${inputMode === "always" ? "active" : ""}`} onClick={toggleInputMode}>
                <Radio size={11} />
                {inputMode === "always" ? "Always on" : "Push to talk"}
              </button>

              <div style={{ width: "1px", height: "20px", background: "var(--border)", margin: "0 4px" }} />

              <button className="nav-btn" onClick={() => setIsDark((d) => !d)}>
                {isDark ? <Sun size={13} /> : <Moon size={13} />}
              </button>
              <Link href="/" style={{ textDecoration: "none" }}>
                <button className="nav-btn">
                  <Home size={13} />
                </button>
              </Link>
            </div>
          </header>

          {/* Orb area */}
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "36px", paddingBottom: "20px" }}>
            <div onClick={handleOrbClick} style={{ cursor: inputMode === "always" ? "default" : "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: "160px", height: "160px" }}>
              {/* Rings */}
              {(orbState === "speaking" || orbState === "listening") && (
                <>
                  <div style={{ position: "absolute", width: "130px", height: "130px", borderRadius: "50%", border: `1px solid ${orbColor}`, animation: "orbRing 2s ease-out infinite" }} />
                  <div style={{ position: "absolute", width: "130px", height: "130px", borderRadius: "50%", border: `1px solid ${orbColor}`, animation: "orbRing2 2s ease-out infinite 0.7s" }} />
                </>
              )}
              {orbState === "thinking" && (
                <div style={{ position: "absolute", width: "120px", height: "120px", borderRadius: "50%", background: orbColor, opacity: 0.15, animation: "thinkPulse 1s ease-in-out infinite" }} />
              )}
              {orbState === "passive" && (
                <div style={{ position: "absolute", width: "120px", height: "120px", borderRadius: "50%", border: `1px solid ${orbColor}`, opacity: 0.4, animation: "passivePulse 2s ease-in-out infinite" }} />
              )}
              {/* Core */}
              <div style={{
                width: "100px", height: "100px", borderRadius: "50%",
                background: orbColor,
                boxShadow: `0 0 30px ${orbColor}55, 0 0 60px ${orbColor}22`,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.4s ease, box-shadow 0.4s ease",
              }}>
                {orbState === "listening"
                  ? <Mic size={20} color="#fff" />
                  : orbState === "passive"
                    ? <Radio size={18} color="#fff" />
                    : <Zap size={20} color="#fff" />}
              </div>
            </div>

            <div style={{ marginTop: "16px", fontSize: "12px", color: "var(--text-secondary)", textAlign: "center", fontFamily: "var(--mono)", letterSpacing: "0.5px" }}>
              {statusText}
            </div>
            <div style={{ marginTop: "6px", fontSize: "10px", color: "var(--text-muted)", fontFamily: "var(--mono)" }}>
              {mode === "conversational" ? "Conversational mode" : "Concrete mode"} · {inputMode === "always" ? "Always listening" : "Push to talk"}
            </div>
          </div>

          {/* Transcript */}
          <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 20px" }}>
            <div style={{ maxWidth: "640px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" }}>

              {transcript.length === 0 && (
                <div style={{ textAlign: "center", color: "var(--text-muted)", marginTop: "20px", fontSize: "13px" }}>
                  {inputMode === "always" ? "ARIA is listening — speak anytime" : "Tap the orb to speak"}
                </div>
              )}

              {transcript.map((msg, i) => (
                <div key={i} className="message">
                  {msg.from === "user" && (
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <div style={{ background: "var(--user-bubble)", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", fontSize: "13px", lineHeight: "1.6", color: "#fff", maxWidth: "80%", boxShadow: "0 2px 10px rgba(99,102,241,0.25)" }}>
                        {msg.text}
                      </div>
                    </div>
                  )}
                  {msg.from === "ai" && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <div style={{ width: "26px", height: "26px", borderRadius: "8px", flexShrink: 0, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px", boxShadow: "0 0 10px var(--accent-glow)" }}>
                        <Zap size={11} color="#fff" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ background: "var(--ai-bubble)", border: "1px solid var(--border)", borderRadius: "4px 14px 14px 14px", padding: "12px 16px" }}>
                          <div className="markdown-body"><ReactMarkdown>{msg.text}</ReactMarkdown></div>
                        </div>
                        {/* Graph link if this message has a panel */}
                        {msg.panelId && (
                          <button
                            onClick={() => {
                              const panel = panels.find((p) => p.id === msg.panelId);
                              if (panel) togglePanel(panel.id);
                            }}
                            style={{ marginTop: "5px", fontSize: "10px", color: "var(--accent)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--mono)", display: "flex", alignItems: "center", gap: "4px", paddingLeft: "2px" }}
                          >
                            <Zap size={9} /> view graph
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="message" style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "8px", flexShrink: 0, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 10px var(--accent-glow)" }}>
                    <Zap size={11} color="#fff" />
                  </div>
                  <div style={{ background: "var(--ai-bubble)", border: "1px solid var(--border)", borderRadius: "4px 14px 14px 14px", padding: "16px", display: "flex", gap: "4px", alignItems: "center" }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent)", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>

          {/* Push to talk hint */}
          {inputMode === "push" && (
            <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "center", gap: "16px", background: "var(--bg)", flexShrink: 0 }}>
              <button
                onMouseDown={startPushToTalk}
                onMouseUp={stopListening}
                onTouchStart={startPushToTalk}
                onTouchEnd={stopListening}
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  padding: "10px 24px", borderRadius: "24px",
                  border: `1px solid ${orbState === "listening" ? "#22c55e" : "var(--border)"}`,
                  background: orbState === "listening" ? "rgba(34,197,94,0.1)" : "var(--surface)",
                  color: orbState === "listening" ? "#22c55e" : "var(--text-secondary)",
                  cursor: "pointer", fontSize: "13px", fontFamily: "var(--font)",
                  transition: "all 0.15s ease",
                  boxShadow: orbState === "listening" ? "0 0 16px rgba(34,197,94,0.2)" : "none",
                }}
              >
                {orbState === "listening" ? <MicOff size={14} /> : <Mic size={14} />}
                {orbState === "listening" ? "Release to send" : "Hold to speak"}
              </button>
            </div>
          )}
        </div>

        {/* Right panels */}
        {rightPanels.length > 0 && (
          <div style={{ width: "300px", flexShrink: 0, padding: "16px 12px", overflowY: "auto", borderLeft: "1px solid var(--border)" }}>
            <div style={{ fontSize: "10px", fontFamily: "var(--mono)", color: "var(--text-muted)", letterSpacing: "1.5px", marginBottom: "12px", paddingLeft: "4px" }}>
              VISUALS — RIGHT
            </div>
            {rightPanels.map((panel) => (
              <div key={panel.id} className="panel-card panel-right">
                <div className="panel-header" onClick={() => togglePanel(panel.id)}>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "200px" }}>
                    {panel.title}
                  </span>
                  <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                    <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "var(--mono)" }}>{panel.collapsed ? "▸" : "▾"}</span>
                    <button className="icon-btn" onClick={(e) => { e.stopPropagation(); removePanel(panel.id); }}>
                      <X size={11} />
                    </button>
                  </div>
                </div>
                {!panel.collapsed && (
                  <div style={{ padding: "0 14px 14px" }}>
                    <div style={{ height: "160px", background: "var(--bg)", borderRadius: "8px", padding: "10px", border: "1px solid var(--border)" }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={panel.data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={9} fontFamily="var(--mono)" />
                          <YAxis stroke="var(--text-muted)" fontSize={9} fontFamily="var(--mono)" />
                          <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "10px", fontFamily: "var(--mono)", color: "var(--text-primary)" }} />
                          <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} animationDuration={800} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "11px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                      {panel.summary}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Panel overflow dialog */}
        {showCloseDialog && (
          <div className="dialog-overlay">
            <div className="dialog">
              <div style={{ fontSize: "15px", fontWeight: "600", color: "var(--text-primary)", marginBottom: "8px" }}>All visual slots are full</div>
              <div style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "20px", lineHeight: "1.6" }}>
                All 6 graph slots are occupied. Should ARIA automatically close the oldest one to make room, or would you like to choose?
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={handleAICloseChoice}
                  style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", background: "var(--accent)", color: "#fff", cursor: "pointer", fontSize: "13px", fontFamily: "var(--font)", fontWeight: "500" }}
                >
                  ARIA decides
                </button>
                <button
                  onClick={() => setShowCloseDialog(false)}
                  style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-secondary)", cursor: "pointer", fontSize: "13px", fontFamily: "var(--font)" }}
                >
                  I'll choose
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}