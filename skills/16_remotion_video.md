# Remotion Video Skill

Source: https://github.com/remotion-dev/skills
Official skill set: https://github.com/remotion-dev/skills/tree/main/skills
Documentation: https://www.remotion.dev/docs/agents/skills

## Use when
The user asks for programmatic React-based videos, animated captions, reusable video compositions, batch rendering, editable timelines, or a video-rendering application.

## Routing
Use remotion-create for a new composition/project; remotion-markup for React composition structure; remotion-captions for subtitles; remotion-render for an explicitly requested export; remotion-studio for preview; remotion-saas for product integrations; remotion-license for licensing questions.

## Rules
Preview before export. Render only when the user explicitly asks for an MP4/export. Check current Remotion licensing and any commercial deployment requirements before recommending a production rendering service.

## Runtime boundary
Remotion requires a compatible Node/React project and rendering environment. It is not a one-click video renderer embedded in the current static Cloudflare Pages app. Do not claim rendering succeeded unless the render process confirms it.
