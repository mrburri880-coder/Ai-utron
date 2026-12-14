# ULTRON AI — Integration Status

Last checked: 2026-12-14

## Live deployment
- Production: https://ai-utron.pages.dev
- Hosting: Cloudflare Pages, GitHub main branch.
- Latest code change: social and AI-image status labels were clarified.

## AI
- Cloudflare Workers AI binding named `AI` is present on the production Pages deployment.
- The chat endpoint attempts Cloudflare Llama fallback when `GEMINI_API_KEY` is absent.
- The Gemini secret is currently empty in the Cloudflare production environment.
- A direct Cloudflare account-level AI request succeeded previously, but the public Pages Function chat endpoint still needs an end-to-end runtime test.
- Image generation uses `@cf/black-forest-labs/flux-1-schnell`; binding presence is not proof that this model call succeeds. Test the image endpoint before describing image generation as operational.

## Social accounts
- YouTube is connected to the ChatGPT social connector (account shown there as `@hero_player_sports`). This connection does not automatically give the ULTRON Pages website access.
- Instagram and TikTok OAuth authorization links were created, but the user plans to authorize them later.
- ULTRON's own website does not yet have a secure server-side integration with the social connector/platform APIs. Do not claim website publishing, private analytics, or autonomous account management works yet.
- Never publish, schedule, delete, or reply without explicit user approval.

## Trend Agent
- Built into the ULTRON interface for emotional Islamic and motivational Shorts.
- Public topic signals currently come from Google News RSS, not vidIQ or YouTube search-volume data.
- vidIQ is available as a ChatGPT app but has not been connected to this ULTRON website.
- The Trend Agent generates three original ideas, a selected-idea content pack, and manual performance analysis. Metrics must currently be entered by the user; private YouTube Studio analytics are not read by the site.
- Religious references must be exact and checked. Fictional stories must be labelled fictional; never invent or attribute religious statements.

## Other limitations
- Social queue and money ledger are stored locally in the user's browser; they are not cloud-synced.
- No persistent user login/database, cross-device memory, or reliable background scheduler is configured.
- No guaranteed free/unlimited video generation provider is integrated.

## Security
- Do not put API keys, OAuth tokens, passwords, or OTPs in frontend code or Git.
- Keep provider secrets in Cloudflare encrypted environment variables.
- Do not claim a feature works until the deployed endpoint has been tested end to end.
