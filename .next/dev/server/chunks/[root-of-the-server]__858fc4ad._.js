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
"[project]/app/api/agents/classifier.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "classifyTask",
    ()=>classifyTask
]);
const TASK_KEYWORDS = {
    simulation: [
        "simulate",
        "simulation",
        "predict",
        "forecast",
        "model",
        "stock",
        "scenario"
    ],
    vision: [
        "look at",
        "see",
        "image",
        "photo",
        "camera",
        "what is this",
        "describe"
    ],
    eeg: [
        "eeg",
        "brainwave",
        "focus",
        "mental state",
        "muse",
        "stress level"
    ],
    voice: [
        "say",
        "speak",
        "read aloud",
        "voice"
    ],
    research: [
        "research",
        "find",
        "search",
        "news",
        "latest",
        "what happened"
    ],
    code: [
        "code",
        "write a function",
        "debug",
        "script",
        "program"
    ],
    image: [
        "generate image",
        "draw",
        "create image",
        "picture of"
    ],
    chat: []
};
function classifyTask(input) {
    const lower = input.toLowerCase();
    for (const [task, keywords] of Object.entries(TASK_KEYWORDS)){
        if (keywords.some((kw)=>lower.includes(kw))) {
            return task;
        }
    }
    return "chat";
}
}),
"[project]/app/api/agents/registry.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AGENT_REGISTRY",
    ()=>AGENT_REGISTRY,
    "getAgentForTask",
    ()=>getAgentForTask,
    "getAllEnabledAgents",
    ()=>getAllEnabledAgents
]);
const AGENT_REGISTRY = [
    {
        id: "openrouter-chat",
        name: "OpenRouter Chat",
        provider: "openrouter",
        model: "openrouter/free",
        tasks: [
            "chat",
            "research"
        ],
        apiKeyEnv: "OPENROUTER_API_KEY",
        enabled: true,
        local: false
    },
    {
        id: "openrouter-code",
        name: "OpenRouter Code",
        provider: "openrouter",
        model: "openrouter/free",
        tasks: [
            "code"
        ],
        apiKeyEnv: "OPENROUTER_API_KEY",
        enabled: true,
        local: false
    },
    {
        id: "openrouter-simulation",
        name: "OpenRouter Simulation",
        provider: "openrouter",
        model: "openrouter/free",
        tasks: [
            "simulation",
            "research"
        ],
        apiKeyEnv: "OPENROUTER_API_KEY",
        enabled: true,
        local: false
    },
    {
        id: "gemini-chat",
        name: "Gemini Chat",
        provider: "google",
        model: "gemini-2.0-flash-lite",
        tasks: [
            "chat"
        ],
        apiKeyEnv: "GEMINI_API_KEY",
        enabled: false,
        local: false
    },
    {
        id: "ollama-local",
        name: "Ollama Local",
        provider: "ollama",
        model: "llama3",
        tasks: [
            "chat",
            "code"
        ],
        apiKeyEnv: "",
        enabled: false,
        local: true
    }
];
function getAgentForTask(task) {
    return AGENT_REGISTRY.find((a)=>a.enabled && a.tasks.includes(task)) ?? null;
}
function getAllEnabledAgents() {
    return AGENT_REGISTRY.filter((a)=>a.enabled);
}
}),
"[project]/app/api/devices/adapter.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "normalizeInput",
    ()=>normalizeInput
]);
function normalizeInput(raw) {
    const r = raw;
    return {
        device: r.device ?? "web",
        sessionId: r.sessionId ?? crypto.randomUUID(),
        userId: r.userId,
        payload: r.payload ?? {
            text: r.message
        },
        metadata: r.metadata
    };
}
}),
"[project]/app/api/orchestrator/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$classifier$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/classifier.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/registry.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$devices$2f$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/devices/adapter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/openai/client.mjs [app-route] (ecmascript) <export OpenAI as default>");
;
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
async function callOpenRouter(model, apiKey, message) {
    const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$openai$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__OpenAI__as__default$3e$__["default"]({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey
    });
    const response = await client.chat.completions.create({
        model,
        messages: [
            {
                role: "user",
                content: message
            }
        ]
    });
    return response.choices[0]?.message?.content ?? "No response";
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
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$devices$2f$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeInput"])(body);
    const message = input.payload.text;
    if (!message || message.trim().length === 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "No text input provided"
        }, {
            status: 400
        });
    }
    const taskType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$classifier$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyTask"])(message);
    const agent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentForTask"])(taskType) ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentForTask"])("chat");
    if (!agent) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "No agent available for this task"
        }, {
            status: 503
        });
    }
    const apiKey = process.env[agent.apiKeyEnv] ?? "";
    if (!agent.local && !apiKey) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: `API key not configured for ${agent.name}`
        }, {
            status: 503
        });
    }
    try {
        let responseText = "";
        if (agent.provider === "openrouter") {
            responseText = await callOpenRouter(agent.model, apiKey, message);
        } else {
            responseText = `[${agent.name} is configured but not yet active]`;
        }
        const output = {
            device: input.device,
            sessionId: input.sessionId,
            taskType,
            agentUsed: agent.id,
            response: {
                text: responseText
            },
            latencyMs: Date.now() - start
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(output);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__858fc4ad._.js.map