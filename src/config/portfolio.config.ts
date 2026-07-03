export const PORTFOLIO_CONFIG = {
  globalMetadata: {
    siteName: "Vikas | AI-Augmented Systems Engineer",
    seoDescription: "Top 1% competitive programmer specializing in C++20 HFT, Rust zkML, and Python AI Swarms.",
    ogImage: "/assets/og-image.webp"
  },
  personalProfile: {
    name: "Vikas Tiwari",
    titles: ["Software Architect", "Director of Engineering", "AI Systems Expert"],
    bio: [
      "I am an Elite Software Architect specializing in designing and deploying massively scalable, highly available enterprise architectures.",
      "With a decade of hands-on experience, I bridge the gap between traditional enterprise systems, bleeding-edge Web3 protocols, and autonomous AI agents.",
      "My mission is to architect systems that are robust, highly performant, and future-proof."
    ],
    contact: {
      email: "your.email@example.com",
      github: "https://github.com/vikastiwari/",
      linkedin: "https://linkedin.com/in/yourprofile"
    },
    title: "Software Architect & Engineering Leader",
    email: "vikas@example.com",
    summary: "Accomplished technology executive and Principal Architect with a decade of experience engineering mission-critical, ultra-low-latency systems. Proven expertise in leading cross-functional teams to deliver scalable enterprise solutions across HFT, advanced AI Swarms, and Web3 infrastructures."
  },
  resumeData: {
    name: "Vikas Tiwari",
    title: "Software Architect & Engineering Leader",
    email: "vikas@example.com",
    summary: "Accomplished technology executive and Software Architect with a decade of experience engineering mission-critical, ultra-low-latency systems. Proven expertise in leading cross-functional teams to deliver scalable enterprise solutions across HFT, advanced AI Swarms, and Web3 infrastructures."
  },
  themeEngine: [
    {
      id: "cyberpunk",
      name: "Neon Grid",
      tokens: {
        primary: "#00ff9f",
        background: "#0b0c10",
        surface: "#1f2833",
        accent: "#f50057"
      }
    },
    {
      id: "minimalist",
      name: "Enterprise Light",
      tokens: {
        primary: "#2563eb",
        background: "#ffffff",
        surface: "#f1f5f9",
        accent: "#0f172a"
      }
    },
    {
      id: "matrix",
      name: "Matrix Hacker",
      tokens: {
        primary: "#00ff00",
        background: "#000000",
        surface: "#111111",
        accent: "#ffffff"
      }
    },
    {
      id: "deepspace",
      name: "Deep Space",
      tokens: {
        primary: "#00d2ff",
        background: "#030014",
        surface: "#0a0a2a",
        accent: "#ff007f"
      }
    }
  ],
  certificationGraph: [
    {
      id: "cert_aws_ml",
      title: "AWS Certified Machine Learning – Specialty",
      issuer: "Amazon Web Services",
      date: "2025-10-12",
      tags: ["Cloud", "AI", "Infrastructure"]
    },
    {
      id: "cert_princeton_algos",
      title: "Algorithms, Part I & II",
      issuer: "Princeton University",
      date: "2024-05-10",
      tags: ["Algorithms", "Data Structures"]
    },
    {
      id: "cert_deeplearning",
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2023-11-20",
      tags: ["AI", "Neural Networks"]
    },
    {
      id: "cert_imperial_math",
      title: "Mathematics for Machine Learning",
      issuer: "Imperial College London",
      date: "2023-08-15",
      tags: ["AI", "Math"]
    },
    {
      id: "cert_meta_db",
      title: "Meta Database Engineer",
      issuer: "Meta",
      date: "2023-12-01",
      tags: ["Database", "Infrastructure"]
    },
    {
      id: "cert_duke_mlops",
      title: "MLOps Specialization",
      issuer: "Duke University",
      date: "2024-02-15",
      tags: ["AI", "MLOps"]
    },
    {
      id: "cert_scwcd",
      title: "SCWCD (100% Score)",
      issuer: "Sun Microsystems",
      date: "Legacy",
      tags: ["Java", "Enterprise", "Perfect Score"]
    },
    {
      id: "cert_scjp",
      title: "SCJP (90% Score)",
      issuer: "Sun Microsystems",
      date: "Legacy",
      tags: ["Java", "Core", "Foundations"]
    },
    {
      id: "cert_gate",
      title: "GATE 2010 (97.72 Percentile)",
      issuer: "Govt. of India",
      date: "2010",
      tags: ["Top 1%", "Computer Science"]
    },
    {
      id: "cert_tcs_ilp",
      title: "TCS ILP Topper",
      issuer: "Tata Consultancy Services",
      date: "Legacy",
      tags: ["Top 1%", "Corporate Training"]
    }
    // Note: Plus 37 additional verified Coursera certifications in AI/ML & Systems.
  ],
  experienceTimeline: [
    {
      id: "exp_agnity",
      role: "Technical Lead",
      company: "Agnity Inc",
      description: "Implemented complex Diameter SH interfaces (3GPP Specification #: 29.329) for Communication Application Servers, enabling essential service provider network functions for global telecommunications."
    },
    {
      id: "exp_phenom",
      role: "Product Development Engineer II",
      company: "Phenom People / Microsoft",
      description: "Optimized the Microsoft Careers platform by diagnosing JVM heap dumps, stack traces, and resolving MongoDB performance bottlenecks to handle peak summer applicant loads."
    },
    {
      id: "exp_citi",
      role: "Enterprise Systems Engineer",
      company: "Citi Bank",
      description: "Engineered high-throughput architecture for Citi Risk Commercial. Seamlessly handled transaction and risk processing for millions of clients, establishing a foundation capable of Web3 mainnet scale."
    },
    {
      id: "exp_morgan_stanley",
      role: "Infrastructure Engineer",
      company: "Morgan Stanley",
      description: "Developed and optimized mission-critical enterprise infrastructure, ensuring absolute reliability for legacy financial systems."
    },
    {
      id: "exp_passport_seva",
      role: "Core Developer",
      company: "Passport Seva Project (Govt. of India)",
      description: "Contributed to massive-scale, highly secure digital infrastructure for the Government of India."
    },
    {
      id: "exp_panasonic",
      role: "Software Developer",
      company: "Panasonic",
      description: "Delivered scalable enterprise software solutions and hardware-software integrations."
    }
  ],
  projectMatrix: [
    {
      id: "proj_depin",
      title: "DePIN-Agent-Economy",
      status: "Production",
      techStack: ["Rust", "Solidity", "Arbitrum Stylus", "zkML"],
      architectureSummary: "Architected a decentralized physical infrastructure network integrating zkML verification. Led the engineering effort to achieve sub-150ms verification times for enterprise blockchain solutions.",
      media: { fallback: "/assets/projects/depin.jpg" }
    },
    {
      id: "proj_hft",
      title: "ultra-low-latency-hft-engine",
      status: "Production",
      techStack: ["C++20", "DPDK", "TensorRT", "Lock-free SPSC"],
      architectureSummary: "Directed the development of a zero-copy High-Frequency Trading execution engine. Designed lock-free structures leveraging kernel-bypass networking to deliver microsecond-scale latency.",
      media: { fallback: "/assets/projects/hft.jpg" }
    },
    {
      id: "proj_hybrid_hft",
      title: "hybrid-ai-hft-engine & drl-stock-trading-app",
      status: "Production",
      techStack: ["Rust", "Java 22", "Python", "Aeron IPC"],
      architectureSummary: "Spearheaded an enterprise-grade stock trading platform utilizing Deep Reinforcement Learning. Implemented a robust Rust/Aeron IPC backbone to ensure resilient, real-time market data processing.",
      media: { fallback: "/assets/projects/hybrid_hft.jpg" }
    },
    {
      id: "proj_swarm",
      title: "enterprise-agent-swarm",
      status: "Production",
      techStack: ["Java 21", "Spring AI", "Virtual Threads"],
      architectureSummary: "Engineered a highly concurrent, multi-agent microservice architecture. Delivered a scalable, self-healing communication graph and advanced RAG pipelines for fortune-500 enterprise deployment.",
      media: { fallback: "/assets/projects/swarm.jpg" }
    },
    {
      id: "proj_job_apply",
      title: "multi-agent-job-apply-eu",
      status: "Production",
      techStack: ["Python", "CrewAI", "Selenium"],
      architectureSummary: "Designed an autonomous AI swarm framework to streamline human resource acquisition and compliance screening, optimizing enterprise recruitment pipelines.",
      media: { fallback: "/assets/projects/job_apply.jpg" }
    },
    {
      id: "proj_dashboard",
      title: "ai-studio-dashboard",
      status: "Production",
      techStack: ["React", "Vite", "Zustand", "LangGraph"],
      architectureSummary: "Built an executive visualization dashboard for monitoring complex AI state machines. Focused on real-time observability and robust UX engineering.",
      media: { fallback: "/assets/projects/dashboard.jpg" }
    },

    {
      id: "proj_parkour",
      title: "Humanoid Parkour- apex",
      status: "WIP",
      techStack: ["C++", "Reinforcement Learning", "Physics Engine"],
      architectureSummary: "Leading research and development in physical simulation, training humanoid models using advanced Deep Reinforcement Learning.",
      media: { fallback: "/assets/projects/parkour.jpg" }
    },
    {
      id: "proj_portfolio",
      title: "elite-dev-portfolio",
      status: "Production",
      techStack: ["Astro", "React Three Fiber", "Tailwind"],
      architectureSummary: "A comprehensive digital presentation of a decade-long software engineering career. Features config-driven content and a robust WebGL-powered infrastructure.",
      media: { fallback: "/assets/projects/elite_dev_portfolio.jpg", video: "/assets/projects/elite_dev_portfolio.mp4" }
    },
    {
      id: "proj_ats_ares",
      title: "ats-ares-swap-engine",
      status: "Production",
      techStack: ["Java", "Financial Engineering", "Trading"],
      architectureSummary: "Developed the Automated Reset, Rebalance, and Roll Engine for Swaps (ATS ARES) to close EOD positions and rebook trades seamlessly for institutional clients.",
      media: { fallback: "/assets/projects/dashboard.jpg" }
    },
    {
      id: "proj_gameloft",
      title: "ball-breaker-physics",
      status: "Production",
      techStack: ["Java Swing", "Physics Engine", "Game Dev"],
      architectureSummary: "Engineered a robust physics-based 2D game from scratch. The architectural design and performance optimizations directly resulted in an engineering job offer from Gameloft.",
      media: { fallback: "/assets/projects/parkour.jpg" }
    }
  ],
  skills: [
    { id: "cpp", name: "C++20", category: "Language" },
    { id: "rust", name: "Rust", category: "Language" },
    { id: "python", name: "Python", category: "Language" },
    { id: "java", name: "Java 21/22", category: "Language" },
    { id: "hft", name: "High-Frequency Trading", category: "Domain" },
    { id: "zkml", name: "zkML", category: "Domain" },
    { id: "ai_swarm", name: "AI Swarms", category: "Domain" },
    { id: "react", name: "React 19", category: "Frontend" },
    { id: "threejs", name: "WebGPU / Three.js", category: "Frontend" },
    { id: "astro", name: "Astro", category: "Frontend" }
  ]
};
