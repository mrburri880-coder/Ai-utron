export async function onRequestGet({ env }) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  };
  const hasAI = Boolean(env.AI);
  const hasGemini = Boolean(env.GEMINI_API_KEY);
  const agents = [
    { id: 1, name: "AI Brain", status: hasAI || hasGemini ? "partial" : "blocked", detail: hasGemini ? "Gemini key detected; end-to-end request still needs testing." : hasAI ? "Workers AI binding detected; live endpoint test still required." : "No configured AI provider detected." },
    { id: 2, name: "Web Research", status: hasGemini ? "partial" : "fallback", detail: hasGemini ? "Google Search grounding can be attempted through Gemini." : "Public headline RSS fallback only; no verified general live-search provider." },
    { id: 3, name: "Trend Agent", status: "partial", detail: "Original ideas and content packs are available; vidIQ and YouTube search-volume data are not connected." },
    { id: 4, name: "YouTube Manager", status: "waiting", detail: "A YouTube account is connected in ChatGPT SocialAPI, but this Pages website is not authorized to use that connector." },
    { id: 5, name: "Instagram Manager", status: "waiting", detail: "Waiting for the owner to complete Instagram authorization." },
    { id: 6, name: "TikTok Manager", status: "waiting", detail: "Waiting for the owner to complete TikTok authorization." },
    { id: 7, name: "Video Studio", status: "blocked", detail: "No verified video-generation and rendering provider is configured." },
    { id: 8, name: "Image & Voice", status: hasAI ? "partial" : "fallback", detail: hasAI ? "AI binding detected for image generation; model call needs an end-to-end test. Browser speech tools are device-dependent." : "Browser speech tools are device-dependent; image provider is not verified." },
    { id: 9, name: "Automation", status: "partial", detail: "Local browser queue and planner exist; no reliable cloud scheduler or cross-device task runner." },
    { id: 10, name: "Security & QA", status: "active", detail: "Secret-safe status reporting is enabled. Production endpoints and integrations still require full runtime tests." }
  ];
  return new Response(JSON.stringify({ checkedAt: new Date().toISOString(), agents }), { status: 200, headers });
}
