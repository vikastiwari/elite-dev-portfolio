# Elite Dev Portfolio

[![Build Status](https://img.shields.io/github/actions/workflow/status/vikas-elite/elite-dev-portfolio/ci.yml?branch=main)](https://github.com/vikas-elite/elite-dev-portfolio/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tech Stack](https://img.shields.io/badge/Stack-Astro_7_%7C_React_19_%7C_WebGPU-blue)](#tech-stack)

A state-of-the-art interactive portfolio showcasing elite software engineering capabilities. Built for Senior Full Stack Engineers and AI Architects, this portfolio utilizes a bleeding-edge tech stack to create an immersive, cinematic 3D experience.

## ✨ Features
*   **WebGPU Compute Shaders:** A 1-million particle GitHub contribution globe rendered at 60fps using TSL (Three.js Shading Language).
*   **Agentic 3D Core:** An audio-reactive, cursor-tracking humanoid AI Avatar that visually syncs with real-time Swarm processing states.
*   **Live Autonomous Swarm Terminal:** Press `CTRL+~` to access a fully functional xterm.js terminal directly wired to a Python AI Agent Swarm backend (CEO and Researcher agents) for live interaction.
*   **Zero-Knowledge Proof Vault:** A cryptographic showcase proving identity ownership via snarkjs.
*   **Theme Engine:** Dynamic CSS variable injection supporting multiple themes (Cyberpunk, Matrix, Enterprise Light, Deep Space).
*   **Hover-to-Play Video Textures:** 3D project nodes that dynamically fetch and silently autoplay project demonstration videos upon hover, and expand into an audio-enabled React portal modal upon click.
*   **Island Architecture:** Built on Astro 7 to ensure only interactive components load JavaScript, achieving perfect Lighthouse scores.

## 🚀 Tech Stack
*   **Core:** Astro 7, React 19
*   **3D Rendering:** React Three Fiber, Three.js, WebGPU, TSL
*   **State Management:** Zustand
*   **Testing:** Vitest (Unit), Playwright (E2E)
*   **Styling:** TailwindCSS

## 📦 Local Setup

1. **Prerequisites**
   - Node.js v22.12.0 or higher
   - npm or pnpm

2. **Installation**
   ```bash
   git clone https://github.com/vikas-elite/elite-dev-portfolio.git
   cd elite-dev-portfolio
   npm install
   ```

3. **Development**
   ```bash
   npm run dev
   ```
   Open `http://localhost:4321` in your browser.

4. **Testing**
   ```bash
   npm run test        # Run unit tests
   npm run test:e2e    # Run Playwright E2E tests
   ```

## 📚 Architecture Documentation
For a deep dive into the architectural decisions and WebGL rendering pipeline, please see [docs/architecture.md](./docs/architecture.md).

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## Phase 11: Automated AI Cinematographer & CDN Pipeline
Implemented a Playwright + Python pipeline (`scripts/generate_showcase.sh`) to automate UI video capturing, TTS voiceover generation, FFmpeg muxing, and deployment to a free GitHub Pages CDN repository (`elite-dev-cdn`). This pipeline seamlessly updates `portfolio.config.ts` with the live CDN video URL.
Refined the video pipeline to automatically push to GitHub and explicitly close Playwright contexts to guarantee full-length video flushing without corruption.

---
## Phase 12: Robust WebGL Stability and Cinematic Auto-Tour
- **Zero-Dependency Asynchronous MediaMaterial:** Completely stripped `useVideoTexture` and `<Suspense>` boundaries to prevent WebGL engine crashes and infinite React deadlocks caused by strict browser autoplay policies. Engineered a bulletproof asynchronous `MediaMaterial` that manually loads videos and `.jpg` fallbacks in the background without ever throwing an error.
- **Cinematic Auto-Tour Subsystem:** Implemented a robust `?cinematic=true` controller in `CameraController.tsx` which executes an automated, 25-second, 3-phase GSAP timeline for stable, headless Playwright video recording.
- **Hardware-Accelerated Headless Recording:** The automated Playwright pipeline has been hardened with native Linux/WSL overrides (`--use-gl=swiftshader`), but we discovered a fundamental limitation where Playwright crashes when parsing WebGPU Compute Shaders (used by the GitHub Globe) in headless mode. To achieve true 3D recording, the cinematic generator must be run on a host machine with native GPU acceleration (e.g., Windows Host).
