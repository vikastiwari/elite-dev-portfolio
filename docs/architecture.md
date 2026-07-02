# Elite Dev Portfolio Architecture

## Overview
This repository serves as a cutting-edge interactive portfolio designed to showcase deep technical expertise in AI-Augmented Systems, Web3, and Low-Latency engineering. It diverges from standard portfolios by utilizing modern frontend technologies (WebGL, WebGPU) and AI integrations to create an immersive, cinematic experience.

## Tech Stack
*   **Framework:** Astro 7 (Static Site Generation with Island Architecture)
*   **UI Library:** React 19
*   **3D Rendering:** React Three Fiber (R3F) & Three.js
*   **Compute Shaders:** WebGPU (TSL) for the GitHub Globe particle system (1M particles)
*   **State Management:** Zustand (for global theme, hacker mode, and layout state)
*   **Testing:** Vitest (Unit) & Playwright (E2E)
*   **Styling:** TailwindCSS with dynamic CSS variable injection

## Core Modules

### 1. The Neural Link (Cinematic Loader)
`CinematicLoader.tsx` creates an immersive initial loading sequence that waits for WebGL assets to fully download via `@react-three/drei`'s `useProgress`. It ensures a seamless entry into the portfolio while establishing the cyber-aesthetic.

### 2. Autonomous WebGPU Particles (GitHubGlobe.tsx)
Instead of static images, the GitHub visualization leverages a **WebGPU Compute Shader** written in TSL (Three.js Shading Language). It processes 1,000,000 particles in real-time at 60fps, oscillating their positions to simulate live code commits without bottlenecking the main CPU thread.

### 3. Agentic 3D Core (AIAvatarCore.tsx)
The AI Assistant is physically represented by a 3D humanoid avatar (`RobotExpressive.glb`). The mesh is heavily customized at runtime using R3F:
*   Materials are cloned and converted into a holographic cyan representation.
*   The Head and Neck bones dynamically track the user's cursor.
*   The avatar nods procedurally based on live audio frequencies (`audioEngine.ts`).

### 4. Interactive Hacker Terminal (HackerTerminal.tsx)
Pressing `CTRL+~` or clicking "AI ASSISTANT" triggers a full-screen, functional terminal powered by `xterm.js`. This terminal isn't just a gimmick; it provides interactive access to the portfolio's state, allowing users to switch themes, view project details, or interact with a mock AI command line interface.

## Performance Optimization
*   **Island Architecture:** Heavy React components (`HackerTerminal`, `OrbitalCanvas`) are isolated as Astro Islands using `client:only="react"`. The rest of the site is static HTML.
*   **Instanced Meshes:** 1M particles on the globe are rendered using a single `InstancedMesh`.
*   **Zero-Dependency Audio:** `audioEngine.ts` uses native Web Audio APIs without heavy external libraries.
