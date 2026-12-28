# Huashu Art Motion Skill

Source: https://github.com/alchaincyf/huashu-art-motion
Upstream skill file: https://github.com/alchaincyf/huashu-art-motion/blob/main/SKILL.md
License and attribution: follow the upstream repository LICENSE and retain attribution.

## Use when
The user wants expressive illustrated animation, art-history-inspired motion, explainer scenes, storyboard-led animation, or a stylized short film.

## Workflow
1. Create a storyboard before coding: one concrete visual action per shot, usually 2–6 seconds.
2. Choose one coherent visual style and palette for the whole film; do not copy demo compositions.
3. Use real user-provided footage/images as the main visual when available; use code for labels, motion, and explanation.
4. Render shots consistently, inspect frames, join clips, and run quality checks before delivery.
5. Clearly label fictional material and verify any religious quotations or references.

## Runtime boundary
Upstream provides a Python/uv + Playwright/FFmpeg-oriented production workflow and substantial reference assets. It is not executable inside a Cloudflare Pages Function. Run it in a compatible external build environment; do not claim a video was rendered unless confirmed.
