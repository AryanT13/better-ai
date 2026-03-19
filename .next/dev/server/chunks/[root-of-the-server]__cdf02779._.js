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
    ()=>getAgentById
]);
const AGENT_REGISTRY = [
    {
        id: "logic-brain",
        name: "Llama 3.3 Research",
        model: "meta-llama/llama-3.3-70b-instruct:free",
        tasks: [
            "chat",
            "research"
        ],
        strengths: "Real-time reasoning, 2026 context, and human-like synthesis.",
        enabled: true
    },
    {
        id: "sim-agent",
        name: "Mistral Analytics",
        model: "mistralai/mistral-small-24b-instruct-2501:free",
        tasks: [
            "simulation"
        ],
        strengths: "High-precision math and structured data output.",
        enabled: true
    }
];
function getAgentById(id) {
    return AGENT_REGISTRY.find((a)=>a.id === id) || null;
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
const SYSTEM_PROMPT = `You are ARIA. You have access to real-time 2026 market data.
- If the user asks for a simulation, explain the current 2026 market context first.
- ALWAYS end with a JSON block for the UI: [DATA_START] [{"name": "Day 1", "value": 150}] [DATA_END]
- Your tone is proactive, peer-like, and human.`;
async function runEnsemble(decision, message, memory, apiKey) {
    const agentId = decision.agents[0].id;
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentById"])(agentId);
    const res = await client(apiKey).chat.completions.create({
        model: config?.model || "openrouter/free",
        messages: [
            {
                role: "system",
                content: SYSTEM_PROMPT
            },
            {
                role: "system",
                content: `Memory Context: ${memory}`
            },
            {
                role: "user",
                content: `Current Date: March 18, 2026. Task: ${message}`
            }
        ]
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
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/orchestrator/agents/memory.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "readMemory",
    ()=>readMemory,
    "updateMemory",
    ()=>updateMemory
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
const MEMORY_PATH = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'app/agents/memory.json');
async function readMemory(sessionId) {
    try {
        const data = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MEMORY_PATH, 'utf-8');
        const memory = JSON.parse(data);
        return memory[sessionId] || "";
    } catch (e) {
        return "";
    }
}
async function updateMemory(sessionId, userText, aiResponse) {
    try {
        let memory = {};
        try {
            const data = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MEMORY_PATH, 'utf-8');
            memory = JSON.parse(data);
        } catch (e) {}
        const newEntry = `User: ${userText}\nARIA: ${aiResponse}\n---\n`;
        const currentMemory = memory[sessionId] || "";
        // Keep only the last 5 interactions to stay fast
        const memoryLines = (currentMemory + newEntry).split('---\n').slice(-6).join('---\n');
        memory[sessionId] = memoryLines;
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(MEMORY_PATH, JSON.stringify(memory, null, 2));
    } catch (e) {
        console.error("Memory Update Error", e);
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
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$orchestrator$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/orchestrator/agents/memory.ts [app-route] (ecmascript)");
;
;
;
;
const API_KEY = process.env.OPENROUTER_API_KEY || "";
async function POST(req) {
    if (!API_KEY) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        response: {
            text: "Error: No API Key."
        }
    }, {
        status: 401
    });
    try {
        const { sessionId, payload } = await req.json();
        const memory = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$orchestrator$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readMemory"])(sessionId);
        // 1. Contextual Routing
        const decision = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runMetaRouter"])(payload.text, memory, API_KEY);
        // 2. Specialized Voice & Simulation Ensemble
        const { text, data, agentsUsed } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runEnsemble"])(decision, payload.text, memory, API_KEY);
        // 3. Update Memory
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$orchestrator$2f$agents$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateMemory"])(sessionId, payload.text, text);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            response: {
                text,
                data
            },
            agentsUsed
        });
    } catch (error) {
        console.error("Orchestrator Error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            response: {
                text: "Neural Link Interrupted. Check terminal."
            }
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cdf02779._.js.map