## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Deployment (Cloudflare Pages)

We utilize the `@astrojs/cloudflare` adapter.
When pushing to the `main` branch, the GitHub Action automatically runs `npm run build` targeting Cloudflare's Edge nodes.
Ensure you have set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in your GitHub repository secrets.

## Advanced Canvas Integration (WebGPU & TSL)

When working with `three/webgpu` and `three/tsl`, remember that these features are bleeding edge. 
- Always lazy-load or isolate WebGPU components (like `GitHubGlobe.tsx`) into their own React roots via `<Component client:only="react" />`.
- TSL (Three Shading Language) cannot be transpiled directly by older build chains. Rely on Astro's modern Vite 6 engine to handle the ESM imports seamlessly.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


---
## Phase 9 God-Tier Upgrades (Latest Updates)
- **3D Rigged Abstract Avatar**: Built a robotic digital twin using Three.js primitives (`Box`, `Sphere`). Implemented `Quaternion.slerp` for smooth 3D cursor tracking and Web Audio API integration for dynamic jaw lip-syncing.
- **WebGPU GitHub Globe Enhancements**: Replaced `PlaneGeometry` with 3D `TetrahedronGeometry` to prevent particles from disappearing during edge-on rotations. Rewrote the TSL compute shader to use an immutable base buffer for flawless, continuous oscillation without math locking.
- **Dynamic CSS Theme Sync for WebGL**: Implemented a `MutationObserver` inside the WebGPU initialization to dynamically read DOM CSS variables (like `--color-primary`), updating the Globe's color and swapping `AdditiveBlending` for `NormalBlending` in Light Mode to preserve visibility.
- **Interactive Terminal & Hidden Minigame**: Transformed the Gemini-Lite Terminal into an interactive input CLI. Typing `sudo play` mounts a hidden WebGL Physics Gravity Well Sandbox powered by `@react-three/rapier`, generating 150 blocks magnetically attracted to the user's cursor.
- **ZK-Vault Refinements**: Fixed JSX ternary logic errors, migrated all hardcoded color classes to CSS theme variables, and added native keyboard `Enter` key support.

---
## Phase 10: Autonomous Swarm Integration (Latest Updates)
- **Live Hacker Terminal**: Wired the portfolio's terminal directly to the `antigravity-nexus` CEO Agent API (`/api/chat`). Added graceful fallback to Edge Gemini if the Swarm is offline.
- **Deep Researcher Command**: Implemented `research <topic>` in the terminal which proxies directly to the Python Researcher Agent microservice to return real-time technical analysis.
- **Agentic Avatar Sync**: Connected the 3D AIAvatar to global Zustand state (`isSwarmProcessing`) to visually react (glowing amber, "SWARM ACTIVE" text, increased ring spin) when the backend Swarm is processing a command.

---
## Phase 11: Video & Audio Demo Integration (Latest Updates)
- **Hover-to-Play 3D Video Textures**: Replaced the `InstancedMesh` project swarm with dynamic, individual `ProjectNode` components that use `useVideoTexture` to silently auto-play project demonstration videos upon cursor hover.
- **High-Resolution Expansion Modal**: Built a React portal `<VideoModal />` to bypass browser autoplay restrictions. Clicking a 3D project pauses physics and expands a high-resolution, audio-enabled video player complete with tech-stack rendering and a "LIVE DEMO" indicator.

## Phase 11: Automated AI Cinematographer & CDN Pipeline
Implemented a Playwright + Python pipeline (`scripts/generate_showcase.sh`) to automate UI video capturing, TTS voiceover generation, FFmpeg muxing, and deployment to a free GitHub Pages CDN repository (`elite-dev-cdn`). This pipeline seamlessly updates `portfolio.config.ts` with the live CDN video URL.
Refined the video pipeline to automatically push to GitHub and explicitly close Playwright contexts to guarantee full-length video flushing without corruption.
