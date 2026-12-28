# GSAP Motion Skill

Source: https://github.com/greensock/gsap-skills
Official skill set: https://github.com/greensock/gsap-skills/tree/main/skills
License: MIT. GSAP is free, including plugins, according to the upstream project.

## Use when
The user asks for smooth web UI motion, sequenced animation, scroll-driven effects, SVG animation, interactive transitions, or motion in vanilla JS/React/Vue/Svelte.

## Routing
- Basic tweens/easing/staggers: gsap-core
- Sequencing: gsap-timeline
- Scroll-linked motion: gsap-scrolltrigger
- React lifecycle: gsap-react
- Plugins/helpers/performance/frameworks: matching upstream skill.

## Rules
Prefer timelines for coordinated sequences; use transform properties and clean up animations on component teardown. Respect reduced-motion preferences and avoid unnecessary continuous animation.

## Runtime boundary
This skill teaches ULTRON how to author GSAP code. The GSAP npm package must be included in the web app build or loaded from an approved CDN before it can execute; the guide alone does not add a runtime dependency.
