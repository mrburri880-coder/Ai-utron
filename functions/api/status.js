export async function onRequestGet({ env }) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  };
  return new Response(JSON.stringify({
    geminiConfigured: Boolean(env.GEMINI_API_KEY),
    workersAIConfigured: Boolean(env.AI),
    checkedAt: new Date().toISOString()
  }), { status: 200, headers });
}
