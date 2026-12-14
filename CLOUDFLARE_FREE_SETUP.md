# ULTRON AI — Free Cloudflare setup

The repository now contains a premium 3D-style interface and a secure Gemini chat endpoint.

## Free services selected
- **Cloudflare Pages + Pages Functions:** hosts the website and runs the small API endpoint. Cloudflare's Workers Free plan currently includes 100,000 requests per day; static asset requests are free and unlimited. Limits can change.
- **Google Gemini API:** the chat uses Gemini 2.5 Flash. Google AI Studio offers a free tier for eligible models and usage, with rate limits and regional/model availability restrictions. Google Search grounding has its own availability and quota; it is not unlimited.
- **Browser voice:** microphone input and speech output use browser/device capabilities where supported.

## One-time deployment (iPhone-friendly)
1. Open https://dash.cloudflare.com/ and create/sign in to a free account.
2. Open **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Connect GitHub and select **mrburri880-coder/Ai-utron**.
4. Set production branch to **main**. This is plain HTML with a Pages Functions folder: leave the build command empty and set build output directory to `/` (root). If the dashboard rejects `/`, use `.`.
5. Start deployment and wait until the deployment succeeds.
6. Open the Pages project → **Settings** → **Variables and Secrets** (or **Functions > Environment variables**, depending on dashboard layout).
7. Add a secret named **GEMINI_API_KEY** and paste the key created in Google AI Studio. Save, then trigger a new deployment so the function receives the secret.
8. Open the new `*.pages.dev` address and test the chat.

## Important
- Do not paste the Gemini key into `index.html`, GitHub, chat messages, or a public setting. Store it only as the Cloudflare secret.
- GitHub Pages is static-only for this project and cannot run the functions/api/chat.js endpoint. The full AI chat will work on the Cloudflare Pages deployment, not the old GitHub Pages URL.
- The current social area prepares content and plans only. It does not publish to YouTube, Instagram, or TikTok. Those require official platform developer apps, account authorization, and approved API scopes.
- Image/video generation is not falsely presented as active. A provider with a free API quota would need to be connected separately; free quotas and availability can change.
- If Gemini returns a model or quota error, check the model's current availability and your AI Studio quota. No paid upgrade is required to try the free tier, but free access is limited.
