# Communication Strategy

## DOM to Canvas Communication
A common pitfall in WebGL React applications is prop-drilling state changes from HTML UI overlays down into the 3D scene, which triggers expensive React reconciliations and drops frames.

To solve this, we rely on **Zustand** as a transient state manager.

### The Zustand Store
`useStore.ts` acts as the single source of truth.
- **DOM Components** (like a theme toggle button) call standard state setters (e.g., `setTheme('cyberpunk')`).
- **Canvas Components** do *not* subscribe to the reactive state directly if it causes re-renders. Instead, they use `useStore.getState()` inside the `useFrame` loop, or subscribe to transient updates, mutating object references directly.

### Example 1: Theme Switching
1. User clicks the "Matrix" theme button in the DOM `HUD.tsx`.
2. Zustand state `theme` updates.
3. A `useEffect` in the DOM updates CSS variables for HTML colors.
4. A subscriber in `Scene.tsx` detects the change and pushes the new hex colors to a WebGPU Shader Uniform, instantly updating the 3D lighting without re-mounting any geometries.

### Example 2: Audio-Reactive & Massive Compute Shaders (TSL)
1. Whether extracting Web Audio FFT data or animating 1,000,000 particles in the `GitHubGlobe`...
2. We *never* set this positional/audio data to a React state.
3. Instead, we directly mutate the persistent TSL Uniform (`myAudioUniform.value = fftAvg`) or use WebGPU Storage Buffers.
4. This completely bypasses React reconciliation and directly uploads the new data to the WebGPU compute shader, preventing garbage collection micro-stutters and preserving perfect 120 FPS.

## Client to Edge AI Communication
- The AI chat interface connects to `/api/chat`.
- To mask Time-To-First-Token (TTFT) latency, the Edge function streams the LLM response back to the client using **Server-Sent Events (SSE)**.
- The UI handles the incoming stream chunk-by-chunk to create the typing effect.

## ZK-Vault Cryptographic Communication
- The vault executes mathematically isolated.
- The `secretCode` input is strictly bounded to the React component scope. It is never passed to a Zustand store, preventing memory leaks, and is instantly pushed to the `snarkjs.groth16.fullProve` WASM worker.
- The result is a mathematically pure validation without external API dependency.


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
