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
    "callAgent",
    ()=>callAgent,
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
// Critical prompt for ARIA: Structured Data generation
const ENSEMBLE_SYSTEM_PROMPT = `You are ARIA. You provide conversational intelligence and structured simulation data. 
Tone: Conversational, proactive, peer-like, concise. 
Identities: If asked for a simulation, graph, chart, or trend, YOU MUST INCLUDE a structured JSON data block at the end of your response exactly like this:
[DATA_START] [{"day": "D1", "value": 150}, {"day": "D2", "value": 155}, ...] [DATA_END]
Do NOT use ASCII charts or primitive tables. Only high-fidelity JSON blocks.`;
async function callAgent(model, subtask, memory, apiKey) {
    const messages = [
        {
            role: "system",
            content: ENSEMBLE_SYSTEM_PROMPT
        }
    ];
    if (memory) messages.push({
        role: "system",
        content: `Context Memory: ${memory}`
    });
    messages.push({
        role: "user",
        content: subtask
    });
    const response = await client(apiKey).chat.completions.create({
        model,
        messages
    });
    return response.choices[0]?.message?.content ?? "";
}
async function runEnsemble(decision, message, memory, apiKey) {
    const results = await Promise.all(decision.agents.map(async (a)=>{
        const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAgentById"])(a.id);
        return {
            id: a.id,
            result: await callAgent(config?.model || "openrouter/free", a.subtask, memory, apiKey)
        };
    }));
    const fullText = decision.mode === "single" ? results[0].result : results.map((r)=>`[${r.id}]: ${r.result}`).join("\n\n");
    // Data extraction logic
    let text = fullText;
    let data = null;
    const match = fullText.match(/\[DATA_START\](.*?)\[DATA_END\]/s);
    if (match) {
        try {
            data = JSON.parse(match[1].trim());
            text = fullText.replace(/\[DATA_START\].*?\[DATA_END\]/s, "").trim();
        } catch (e) {
            console.error("Structured Data Parse Error");
        }
    }
    return {
        text,
        data,
        agentsUsed: results.map((r)=>r.id)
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
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/metarouter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/agents/ensemble.ts [app-route] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module '../api/agents/memory'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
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
        const memory = await readMemory(sessionId);
        // 1. Contextual Routing
        const decision = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$metarouter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runMetaRouter"])(payload.text, memory, API_KEY);
        // 2. Specialized Voice & Simulation Ensemble
        const { text, data, agentsUsed } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$agents$2f$ensemble$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runEnsemble"])(decision, payload.text, memory, API_KEY);
        // 3. Update Memory
        await updateMemory(sessionId, payload.text, text);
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
                text: "Neural Link Interrupted. Please check terminal."
            }
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7822f48e._.js.map