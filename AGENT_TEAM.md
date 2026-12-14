# ULTRON AI — Ten-Agent Work Plan

Last updated: 2026-12-14

This is a coordinated ten-workstream team, not ten independent background model instances. The website now includes an Agent Team view and a live status endpoint at `/api/agents`.

| # | Agent | Responsibility | Current state |
|---|---|---|---|
| 1 | AI Brain | Chat, provider fallback, response quality | Cloudflare AI binding is present; end-to-end Pages chat test is still required. Gemini secret is empty. |
| 2 | Web Research | Current information and source checks | Public headline RSS fallback exists. Gemini Search grounding requires a Gemini key. |
| 3 | Trend Agent | Islamic/motivational Shorts research and ideas | Idea/script/performance workflow exists. vidIQ is not connected; public trend signals are a fallback only. |
| 4 | YouTube Manager | Publishing, comments, analytics | A YouTube account is connected to the ChatGPT SocialAPI connector, but not to this Pages website. Do not publish without explicit approval. |
| 5 | Instagram Manager | Reels, posts, insights | Waiting for owner OAuth authorization. |
| 6 | TikTok Manager | Video publishing and insights | Waiting for owner OAuth authorization. |
| 7 | Video Studio | Generation, editing and rendering | No verified video-generation/rendering provider is configured. |
| 8 | Image & Voice | Image generation and narration | AI binding is present, but image generation needs an end-to-end model test; speech depends on the user's browser/device. |
| 9 | Automation | Schedules, queues and recurring tasks | Local browser queue/planner exists; no reliable cloud scheduler or cross-device task runner is configured. |
| 10 | Security & QA | Permissions, secret handling and deployment checks | Secret-safe status reporting exists. Runtime endpoint checks remain outstanding. |

## Current execution notes

- Added `functions/api/agents.js` to report these capability states without exposing secrets.
- Added the Agent Team dashboard to `index.html`; it refreshes status from `/api/agents`.
- Production deployment for commit `e12f6d2094827e64b08f01da97159863440f961c` completed successfully at the deployment level.
- The deployed endpoint could not be independently fetched through the available external inspection path in this run; therefore the UI/API runtime is not marked as end-to-end tested.
- The connected YouTube account has only one post visible in the connector's current post list, dated 2023-10-11, with 3 recorded views and 1 like. The 30-day overview contains no counted posts, so there is not enough recent performance data to infer an upload strategy.
- Instagram and TikTok remain pending until the owner completes authorization.
- No content was published, scheduled, deleted, or charged in this work.

## Operating rules

1. Never claim a provider or account is connected until a live check confirms it.
2. Never publish, schedule, delete, or send replies without the user's explicit approval.
3. Do not store secrets in Git or frontend code.
4. Clearly label fictional stories. Use Quran and Hadith references only when verified exactly.
5. Treat public trend dashboards as directional signals, not vidIQ data or a guarantee of reach.
