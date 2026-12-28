# ULTRON AI — Personal AI Command Center

ULTRON is a mobile-first personal AI workspace with a futuristic interface, a Gemini chat endpoint, browser voice input/output, an image-generation endpoint, and planning tools for creator and social workflows.

## Current repository contents
- `index.html`: responsive command-center interface, chat UI, creator studio, social planning, automation planning, voice controls, and settings.
- `functions/api/chat.js`: Cloudflare Pages Function for Gemini chat and optional Google Search grounding.
- `functions/api/image.js`: Cloudflare Pages Function for image generation through a Cloudflare Workers AI binding.
- `ULTRON_AI_SKILL.md`: master behavior, safety, and autonomy instructions.
- `CLOUDFLARE_FREE_SETUP.md`: current Cloudflare Pages setup instructions.
- `ULTRON_DEPLOYMENT_GUIDE.md`: deployment overview.
- Six creator skill guides in `skills/11_...` through `skills/16_...`: HyperFrames, Huashu Art Motion, GSAP, Three.js, Earshot, and Remotion.

## Deploy
Use **Cloudflare Pages** as the primary deployment path. Follow [CLOUDFLARE_FREE_SETUP.md](./CLOUDFLARE_FREE_SETUP.md) exactly. The project is plain HTML with a root-level `functions/` directory, so no build command is required and the Pages build output directory is `.`.

Required Cloudflare configuration:
1. Add `GEMINI_API_KEY` as an encrypted secret for the Pages project.
2. Add a Workers AI binding named `AI` to enable image generation.
3. Redeploy after adding or changing secrets and bindings.

## What works in the code today
- Mobile-first ULTRON interface with 3D-inspired styling.
- Gemini chat through the server-side Pages Function.
- Optional Google Search grounding when supported by the selected model and API quota.
- Recent conversation context saved locally in the user's browser (last 12 messages); it is sent to the server only when chatting.
- Browser speech recognition and speech synthesis where supported.
- Image-generation UI and endpoint, once the Workers AI binding is configured.
- Creator prompts, captions, scripts, content-calendar planning, and social workflow planning.

## Not yet integrated
- Real YouTube, Instagram, or TikTok account connections, publishing, and private analytics.
- Background scheduling and autonomous recurring jobs.
- Full user accounts, cloud database, and cross-device memory.
- Video generation and a guaranteed free, unlimited media-generation provider.

These features require separate authorized integrations, platform approvals, storage/scheduler infrastructure, and sometimes paid provider usage. Never claim an external action has happened unless a connected service confirms it.

## Security
- Never commit API keys, passwords, OTPs, or account tokens.
- Store Gemini credentials only as encrypted Cloudflare secrets; never in `index.html`, Git history, prompts, or public files.
- Browser chat history is stored in local browser storage on that device. Clearing the chat removes that saved history.
- Test integrations in read-only mode first. Ask for confirmation before publishing, deleting, messaging, purchasing, or changing account settings.

## Free-tier note
Free quotas, model access, regional availability, and provider policies can change. Free access is limited and is not a promise of unlimited usage.
