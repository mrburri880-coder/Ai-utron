# ULTRON AI — Deployment Setup

## What is included
- Mobile-first dark 3D-inspired command center UI
- Gemini chat through a Netlify serverless function
- Google Search grounding requested through Gemini
- Voice input (browser support dependent) and speech output
- Creator prompt studio, social planning dashboard, automation planning, settings
- Existing modular skill files

## Deploy on Netlify (free tier where available)
1. Import this GitHub repository into Netlify: https://app.netlify.com/start
2. Choose the repository `mrburri880-coder/Ai-utron`.
3. Build settings: build command blank; publish directory `.`. The included `netlify.toml` also configures the functions directory.
4. Deploy the site.
5. In Netlify: Site configuration → Environment variables → Add variable:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key
   Optionally add `GEMINI_MODEL` with a model ID available to your Google AI Studio project. The app default is `gemini-3.5-flash-lite`, but model access and names can change.
6. Trigger a new deploy after setting environment variables.
7. Open the site and test a short chat message.

## Key safety
Do not commit API keys to GitHub or put them in the HTML. The Settings key field is a convenience fallback saved in that browser's local storage; a server-side Netlify environment variable is safer, especially for public sites. Anyone with access to a public app using a browser-supplied key may be able to inspect their own browser request. Use a private site or server-side key and consider adding authentication before public launch.

## What is not yet connected
The Social Manager currently prepares content and plans only. Real YouTube, Instagram, and TikTok publishing requires separate official OAuth/API integrations and permissions. Image/video rendering also requires an actual generation provider; the app currently prepares briefs and prompts. There is no full account login, database, multi-user memory, or background scheduler in this first build.

## Troubleshooting
- If Gemini says model not found or unavailable, set `GEMINI_MODEL` in Netlify to a model currently enabled for your API key.
- If the function returns 404, confirm the deploy included `netlify/functions/chat.js` and redeploy.
- If Google Search grounding is rejected for your selected model, choose a model that supports the Google Search tool or remove the `tools` entry from the function.
