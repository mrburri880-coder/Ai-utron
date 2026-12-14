export async function onRequestGet({ request }) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*" };
  try {
    const url = new URL(request.url);
    const query = String(url.searchParams.get("q") || "").trim().slice(0, 120);
    if (!query) return new Response(JSON.stringify({ error: "Enter a topic to search." }), { status: 400, headers });
    const feedUrl = "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=en-US&gl=US&ceid=US:en";
    const response = await fetch(feedUrl, { headers: { "User-Agent": "ULTRON-AI/1.0" } });
    if (!response.ok) return new Response(JSON.stringify({ error: "The news feed is temporarily unavailable." }), { status: 502, headers });
    const xml = await response.text();
    const decode = value => value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 12).map(match => {
      const block = match[1];
      const get = tag => decode((block.match(new RegExp("<" + tag + ">([\\s\\S]*?)<\\/" + tag + ">", "i")) || [,""])[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim());
      const title = get("title");
      const link = get("link");
      const pubDate = get("pubDate");
      const source = get("source");
      return { title, link, published: pubDate, source };
    }).filter(item => item.title && /^https:\/\//i.test(item.link));
    return new Response(JSON.stringify({ query, checkedAt: new Date().toISOString(), items, note: "Headlines are retrieved from Google News RSS. Verify details at the original publisher." }), { status: 200, headers });
  } catch (error) {
    return new Response(JSON.stringify({ error: error?.message || "Trend search failed." }), { status: 500, headers });
  }
}
