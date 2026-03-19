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
        id: "llama",
        name: "Llama 3.3",
        model: "meta-llama/llama-3.3-70b-instruct:free",
        tasks: [
            "chat",
            "research"
        ],
        strengths: "Conversational reasoning, human-like responses, general knowledge",
        enabled: true
    },
    {
        id: "mistral",
        name: "Mistral",
        model: "mistralai/mistral-small-3.1-24b-instruct:free",
        tasks: [
            "simulation",
            "code"
        ],
        strengths: "Data analysis, simulations, structured output, math",
        enabled: true
    },
    {
        id: "fallback",
        name: "Free Router",
        model: "openrouter/free",
        tasks: [
            "chat",
            "simulation",
            "research",
            "code"
        ],
        strengths: "General fallback for any task",
        enabled: true
    }
];
function getAgentById(id) {
    return AGENT_REGISTRY.find((a)=>a.enabled && a.id === id) ?? null;
}
function getAgentSummary() {
    return AGENT_REGISTRY.filter((a)=>a.enabled).map((a)=>`- ${a.id}: ${a.strengths}`).join("\n");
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
async function runMetaRouter(message, memory, apiKey) {
    const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey
    });
    const prompt = `You are an AI orchestrator. Pick which agents to use for this request.

Available agents:
${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentSummary"])()}

User request: "${message}"

Rules:
- Use "single" mode for simple chat or factual questions
- Use "ensemble" for simulations, analysis, or complex requests needing multiple perspectives
- Max 2 agents in ensemble
- Return ONLY valid JSON, no explanation

Format:
{"mode":"single","agents":[{"id":"llama","subtask":"answer the user"}]}`;
    try {
        const res = await client.chat.completions.create({
            model: "openrouter/free",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });
        const raw = res.choices[0]?.message?.content ?? "";
        const clean = raw.replace(/```json|```/g, "").trim();
        return JSON.parse(clean);
    } catch  {
        return {
            mode: "single",
            agents: [
                {
                    id: "llama",
                    subtask: message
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
const ARIA_PROMPT = `You are ARIA, an advanced personal AI assistant. Rules:
- Be conversational, concise, and peer-like — never robotic
- For simulations or data requests, include a JSON data block at the end EXACTLY like this:
[DATA_START] [{"name":"Day 1","value":100},{"name":"Day 2","value":110}] [DATA_END]
- Do not use ASCII charts — only the JSON block above
- Always respond as if continuing a natural conversation`;
async function callAgent(model, subtask, memory, apiKey) {
    const messages = [
        {
            role: "system",
            content: ARIA_PROMPT
        }
    ];
    if (memory) {
        messages.push({
            role: "system",
            content: `Conversation history:\n${memory}`
        });
    }
    messages.push({
        role: "user",
        content: subtask
    });
    try {
        const res = await client(apiKey).chat.completions.create({
            model,
            messages
        });
        return res.choices[0]?.message?.content ?? "";
    } catch  {
        const res = await client(apiKey).chat.completions.create({
            model: "openrouter/free",
            messages
        });
        return res.choices[0]?.message?.content ?? "";
    }
}
async function mergeResponses(parts, originalMessage, apiKey) {
    const combined = parts.map((p)=>`[${p.agentId}]: ${p.result}`).join("\n\n");
    const prompt = `Merge these AI contributions into one seamless ARIA response. Sound like one intelligent assistant. Keep any [DATA_START] blocks at the very end. Do not mention multiple AIs.

Original request: "${originalMessage}"
Contributions:
${combined}`;
    try {
        const res = await client(apiKey).chat.completions.create({
            model: "openrouter/free",
            messages: [
                {
                    role: "system",
                    content: ARIA_PROMPT
                },
                {
                    role: "user",
                    content: prompt
                }
            ]
        });
        return res.choices[0]?.message?.content ?? combined;
    } catch  {
        return combined;
    }
}
async function runEnsemble(decision, originalMessage, memory, apiKey) {
    const results = await Promise.all(decision.agents.map(async (a)=>{
        const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentById"])(a.id);
        const model = config?.model ?? "openrouter/free";
        const result = await callAgent(model, a.subtask, memory, apiKey);
        return {
            agentId: a.id,
            result
        };
    }));
    const fullText = decision.mode === "single" ? results[0].result : await mergeResponses(results, originalMessage, apiKey);
    let text = fullText;
    let data = null;
    const match = fullText.match(/\[DATA_START\]([\s\S]*?)\[DATA_END\]/);
    if (match) {
        try {
            data = JSON.parse(match[1].trim());
            text = fullText.replace(/\[DATA_START\][\s\S]*?\[DATA_END\]/, "").trim();
        } catch (_e) {
        // keep original text if parse fails
        }
    }
    return {
        text,
        data,
        agentsUsed: results.map((r)=>r.agentId)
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
"[project]/app/api/agents/memory.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addMemory",
    ()=>addMemory,
    "cleanShortTerm",
    ()=>cleanShortTerm,
    "getMemory",
    ()=>getMemory
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
const LONG_TERM_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), ".aria-memory.json");
const SHORT_TERM_TTL = 30 * 60 * 1000;
const shortTerm = new Map();
function addMemory(sessionId, role, text, mode) {
    const entry = {
        role,
        text,
        ts: Date.now()
    };
    if (mode === "short") {
        const s = shortTerm.get(sessionId) ?? {
            entries: [],
            updated: 0
        };
        s.entries.push(entry);
        s.updated = Date.now();
        shortTerm.set(sessionId, s);
    } else {
        let data = {};
        try {
            if (__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(LONG_TERM_FILE)) {
                data = JSON.parse(__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(LONG_TERM_FILE, "utf-8"));
            }
        } catch  {}
        if (!data[sessionId]) data[sessionId] = {
            entries: [],
            updated: 0
        };
        data[sessionId].entries.push(entry);
        data[sessionId].updated = Date.now();
        __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].writeFileSync(LONG_TERM_FILE, JSON.stringify(data, null, 2));
    }
}
function getMemory(sessionId, mode) {
    let entries = [];
    if (mode === "short") {
        const s = shortTerm.get(sessionId);
        if (!s) return "";
        const cutoff = Date.now() - SHORT_TERM_TTL;
        entries = s.entries.filter((e)=>e.ts > cutoff).slice(-20);
    } else {
        try {
            if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(LONG_TERM_FILE)) return "";
            const data = JSON.parse(__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(LONG_TERM_FILE, "utf-8"));
            entries = (data[sessionId]?.entries ?? []).slice(-40);
        } catch  {
            return "";
        }
    }
    return entries.map((e)=>`${e.role === "user" ? "User" : "ARIA"}: ${e.text}`).join("\n");
}
function cleanShortTerm() {
    const cutoff = Date.now() - SHORT_TERM_TTL;
    for (const [id, s] of shortTerm.entries()){
        if (s.updated < cutoff) shortTerm.delete(id);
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
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/memory.ts [app-route] (ecmascript)");
;
;
;
;
const rateLimitMap = new Map();
function rateLimit(ip) {
    const now = Date.now();
    const e = rateLimitMap.get(ip);
    if (!e || now - e.ts > 60_000) {
        rateLimitMap.set(ip, {
            count: 1,
            ts: now
        });
        return true;
    }
    if (e.count >= 30) return false;
    e.count++;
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
    const payload = body.payload;
    const message = payload?.text?.trim();
    const sessionId = body.sessionId ?? "default";
    const memoryMode = body.memoryMode ?? "short";
    if (!message) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "No input"
        }, {
            status: 400
        });
    }
    const apiKey = process.env.OPENROUTER_API_KEY ?? "";
    if (!apiKey) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "API key missing"
        }, {
            status: 503
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cleanShortTerm"])();
    const memory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMemory"])(sessionId, memoryMode);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addMemory"])(sessionId, "user", message, memoryMode);
    try {
        const decision = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runMetaRouter"])(message, memory, apiKey);
        const { text, data, agentsUsed } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runEnsemble"])(decision, message, memory, apiKey);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addMemory"])(sessionId, "ai", text, memoryMode);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            response: {
                text,
                data
            },
            agentsUsed,
            taskType: decision.mode,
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1afa597c._.js.map