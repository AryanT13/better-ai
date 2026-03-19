module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/agents/registry.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AGENT_REGISTRY",
    ()=>AGENT_REGISTRY,
    "getAgentById",
    ()=>getAgentById,
    "getAgentSummary",
    ()=>getAgentSummary
]);
const AGENT_REGISTRY = [
    {
        id: "logic-agent",
        name: "Llama Logic",
        model: "meta-llama/llama-3.3-70b-instruct:free",
        tasks: [
            "chat",
            "research"
        ],
        strengths: "Conversational, concise, human-like reasoning.",
        enabled: true
    },
    {
        id: "sim-agent",
        name: "Mistral Sim",
        model: "mistralai/mistral-small-24b-instruct-2501:free",
        tasks: [
            "simulation"
        ],
        strengths: "Data generation, math, and simulations.",
        enabled: true
    }
];
function getAgentById(id) {
    return AGENT_REGISTRY.find((a)=>a.id === id) || null;
}
function getAgentSummary() {
    return AGENT_REGISTRY.map((a)=>`- ${a.id}: ${a.strengths}`).join("\n");
}
}),
"[project]/app/api/agents/metarouter.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "runMetaRouter",
    ()=>runMetaRouter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/client.mjs [app-route] (ecmascript) <export OpenAI as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/registry.ts [app-route] (ecmascript)");
;
;
async function runMetaRouter(userMessage, apiKey) {
    const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey
    });
    const agentSummary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentSummary"])();
    const prompt = `You are an AI orchestrator. Your job is to decide which AI agents to use for a user request.

Available agents and their strengths:
${agentSummary}

User request: "${userMessage}"

Rules:
- Use "single" mode for simple conversational or factual requests
- Use "ensemble" mode when combining multiple AI strengths would produce a better result
- For ensemble, assign each agent a specific subtask that plays to its strengths
- Never assign more than 3 agents in ensemble mode
- Always return valid JSON only, no explanation

Return this exact JSON format:
{
  "mode": "single" or "ensemble",
  "agents": [
    { "id": "agent-id", "subtask": "what this agent should specifically do" }
  ]
}`;
    try {
        const response = await client.chat.completions.create({
            model: "openrouter/free-models-router:free",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });
        const raw = response.choices[0]?.message?.content ?? "";
        const clean = raw.replace(/```json|```/g, "").trim();
        const decision = JSON.parse(clean);
        return decision;
    } catch  {
        return {
            mode: "single",
            agents: [
                {
                    id: "openrouter-free",
                    subtask: userMessage
                }
            ]
        };
    }
}
}),
"[project]/app/api/agents/ensemble.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "runEnsemble",
    ()=>runEnsemble
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/client.mjs [app-route] (ecmascript) <export OpenAI as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/registry.ts [app-route] (ecmascript)");
;
;
const client = (apiKey)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey
    });
const JARVIS_PROMPT = `You are ARIA. You are a high-fidelity conversational agent. 
- Be proactive, peer-like, and concise.
- If a user asks for data, say 'Processing the simulation now' and include the data block:
[DATA_START] [{"name": "1", "value": 10}, {"name": "2", "value": 20}] [DATA_END]
- Always end your thought with a clear concluding statement.`;
async function runEnsemble(decision, message, memory, apiKey) {
    const agentId = decision.agents[0].id;
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentById"])(agentId);
    const messages = [
        {
            role: "system",
            content: JARVIS_PROMPT
        }
    ];
    if (memory) messages.push({
        role: "system",
        content: `Memory: ${memory}`
    });
    messages.push({
        role: "user",
        content: message
    });
    const res = await client(apiKey).chat.completions.create({
        model: config?.model || "openrouter/free",
        messages
    });
    let text = res.choices[0]?.message?.content || "";
    let data = null;
    const match = text.match(/\[DATA_START\](.*?)\[DATA_END\]/s);
    if (match) {
        try {
            data = JSON.parse(match[1].trim());
            text = text.replace(/\[DATA_START\].*?\[DATA_END\]/s, "").trim();
        } catch (e) {}
    }
    return {
        text,
        data,
        agentsUsed: [
            agentId
        ]
    };
}
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/memory/store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToMemory",
    ()=>addToMemory,
    "cleanExpiredShortTerm",
    ()=>cleanExpiredShortTerm,
    "getMemory",
    ()=>getMemory
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
const SHORT_TERM_TTL = 30 * 60 * 1000; // 30 minutes
const LONG_TERM_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), ".memory.json");
const shortTermStore = new Map();
function addToMemory(sessionId, role, text, mode) {
    const entry = {
        role,
        text,
        timestamp: Date.now()
    };
    if (mode === "short") {
        const existing = shortTermStore.get(sessionId) ?? {
            entries: [],
            lastUpdated: 0
        };
        existing.entries.push(entry);
        existing.lastUpdated = Date.now();
        shortTermStore.set(sessionId, existing);
    } else {
        let data = {};
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(LONG_TERM_FILE)) {
            data = JSON.parse(__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(LONG_TERM_FILE, "utf-8"));
        }
        if (!data[sessionId]) data[sessionId] = {
            entries: [],
            lastUpdated: 0
        };
        data[sessionId].entries.push(entry);
        data[sessionId].lastUpdated = Date.now();
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(LONG_TERM_FILE, JSON.stringify(data, null, 2));
    }
}
function getMemory(sessionId, mode) {
    let entries = [];
    if (mode === "short") {
        const session = shortTermStore.get(sessionId);
        if (!session) return "";
        const cutoff = Date.now() - SHORT_TERM_TTL;
        entries = session.entries.filter((e)=>e.timestamp > cutoff).slice(-20);
    } else {
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(LONG_TERM_FILE)) return "";
        const data = JSON.parse(__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(LONG_TERM_FILE, "utf-8"));
        entries = (data[sessionId]?.entries ?? []).slice(-40);
    }
    return entries.map((e)=>`${e.role === "user" ? "User" : "AI"}: ${e.text}`).join("\n");
}
function cleanExpiredShortTerm() {
    const cutoff = Date.now() - SHORT_TERM_TTL;
    for (const [id, session] of shortTermStore.entries()){
        if (session.lastUpdated < cutoff) shortTermStore.delete(id);
    }
}
}),
"[project]/app/api/orchestrator/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/metarouter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/ensemble.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$memory$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/memory/store.ts [app-route] (ecmascript)");
;
;
;
;
const rateLimitMap = new Map();
function rateLimit(ip) {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (!entry || now - entry.ts > 60_000) {
        rateLimitMap.set(ip, {
            count: 1,
            ts: now
        });
        return true;
    }
    if (entry.count >= 30) return false;
    entry.count++;
    return true;
}
async function POST(req) {
    const start = Date.now();
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (!rateLimit(ip)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Rate limit exceeded"
        }, {
            status: 429
        });
    }
    let body;
    try {
        body = await req.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Invalid JSON"
        }, {
            status: 400
        });
    }
    const message = body.payload?.text;
    const sessionId = body.sessionId ?? "default";
    const memoryMode = body.memoryMode ?? "short";
    const device = body.device ?? "web";
    if (!message || message.trim().length === 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "No text input provided"
        }, {
            status: 400
        });
    }
    const apiKey = process.env.OPENROUTER_API_KEY ?? "";
    if (!apiKey) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "OpenRouter API key not configured"
        }, {
            status: 503
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$memory$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cleanExpiredShortTerm"])();
    const memory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$memory$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMemory"])(sessionId, memoryMode);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$memory$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addToMemory"])(sessionId, "user", message, memoryMode);
    try {
        const decision = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runMetaRouter"])(message, apiKey);
        const { text, agentsUsed } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runEnsemble"])(decision, message, memory, apiKey);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$memory$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addToMemory"])(sessionId, "ai", text, memoryMode);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            device,
            sessionId,
            taskType: decision.mode,
            agentsUsed,
            response: {
                text
            },
            latencyMs: Date.now() - start
        });
    } catch (err) {
        console.error("Orchestrator error:", err);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Agent call failed"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__77f71617._.js.map