/*
 * RYONK — konfigurasi.
 * JANGAN taruh API key rahasia di sini: file ini dikirim ke browser.
 * Arahkan endpoint ke proxy/serverless milik Anda (Cloudflare Worker,
 * Vercel, dsb.) yang menyimpan key di sisi server.
 *
 * Kontrak endpoint (semua POST, JSON):
 *   chatEndpoint  : { model, mode, system, messages:[{role,content}] } -> { reply: "teks" }
 *   imageEndpoint : { prompt, size }                                   -> { url: "https://..." } atau { b64: "..." }
 *   mediaEndpoint : { url }                                            -> { downloadUrl: "https://..." }
 * Kosongkan endpoint = mode demo (UI jalan, tidak ada AI sungguhan).
 */
const isLocalDevelopment = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const chatEndpoints = {
  development: "http://127.0.0.1:8787/api/chat",
  production: "https://ryonk-chat-api-production.ryonk.workers.dev/api/chat"
};

window.ryonkTurnstileLoaded = false;
window.ryonkTurnstileReady = () => {
  window.ryonkTurnstileLoaded = true;
  window.dispatchEvent(new Event("ryonk-turnstile-ready"));
};

window.RYONK_CONFIG = {
  appName: "RYONK",
  tagline: "Intelligence meets creativity.",
  isLocalDevelopment,
  turnstileSiteKey: isLocalDevelopment ? "0x4AAAAAAGDSl1YOJTaqnAQH" : "0x4AAAAAAGDRBjZgos_fIYPD",
  api: {
    chatEndpoint: isLocalDevelopment ? chatEndpoints.development : chatEndpoints.production,
    turnstileCheckEndpoint: isLocalDevelopment ? "http://127.0.0.1:8787/api/turnstile-check" : "",
    chatUnavailableReason: isLocalDevelopment ? "" : "URL Worker production belum dikonfigurasi",
    imageEndpoint: "https://ryonk-image-api.ryonk.workers.dev/api/image",
    mediaEndpoint: "",
    timeoutMs: 60000
  },
  models: [
    { id: "ryonk-fast", label: "Fast · GLM 4.7" },
    { id: "ryonk-balanced", label: "Balanced · Gemma 4" },
    { id: "ryonk-deep", label: "Deep · GPT-OSS 120B" },
    { id: "ryonk-deepseek", label: "DeepSeek V4.1 Flash" },
    { id: "ryonk-nemotron", label: "Nemotron 3 120B" },
    { id: "ryonk-gptoss", label: "GPT-OSS 120B (reasoning)" },
    { id: "ryonk-gptoss20", label: "GPT-OSS 20B" },
    { id: "ryonk-qwen", label: "Qwen 3.8 27B" },
    { id: "ryonk-llama70", label: "Llama 3.3 70B" },
    { id: "ryonk-llama8", label: "Llama 3.1 8B (irit)" },
    { id: "ryonk-granite", label: "Granite Micro (super irit)" },
    { id: "ryonk-coder", label: "Qwen Coder 32B" },
    { id: "ryonk-sealion", label: "SEA-LION (Indonesia)" },
    { id: "ryonk-scout", label: "Llama 4 Scout" },
    { id: "ryonk-mistral", label: "Mistral Small 3.1" },
    { id: "ryonk-vision11", label: "Llama 3.2 11B Vision" }
  ],
  modes: [
    { id: "chat", label: "Chat" },
    { id: "analysis", label: "Analisis file" },
    { id: "code", label: "Coding" },
    { id: "write", label: "Menulis" }
  ],
  defaultSystemPrompt:
    "Kamu adalah asisten RYONK. Jawab dengan jelas, ringkas, dan jujur. Gunakan bahasa yang dipakai pengguna."
};
