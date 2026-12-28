# HyperFrames Video Skill

Source: https://github.com/heygen-com/hyperframes
Official upstream skill: https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes
License: Apache-2.0 (verify upstream notices before redistributing assets).

## Use when
The user asks for an editable, code-driven video made from HTML/CSS/JS, footage, captions, motion graphics, or a remake of a reference video.

## Workflow
1. Confirm the brief, aspect ratio, duration, source media rights, narration, and output format.
2. Build a deterministic HTML/CSS/JS composition with frame-seekable animations.
3. Use HyperFrames CLI/renderer in a compatible Node.js environment to render MP4.
4. Preview and verify timing, captions, audio sync, and export before delivery.

## Runtime boundary
This is an agent skill/integration guide, not a renderer running inside Cloudflare Pages Functions. HyperFrames currently requires Node.js >=22.19 for its local CLI workflow. A separate compatible render worker or user-side runtime is required; never claim ULTRON has rendered a file until a render tool confirms it.
