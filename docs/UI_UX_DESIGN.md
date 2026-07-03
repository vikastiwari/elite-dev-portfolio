# UI / UX Design System

## The Paradigm: HFT Orbital Command
Moving away from flat web design, this portfolio utilizes spatial computing. The design language is inspired by High-Frequency Trading terminals, cyberpunk aesthetics, and deep-space orbital mechanics.

### Key Visual Elements
- **Color Palette:** Deep blacks, neon greens, cyber blues, and high-contrast stark whites (theme dependent).
- **Typography:** Swiss/Brutalist monospace fonts for UI data (e.g., Fira Code, JetBrains Mono, or Inter for legibility).
- **Materials:** Additive blending, neon wireframes, and refractive glass (glassmorphism overlays on the DOM layer).

## The 6 Core Experiences

### 1. The Cinematic Loader
Instead of a standard spinner, users are greeted with a "Boot Sequence". As WebGL assets load in the background, a simulated Linux terminal types out system checks and connects to the "Orbital Command", building anticipation.

### 2. Spatial Navigation
Projects and Certifications are not scrolled through. They orbit a central AI singularity. 
- **Hovering** over a planet reveals a holographic order-book style HUD with project telemetry.
- **Clicking** a planet smoothly interpolates the camera (via GSAP) to zoom into the project, revealing video textures and full case studies.

### 3. Hacker Mode Override (CTRL + ~)
For technical users. Hitting `CTRL + ~` shatters the WebGL canvas and drops down a raw, beautifully styled `xterm.js` Linux terminal. Users can navigate the portfolio using pseudo-commands (`cd projects`, `cat resume.md`).

### 4. VIP ZK-Proof Vault
At the base of the portfolio sits a mathematically locked VIP vault. It utilizes brutalist UI and glowing cryptograph status indicators. When a VIP enters their access code (e.g., `777777`), the component mathematically generates a ZK-Proof via Groth16. On verification, the vault shatters to reveal highly exclusive contact methods and classified case studies.

### 5. Live GitHub Commits Globe
A visually striking, highly optimized WebGPU instance visualizing global open-source contributions. 1,000,000 glowing particles pulse across a 3D sphere, entirely calculated via TSL Compute Shaders to prevent CPU bottlenecking. It features an "Orbital Command Sync" HUD tracking the shader status.

### 6. Dynamic Theme Engine
4-6 themes (Cyberpunk, Matrix, Deep Space, Synthwave) can be toggled. This state change updates CSS variables on the DOM layer and simultaneously updates Shader Uniforms on the Canvas layer to instantly swap lighting and wireframe colors without a reload.

## Immersive Audio
Using the Web Audio API, we generate procedural sounds (OscillatorNodes with ADSR envelopes):
- Sharp, synthetic clicks on hover/interaction.
- Toggleable atmospheric, deep-space background drones.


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
