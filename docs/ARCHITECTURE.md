# Architectural Blueprint

This document outlines the core architecture for the High-Performance WebGL Portfolio, employing an **HFT Orbital Command** paradigm.

## System Architecture

We utilize a hybrid-rendering approach optimized for spatial computing and edge AI.

```mermaid
graph TD
    A[Astro 5+ Shell] -->|SSR / Static HTML| B(Glassmorphism UI Fallback)
    A -->|Client Hydration| C[Zustand Store]
    
    C -->|State Updates| D[DOM Components & Sections]
    C -->|Uniform Updates| E[Canvas Components R3F]
    
    D --> F[Terminal / Loader / Section Modules / ProjectVideoPlayer]
    E --> G[Three.js WebGPU Renderer]
    
    G --> H[Rapier Physics Engine N-Body]
    G --> H2[Raw GLSL Shaders]
    
    S[GitHub Globe Canvas] --> T[Vanilla WebGPU Renderer]
    T --> U[TSL Compute Node]
    U -->|1,000,000 Particles| V[Storage Buffers]
    
    I[User Query] -->|POST /api/chat| J[Cloudflare Worker / API Route]
    J -->|AI Adapter Pattern| K{API Key Exists?}
    K -->|Cloudflare| L[Vectorize + Workers AI]
    K -->|Standard ENV| M[Gemini API direct]
    
    N[Resume Download] -->|Client Side WASM| O["@react-pdf/renderer"]
    
    P[VIP Access Code] -->|snarkjs.groth16| Q[Vault Circuit WASM]
    Q -->|ZK Proof Verified| R[Decrypt Hidden Payload]
```

## Core Pillars

1. **Astro 5+ Hybrid Routing:**
   - Astro handles the overall document structure. The `/fallback` route provides a perfect, zero-JS HTML/CSS resume for ATS scanners and users with disabled WebGL.
   - The main `/` route hydrates the React 19 application.

2. **React Three Fiber (v9) & WebGPU:**
   - R3F manages the 3D scene graph. We strictly decouple the DOM from the Canvas to prevent React reconciliation from dropping frames.
   - We use the experimental Three.js WebGPU backend and TSL (Three Shading Language) for maximum performance.

3. **Physics (Rapier):**
   - `@react-three/rapier` governs the N-body gravitational simulation for the Orbital Command paradigm. 

4. **Isolated WebGPU Context (Phase 8):**
   - We utilize a bleeding-edge architectural pattern by segregating our canvas elements. The main portfolio operates on robust WebGL2 for physics compatibility. 
   - A highly isolated `<GitHubGlobe client:only="react" />` component spawns a secondary vanilla `WebGPURenderer` to execute mathematically intense TSL (Three Shading Language) Compute Shaders on 1,000,000 parallel vertices without blocking the main WebGL thread. 

4. **Edge AI Adapter Pattern:**
   - For production deployments, Cloudflare Workers handles embeddings and RAG via Vectorize and D1 to achieve sub-50ms TTFT (Time To First Token).
   - For open-source forkability, an adapter gracefully degrades to calling the Gemini REST API if standard `.env` keys are used instead of Cloudflare bindings.

5. **Phase 6 Advanced Performance Enhancements:**
   - **TSL WebGPU Shaders:** We explicitly avoid R3F main-thread bottlenecks by utilizing Three Shading Language (TSL) uniforms modified inside `useFrame` for Audio-Reactive WebGPU physics.
   - **Client-Side WASM PDFs:** We utilize `@react-pdf/renderer` for zero-latency, edge-free PDF generation.
   - **Focus Mode Frameloop Control:** The WebGPU canvas gracefully suspends via `frameloop="never"` bound to Zustand, preventing background battery drain.

6. **Component Modularity (Phase 7):**
   - We strictly adhere to single-responsibility files inside `src/components/sections/` for layout orchestration, ensuring ease of customization and maintaining SSR performance.

7. **Test-Driven Development & CI/CD (Phase 5):**
   - **Unit Testing:** All core logic, config parsing, and AI endpoints are tested using Vitest before integration into the UI.
   - **E2E Testing:** Playwright drives a headless Chromium browser to verify WebGL mounting and terminal interactions.
   - **CI/CD:** GitHub Actions triggers on every push, runs tests, builds the Astro Cloudflare output, and deploys directly to Cloudflare Pages globally.

8. **Zero-Knowledge Cryptography (Phase 8):**
   - A dedicated `ZKVault.tsx` executes mathematically rigorous Groth16 proofs natively in the browser via `snarkjs` and Circom. This guarantees a locked section of the portfolio cannot be brute-forced or intercepted.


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

---
## Phase 12: Robust WebGL Stability and Cinematic Auto-Tour (Latest Updates)
- **Zero-Dependency Fallback Materials:** Stripped texture-loading from the core Suspense boundaries to permanently prevent WebGL engine crashes. All 3D nodes now gracefully degrade to solid-colored Procedural Materials if media assets are missing, guaranteeing that the AI Avatar and Physics Swarm will always render flawlessly.
- **Vite HMR Media Streaming Compatibility:** Removed cache-busting query strings from local `.mp4` paths, preventing the Vite Development Server from intercepting raw video streams as modules, allowing seamless hover-to-play `useVideoTexture` loading.
- **Cinematic Auto-Tour Subsystem:** Implemented a robust `?cinematic=true` controller in `CameraController.tsx` which executes an automated, 25-second, 3-phase GSAP timeline (Swarm Pan -> Avatar Zoom -> Matrix Pullback). This provides a perfectly smooth, headless environment for Playwright to record the final cinematic showcase videos without relying on flaky simulated pointer inputs.
- **Headless WebGL Rendering Pipeline:** Explicitly hardened the Playwright Chromium launch configuration in `record_showcase.ts` with `--use-gl=egl` and `--use-angle=swiftshader`. This strictly forces WebGL context initialization in headless WSL/CI environments, guaranteeing that the recorded video contains the actual 3D `<Canvas>` rather than a blank layer.
