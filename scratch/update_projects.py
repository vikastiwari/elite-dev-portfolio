import re

file_path = "src/config/portfolio.config.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

new_projects = """  projectMatrix: [
    {
      id: "proj_depin",
      title: "DePIN-Agent-Economy",
      status: "Production",
      techStack: ["Rust", "Solidity", "Arbitrum Stylus", "zkML", "Smart Contracts"],
      architectureSummary: "Architected a decentralized physical infrastructure network integrating zero-knowledge machine learning (zkML) verification. Led the engineering effort to achieve sub-150ms verification times for enterprise blockchain solutions.",
      media: { fallback: "/assets/projects/depin.jpg" },
      githubUrl: "https://github.com/vikastiwari/DePIN-Agent-Economy"
    },
    {
      id: "proj_hft",
      title: "ultra-low-latency-hft-engine",
      status: "Production",
      techStack: ["C++20", "DPDK", "TensorRT", "Lock-free SPSC", "Kernel-Bypass"],
      architectureSummary: "Directed the development of a zero-copy High-Frequency Trading execution engine. Designed lock-free structures leveraging DPDK kernel-bypass networking to deliver absolute deterministic microsecond-scale latency.",
      media: { fallback: "/assets/projects/hft.jpg" },
      githubUrl: "https://github.com/vikastiwari/ultra-low-latency-hft-engine"
    },
    {
      id: "proj_hybrid_hft",
      title: "hybrid-ai-hft-engine & drl-stock-trading-app",
      status: "Production",
      techStack: ["Rust", "Java 22", "Python", "Aeron IPC", "Deep RL"],
      architectureSummary: "Spearheaded an enterprise-grade stock trading platform utilizing Deep Reinforcement Learning. Implemented a robust Rust and Aeron IPC backbone to ensure resilient, real-time market data processing.",
      media: { fallback: "/assets/projects/hybrid_hft.jpg" },
      githubUrl: "https://github.com/vikastiwari/hybrid-ai-hft-engine"
    },
    {
      id: "proj_swarm",
      title: "enterprise-agent-swarm",
      status: "Production",
      techStack: ["Java 21", "Spring AI", "Virtual Threads", "LangGraph"],
      architectureSummary: "Engineered a highly concurrent, multi-agent microservice architecture utilizing Java 21 Virtual Threads. Delivered a scalable, self-healing communication graph and advanced RAG pipelines for fortune-500 deployment.",
      media: { fallback: "/assets/projects/swarm.jpg" },
      githubUrl: "https://github.com/vikastiwari/enterprise-agent-swarm"
    },
    {
      id: "proj_job_apply",
      title: "multi-agent-job-apply-eu",
      status: "Production",
      techStack: ["Python", "CrewAI", "Selenium", "LLMs"],
      architectureSummary: "Designed an autonomous AI swarm framework to streamline human resource acquisition and compliance screening, autonomously navigating complex UI states to optimize enterprise recruitment pipelines.",
      media: { fallback: "/assets/projects/job_apply.jpg" },
      githubUrl: "https://github.com/vikastiwari/multi-agent-job-apply-eu"
    },
    {
      id: "proj_dashboard",
      title: "ai-studio-dashboard",
      status: "Production",
      techStack: ["React 19", "Vite", "Zustand", "WebGPU"],
      architectureSummary: "Built an executive visualization dashboard for monitoring complex AI state machines. Focused on real-time observability, WebGL hardware acceleration, and robust UX engineering.",
      media: { fallback: "/assets/projects/dashboard.jpg" },
      githubUrl: "https://github.com/vikastiwari/ai-studio-dashboard"
    },
    {
      id: "proj_parkour",
      title: "Humanoid Parkour- apex",
      status: "WIP",
      techStack: ["C++", "Reinforcement Learning", "Physics Simulation", "MuJoCo"],
      architectureSummary: "Leading research and development in physical simulation, training humanoid robotics models to perform complex locomotion utilizing advanced Deep Reinforcement Learning.",
      media: { fallback: "/assets/projects/parkour.jpg" },
      githubUrl: "https://github.com/vikastiwari/Humanoid-Parkour"
    },
    {
      id: "proj_portfolio",
      title: "elite-dev-portfolio",
      status: "Production",
      techStack: ["Astro", "React Three Fiber", "Tailwind", "WebGL"],
      architectureSummary: "A comprehensive digital presentation of a decade-long software engineering career. Features highly optimized config-driven content and a robust WebGL-powered infrastructure.",
      media: { fallback: "/assets/projects/elite_dev_portfolio.jpg", video: "/assets/projects/elite_dev_portfolio.mp4" },
      githubUrl: "https://github.com/vikastiwari/elite-dev-portfolio"
    },
    {
      id: "proj_ats_ares",
      title: "ats-ares-swap-engine",
      status: "Production",
      techStack: ["Java 8", "Financial Engineering", "Distributed Systems"],
      architectureSummary: "Developed the Automated Reset, Rebalance, and Roll Engine for Swaps (ATS ARES) to close EOD positions and rebook trades seamlessly for institutional banking clients.",
      media: { fallback: "/assets/projects/dashboard.jpg" }
      // Proprietary: No githubUrl
    },
    {
      id: "proj_gameloft",
      title: "ball-breaker-physics",
      status: "Production",
      techStack: ["Java Swing", "Custom Physics Engine", "Game Dev"],
      architectureSummary: "Engineered a robust physics-based 2D game from scratch. The architectural design and rendering optimizations directly resulted in an engineering job offer from Gameloft.",
      media: { fallback: "/assets/projects/parkour.jpg" }
      // Proprietary: No githubUrl
    }
  ],"""

content = re.sub(
    r'  projectMatrix:\s*\[.*?\],\s*skills:',
    new_projects + '\n  skills:',
    content,
    flags=re.DOTALL
)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Project matrix updated successfully.")
