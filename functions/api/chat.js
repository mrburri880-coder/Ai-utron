export async function onRequestPost({ request, env }) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  try {
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ error: "Server setup incomplete: add GEMINI_API_KEY in Cloudflare Pages > Settings > Variables and Secrets, then redeploy." }), { status: 503, headers });
    const body = await request.json();
    const message = String(body.message || "").trim().slice(0, 8000);
    if (!message) return new Response(JSON.stringify({ error: "Please enter a message." }), { status: 400, headers });
    const language = body.language === "Urdu" ? "Urdu" : body.language === "English" ? "English" : "match the user's language";
    const model = "gemini-3.5-flash-lite";
    const payload = {
      system_instruction: { parts: [{ text: "You are ULTRON, a helpful and careful personal AI assistant. Reply in " + language + ". Be clear, practical, and concise. Do not claim you have posted to social media, changed accounts, created media files, or performed actions unless a connected tool actually did it. When asked for current facts, use Google Search grounding if it is enabled and cite source URLs in the response. Never ask users to reveal passwords, OTPs, or private API keys." }] },
      contents: [
        ...(Array.isArray(body.history) ? body.history.slice(-12).map(item => ({ role: item?.role === "model" ? "model" : "user", parts: [{ text: String(item?.text || "").trim().slice(0, 4000) }] })).filter(item => item.parts[0].text) : []),
        { role: "user", parts: [{ text: message }] }
      ],
      generationConfig: { temperature: 0.7, maxOutputTokens: 1800 }
    };
    if (body.search !== false) payload.tools = [{ google_search: {} }];
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent";
    const upstream = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY }, body: JSON.stringify(payload) });
    const data = await upstream.json();
    if (!upstream.ok) {
      const detail = data?.error?.message || "Gemini request failed.";
      return new Response(JSON.stringify({ error: detail }), { status: upstream.status, headers });
    }
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const reply = parts.map(p => p.text || "").filter(Boolean).join("\n").trim();
    if (!reply) return new Response(JSON.stringify({ error: "Gemini returned no text. Try again or disable web search." }), { status: 502, headers });
    return new Response(JSON.stringify({ reply }), { status: 200, headers });
  } catch (error) {
    return new Response(JSON.stringify({ error: error?.message || "Unexpected server error." }), { status: 500, headers });
  }
}
