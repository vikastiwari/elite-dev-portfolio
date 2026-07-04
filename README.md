# Elite Dev Portfolio 🚀

[![Build Status](https://img.shields.io/github/actions/workflow/status/vikas-elite/elite-dev-portfolio/ci.yml?branch=main)](https://github.com/vikas-elite/elite-dev-portfolio/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tech Stack](https://img.shields.io/badge/Stack-Astro_7_%7C_React_19_%7C_WebGPU-blue)](#-tech-stack)

A state-of-the-art interactive portfolio showcasing elite software engineering capabilities. Built for Senior Full Stack Engineers and AI Architects, this portfolio utilizes a bleeding-edge tech stack to create an immersive, cinematic 3D experience.

## 🚀 Live Demo

Witness the portfolio live in production on Vercel:
- **Primary:** [https://elite-dev-portfolio-beryl.vercel.app/](https://elite-dev-portfolio-beryl.vercel.app/)
- **Main Branch:** [https://elite-dev-portfolio-git-main-acme2262.vercel.app/](https://elite-dev-portfolio-git-main-acme2262.vercel.app/)
- **Latest Build:** [https://elite-dev-portfolio-ele3jhr8m-acme2262.vercel.app/](https://elite-dev-portfolio-ele3jhr8m-acme2262.vercel.app/)

## ✨ Core Features

*   **1M Commit Globe (WebGPU):** A staggering 1-million particle GitHub contribution globe rendered seamlessly at 60fps using TSL (Three.js Shading Language) and WebGPU Compute Shaders.
*   **Agentic 3D Core Avatar:** An audio-reactive, cursor-tracking humanoid AI Avatar that visually synchronizes with real-time Swarm processing states. The 3D model looks at your mouse and reacts dynamically.
*   **Live Autonomous Swarm Terminal:** Press <code>CTRL + ~</code> to drop down a fully functional `xterm.js` terminal. It is directly wired to a Python AI Agent Swarm backend (featuring CEO and Researcher agents) for live autonomous interactions.
*   **Theme Engine:** Dynamic CSS variable injection supporting multiple meticulously crafted themes:
    *   **Cyberpunk:** Neon pinks and blues.
    *   **Matrix:** Retro terminal greens.
    *   **Enterprise Light:** Clean, bright, and professional.
    *   **Deep Space:** Expansive, deep purples and starry blacks.
*   **Hover-to-Play Video Textures:** 3D project nodes that dynamically fetch and silently autoplay cinematic 4K demonstration videos upon hover. Click a node to expand it into an audio-enabled React portal modal.
*   **Sound Design & SFX:** High-fidelity UI sound effects trigger on hover, click, and terminal interactions, creating a deeply tactile web experience.
*   **Zero-Knowledge Proof Vault:** A cryptographic showcase proving identity ownership securely via `snarkjs`.
*   **Island Architecture:** Built on Astro 7 to ensure only interactive components load JavaScript. Delivers massive 3D scenes without sacrificing Lighthouse scores.

---

## 📽️ Integrated Projects

The portfolio integrates 8 cutting-edge projects via the interactive 3D nodes:
1.  **AI Studio Dashboard** (`ai-studio-dashboard`) - React Native cross-platform GenAI studio.
2.  **Web3 AI Agent Economy** (`Web3-AI-Agent-Economy`) - Autonomous crypto trading AI swarm.
3.  **HFT Engine** (`hybrid-ai-hft-engine`) - Ultra-low latency C++ trading.
4.  **Elite Portfolio** (`elite-dev-portfolio`) - This cinematic 3D resume.
5.  **Multi-Agent Job Apply** (`multi-agent-job-apply-eu`) - LLM-powered job application automation.
6.  **Humanoid Parkour** (`apex`) - Deep RL MuJoCo simulation for humanoid robotics.
7.  **DePIN Infrastructure** (`DePIN-Cloud-Infrastructure`) - Decentralized edge computing.
8.  **Enterprise Swarm** (`enterprise-agent-swarm`) - Distributed Ray-based multi-agent clusters.

---

## 🚀 Tech Stack

*   **Core Frame:** Astro 7
*   **UI Components:** React 19
*   **3D Rendering:** React Three Fiber (R3F), Three.js, WebGPU, TSL
*   **State Management:** Zustand
*   **Testing:** Vitest (Unit), Playwright (E2E)
*   **Styling:** TailwindCSS, Vanilla CSS Variables (Theme Engine)
*   **Terminal:** xterm.js

---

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

---

## 📚 Documentation

For a deep dive into the architecture, design, and roadmap, consult our detailed documentation:

*   [Architecture Overview](docs/ARCHITECTURE.md) - System design and data flow.
*   [Astro Integration Guide](docs/ASTRO_GUIDE.md) - Island architecture specifics.
*   [Components Reference](docs/COMPONENTS.md) - UI and 3D component breakdown.
*   [UI/UX Design Spec](docs/UI_UX_DESIGN.md) - Theming, sound design, and interaction rules.
*   [Detailed Roadmap](docs/DETAILED_ROADMAP.md) - Future features and enhancements.
*   [Known Bugs & Issues](docs/Bugs.md) - Tracker for unresolved technical debt.
*   [Communication Protocol](docs/COMMUNICATION.md) - How the terminal communicates with the Python backend.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
