export async function onRequestPost({ request, env }) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  try {
    if (!env.AI) return new Response(JSON.stringify({ error: "Workers AI is not connected. In Cloudflare Pages > Settings > Bindings > Add > Workers AI, create a binding named AI, then redeploy." }), { status: 503, headers });
    const body = await request.json();
    const prompt = String(body.prompt || "").trim().slice(0, 1800);
    if (!prompt) return new Response(JSON.stringify({ error: "Please describe the image." }), { status: 400, headers });
    const result = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt, steps: 4 });
    if (!result?.image) return new Response(JSON.stringify({ error: "The image model returned no image. Try a shorter prompt." }), { status: 502, headers });
    return new Response(JSON.stringify({ dataURI: "data:image/jpeg;base64," + result.image }), { status: 200, headers });
  } catch (error) {
    return new Response(JSON.stringify({ error: error?.message || "Unexpected image generation error." }), { status: 500, headers });
  }
}
