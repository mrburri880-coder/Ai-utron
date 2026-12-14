# ULTRON AI — Deployment Guide

## Primary deployment: Cloudflare Pages

The current application is designed for Cloudflare Pages because the repository contains Pages Functions under the root-level `functions/` directory.

Follow the detailed, iPhone-friendly instructions in [CLOUDFLARE_FREE_SETUP.md](./CLOUDFLARE_FREE_SETUP.md).

Build settings:
- Production branch: `main`
- Build command: leave blank
- Build output directory: `.`
- Root directory: repository root

Required runtime configuration:
- Encrypted secret: `GEMINI_API_KEY`
- Workers AI binding: variable name `AI` (for image generation)

After adding or changing secrets or bindings, trigger a new deployment. The Pages Functions routes are:
- `POST /api/chat`
- `POST /api/image`

## Current application features

- Responsive ULTRON command-center interface with 3D-inspired visual styling.
- Gemini chat with Google Search grounding where available.
- Local browser conversation history, limited to the latest 12 messages.
- Browser voice input and speech output where supported.
- Image generation through Cloudflare Workers AI when the `AI` binding is enabled.
- Creator Studio prompts for video concepts, scripts, titles, descriptions, captions, and hashtags.
- Social and automation planning interfaces.

## Not connected yet

The Social Manager is currently a planning workspace. It does not publish directly to YouTube, Instagram, or TikTok and cannot read private analytics without official API/OAuth connections and the necessary permissions.

The Automation Center prepares workflows but does not run background jobs until a scheduler and authorized integrations are added. Video generation, full account login, cloud memory, and multi-user storage are not included in this build.

## Legacy Netlify deployment

The repository still contains `netlify.toml` and `netlify/functions/chat.js` from an earlier deployment path. Netlify is not the primary deployment target for the current Pages Functions implementation. Do not mix Netlify Functions with the Cloudflare `functions/api/` endpoints.

## Security

- Keep `GEMINI_API_KEY` in Cloudflare's encrypted secret settings only.
- Never add API keys to the HTML, JavaScript sent to browsers, public files, screenshots, or GitHub commits.
- Ask for confirmation before publishing, deleting, purchasing, sending messages, or changing account settings.
- Treat all free-tier quotas and model availability as subject to change.
