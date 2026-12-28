# Three.js 3D Skill

Source: https://github.com/CloudAI-X/threejs-skills
Official skill set: https://github.com/CloudAI-X/threejs-skills/tree/main/skills

## Use when
The user requests browser-based 3D scenes, objects, product showcases, 3D interfaces, WebGL/WebGPU visuals, shaders, lighting, physics, or 3D animation.

## Routing
Start with threejs-fundamentals. Add the relevant upstream topic skill: animation, geometry, materials, lighting, loaders, textures, interaction, labels, exporters, shaders, postprocessing, performance, physics, asset-pipeline, WebXR, or React Three Fiber.

## Rules
Use the current documented three.js API; make responsive canvas sizing; cap pixel ratio for mobile; dispose geometries, materials, textures, and renderer resources; test on mobile GPUs and provide a non-WebGL fallback where practical.

## Runtime boundary
The upstream skills target three.js r188. This guide does not install the three package. Add the compatible package/import map to the app when implementing an actual 3D feature.
