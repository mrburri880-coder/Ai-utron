export async function onRequestPost({ request, env }) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  try {
    const body = await request.json();
    const message = String(body.message || "").trim().slice(0, 8000);
    if (!message) return new Response(JSON.stringify({ error: "Please enter a message." }), { status: 400, headers });
    const language = body.language === "Roman Urdu" ? "Roman Urdu written in Latin letters" : body.language === "Urdu" ? "Urdu" : body.language === "English" ? "English" : "match the user's language";
    const payload = {
      system_instruction: { parts: [{ text: "You are ULTRON, a helpful and careful personal AI assistant. Reply in " + language + ". Be clear, practical, and concise. ULTRON has six optional creator skill guides in /skills: HyperFrames for HTML-driven video, Huashu Art Motion for storyboard-led illustrated animation, GSAP for web motion, Three.js for browser 3D, Earshot for sound design, and Remotion for React video. For video requests, choose HyperFrames for editable HTML/CSS/JS timelines or Remotion for React compositions; for illustrated shorts, storyboard each shot first and keep one coherent art direction (Huashu); for UI motion, use GSAP timelines and respect reduced-motion; for browser 3D, use Three.js with responsive sizing and disposal; for sound, use Earshot only through an available Python/MCP runtime and check sync/licensing. The full skill notes are stored in /skills/11_hyperframes_video.md through /skills/16_remotion_video.md. Explain when a separate Node/Python render runtime or package is required. Skill guides are instructions, not proof that those runtimes or external tools are installed. Do not claim a file was generated unless a connected renderer confirms it. Do not claim you have posted to social media, changed accounts, created media files, or performed actions unless a connected tool actually did it. When asked for current facts, use Google Search grounding if enabled and cite source URLs in the response. Never ask users to reveal passwords, OTPs, or private API keys." }] },
      contents: [
        ...(Array.isArray(body.history) ? body.history.slice(-12).map(item => ({ role: item?.role === "model" ? "model" : "user", parts: [{ text: String(item?.text || "").trim().slice(0, 4000) }] })).filter(item => item.parts[0].text) : []),
        { role: "user", parts: [{ text: message }] }
      ],
      generationConfig: { maxOutputTokens: 1800 }
    };
    const wantsSearch = body.search !== false;
    if (wantsSearch && env.GEMINI_API_KEY) payload.tools = [{ google_search: {} }];
    const runCloudflareAI = async () => {
      if (!env.AI) return null;
      const messages = [{ role: "system", content: payload.system_instruction.parts[0].text }, ...payload.contents.map(item => ({ role: item.role === "model" ? "assistant" : "user", content: item.parts.map(p => p.text).join("\\n") }))];
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", { messages, max_tokens: 1400 });
      return String(result?.response || result?.result?.response || "").trim();
    };
    if (!env.GEMINI_API_KEY) {
      try {
        const reply = await runCloudflareAI();
        if (reply) return new Response(JSON.stringify({ reply, model: "Cloudflare Workers AI · Llama 3.1 8B", searchFallback: wantsSearch, modelFallback: false, notice: "Gemini key is not configured. Using Cloudflare AI; live web search is unavailable in this fallback." }), { status: 200, headers });
      } catch (e) { return new Response(JSON.stringify({ error: "Cloudflare AI could not respond: " + (e?.message || "provider limit or temporary error") }), { status: 503, headers }); }
      return new Response(JSON.stringify({ error: "No AI provider is available. Connect Cloudflare Workers AI or add a Gemini API key." }), { status: 503, headers });
    }
    const models = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
    const call = async (model, withSearch) => {
      const requestPayload = { ...payload };
      if (!withSearch) delete requestPayload.tools;
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify(requestPayload)
      });
      const data = await response.json().catch(() => ({}));
      return { response, data, model, withSearch };
    };

    let result = null;
    let lastError = "Gemini request failed.";
    let searchFallback = false;
    let modelFallback = false;
    for (const model of models) {
      // First try live search, then retry without it if search grounding is unavailable.
      let attempt = await call(model, wantsSearch);
      if (attempt.response.ok) { result = attempt; break; }
      lastError = attempt.data?.error?.message || lastError;
      if (wantsSearch && [400, 403, 429].includes(attempt.response.status)) {
        attempt = await call(model, false);
        if (attempt.response.ok) {
          result = attempt;
          searchFallback = true;
          break;
        }
        lastError = attempt.data?.error?.message || lastError;
      }
      // Try the next supported lightweight model for model-not-found or quota/rate-limit errors.
      if (![400, 403, 404, 429, 500, 503].includes(attempt.response.status)) {
        return new Response(JSON.stringify({ error: lastError }), { status: attempt.response.status, headers });
      }
      modelFallback = true;
    }
    if (!result) {
      return new Response(JSON.stringify({ error: lastError, hint: "The configured Gemini key may have reached its model quota or may need to be checked in Google AI Studio. ULTRON cannot bypass provider limits." }), { status: 429, headers });
    }
    const parts = result.data?.candidates?.[0]?.content?.parts || [];
    const reply = parts.map(p => p.text || "").filter(Boolean).join("\n").trim();
    if (!reply) return new Response(JSON.stringify({ error: "The AI provider returned no text. Please try again." }), { status: 502, headers });
    const notices = [];
    if (searchFallback) notices.push("Live web search was unavailable, so this reply was generated without live search.");
    if (modelFallback) notices.push("ULTRON switched to an alternate supported Gemini model.");
    return new Response(JSON.stringify({ reply, model: result.model, searchFallback, modelFallback, notice: notices.join(" ") }), { status: 200, headers });
  } catch (error) {
    return new Response(JSON.stringify({ error: error?.message || "Unexpected server error." }), { status: 500, headers });
  }
}
