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
      email: "vikas.tiwari88@gmail.com",
      github: "https://github.com/vikastiwari/",
      linkedin: "https://www.linkedin.com/in/vikas-tiwari-859403374/"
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
    // --- AI, ML & Data Science ---
    { id: "c_dl", title: "Deep Learning Specialization", issuer: "DeepLearning.AI", tags: ["Neural Networks", "PyTorch", "CNN/RNN"] },
    { id: "c_rl", title: "Reinforcement Learning", issuer: "Multiple Partners", tags: ["MDP", "Q-Learning", "Policy Gradients"] },
    { id: "c_math_ml", title: "Mathematics for Machine Learning", issuer: "Imperial College London", tags: ["Linear Algebra", "PCA", "Multivariate Calculus"] },
    { id: "c_nlp", title: "Natural Language Processing", issuer: "DeepLearning.AI", tags: ["Transformers", "Attention", "Sequence Models"] },
    { id: "c_ml_alberta", title: "Machine Learning: Algorithms in the Real World", issuer: "Alberta Machine Intelligence Institute", tags: ["Predictive Modeling", "Heuristics", "Optimization"] },
    { id: "c_ml_uw", title: "Machine Learning", issuer: "University of Washington", tags: ["Regression", "Clustering", "Classification"] },
    { id: "c_tf2", title: "TensorFlow 2", issuer: "Imperial College London", tags: ["TensorFlow", "Keras", "Model Deployment"] },
    { id: "c_ibm_ml", title: "IBM Machine Learning", issuer: "IBM", tags: ["Scikit-Learn", "Ensemble Methods", "Time Series"] },
    { id: "c_ms_ai_ml", title: "MS AI and ML Engineering", issuer: "Microsoft", tags: ["Azure ML", "Computer Vision", "Cognitive Services"] },
    { id: "c_google_ai_pro", title: "Google AI Professional", issuer: "Google", tags: ["AI Architecture", "Ethics", "Production ML"] },
    { id: "c_google_ai_ess", title: "Google AI Essentials", issuer: "Google", tags: ["AI Prompting", "Workflow Automation"] },

    // --- Generative AI & LLMs ---
    { id: "c_genai_ldr", title: "Generative AI Leader", issuer: "Google", tags: ["GenAI Strategy", "AI Governance"] },
    { id: "c_genai_bedrock", title: "AWS GenAI & AI Agents with Amazon Bedrock", issuer: "AWS", tags: ["Amazon Bedrock", "Agentic Workflows", "RAG"] },
    { id: "c_ms_genai", title: "MS Generative AI", issuer: "Microsoft", tags: ["OpenAI API", "Prompt Engineering"] },
    { id: "c_ms_agents", title: "MS AI Agents", issuer: "Microsoft", tags: ["Multi-Agent Systems", "Semantic Kernel"] },
    { id: "c_ibm_genai_swe", title: "Generative AI for Software Developers", issuer: "IBM", tags: ["Copilot", "Code Generation", "CI/CD AI"] },
    { id: "c_ibm_genai_de", title: "Generative AI for Data Engineers", issuer: "IBM", tags: ["Data Pipelines", "Vector Databases"] },
    { id: "c_ibm_genai_ds", title: "Generative AI for Data Scientists", issuer: "IBM", tags: ["LLM Fine-Tuning", "LangChain"] },
    { id: "c_ibm_genai_da", title: "Generative AI for Data Analysts", issuer: "IBM", tags: ["Data Visualization", "SQL-Agents"] },
    { id: "c_ibm_genai_sec", title: "Generative AI for Cybersecurity", issuer: "IBM", tags: ["Threat Detection", "Adversarial AI"] },
    { id: "c_ibm_genai_fun", title: "Generative AI Fundamentals", issuer: "IBM", tags: ["Foundation Models", "Transformers"] },
    { id: "c_agentic_ldr", title: "Agentic AI and AI Agents for Leaders", issuer: "Multiple Partners", tags: ["Autonomous Agents", "CrewAI"] },
    { id: "c_genai_design", title: "Generative AI as a Learning Design Partner", issuer: "Multiple Partners", tags: ["Instructional AI", "Prompting"] },

    // --- Cloud & MLOps ---
    { id: "c_aws_sa", title: "Principal AI & Systems Architect", issuer: "AWS", tags: ["Cloud Infrastructure", "System Design"] },
    { id: "c_aws_tc", title: "AWS Cloud Technology Consultant", issuer: "AWS", tags: ["Cloud Migration", "Cost Optimization"] },
    { id: "c_aws_ml", title: "AWS Certified Machine Learning – Specialty", issuer: "AWS", tags: ["SageMaker", "Data Engineering", "MLOps"] },
    { id: "c_gcp_ml_eng", title: "Preparing for Google Cloud Cert: ML Engineer", issuer: "Google Cloud", tags: ["Vertex AI", "TensorFlow on GCP"] },
    { id: "c_gcp_ml", title: "Machine Learning on Google Cloud", issuer: "Google Cloud", tags: ["BigQuery ML", "AutoML"] },
    { id: "c_gcp_adv_ml", title: "Advance ML on GCP", issuer: "Google Cloud", tags: ["Distributed Training", "Kubeflow"] },
    { id: "c_duke_mlops", title: "MLOps Specialization", issuer: "Duke University", tags: ["CI/CD for ML", "Model Drift", "Docker/K8s"] },
    { id: "c_duke_cloud", title: "Building Cloud Computing Solutions at Scale", issuer: "Duke University", tags: ["Microservices", "Serverless", "Scaling"] },

    // --- Core Systems, Architecture & Web3 ---
    { id: "c_meta_db", title: "Meta Database Engineer", issuer: "Meta", tags: ["PostgreSQL", "Data Modeling", "SQL"] },
    { id: "c_meta_fe", title: "Meta Front-End Developer", issuer: "Meta", tags: ["React", "UI/UX", "JavaScript"] },
    { id: "c_meta_rn", title: "React Native", issuer: "Meta", tags: ["Mobile Dev", "Cross-Platform"] },
    { id: "c_ucsd_dsa", title: "Data Structures and Algorithms", issuer: "UC San Diego", tags: ["Dynamic Programming", "Graph Theory", "Algorithmic Complexity"] },
    { id: "c_alberta_arch", title: "Software Design and Architecture", issuer: "University of Alberta", tags: ["Design Patterns", "SOLID", "System Arch"] },
    { id: "c_duke_oop", title: "Object Oriented Programming in Java", issuer: "Duke University & UCSD", tags: ["OOP", "Java", "Data Abstraction"] },
    { id: "c_suny_web3", title: "Blockchain", issuer: "SUNY", tags: ["Smart Contracts", "Cryptography", "Consensus"] },
    
    // --- Uncertified Advanced Learning ---
    { id: "c_algo_princeton", title: "Algorithms (Part I, Part II & Analysis)", issuer: "Princeton University", tags: ["Advanced Heuristics", "Search Trees", "Sorting"] },

    // --- Legacy & Honors ---
    { id: "c_scwcd", title: "SCWCD (100% Score)", issuer: "Sun Microsystems", tags: ["Java EE", "Servlets", "JSP"] },
    { id: "c_scjp", title: "SCJP (90% Score)", issuer: "Sun Microsystems", tags: ["Java SE", "Concurrency", "JVM"] },
    { id: "c_gate", title: "GATE 2010 (97.72 Percentile)", issuer: "Govt. of India", tags: ["Computer Science", "Top 2.2%"] },
    { id: "c_tcs_ilp", title: "TCS ILP Topper", issuer: "Tata Consultancy Services", tags: ["Enterprise Training", "Excellence"] }
  ],

  experienceTimeline: [
    {
      id: "exp_sabbatical",
      role: "Principal AI Researcher & Systems Architect",
      company: "Independent Sabbatical",
      description: "Executed a deliberate, self-funded career sabbatical to pivot entirely from enterprise systems to the frontier of Machine Learning, zero-knowledge cryptography, and Agentic AI. Architected 7+ production-grade decentralized networks and zero-copy HFT engines."
    },
    {
      id: "exp_agnity",
      role: "Technical Lead",
      company: "Agnity Global Inc.",
      description: "Spearheaded architectural integration of intelligent business communication infrastructure. Independently engineered the Diameter SH interface (3GPP: 29.329), ensuring strict compliance with global telecommunications routing standards."
    },
    {
      id: "exp_phenom",
      role: "Product Development Engineer II",
      company: "Phenom People / Microsoft",
      description: "Architected critical performance optimizations for the Microsoft Careers platform. Conducted deep diagnostic analysis on JVM Heap Dumps and Java Stack Traces, resolving severe latency bottlenecks during peak enterprise load."
    },
    {
      id: "exp_impressico",
      role: "Senior Software Engineer",
      company: "Impressico Business Solutions (Client: Panasonic)",
      description: "Engineered high-performance Spring Boot microservices for Panasonic's HDVC platform. Replaced standard JWT with mathematically verified Java Encryption Tokens (JET) and implemented Google Memcached to drastically reduce database read cycles."
    },
    {
      id: "exp_citi",
      role: "Senior Technical Consultant",
      company: "IRIS Software Inc. (Client: Citi Bank)",
      description: "Led end-to-end optimization of the Citi Risk Commercial (CRC) project, architecting infrastructure capable of handling millions of concurrent high-net-worth clients. Spearheaded enterprise migration to Java 1.8 and Spring 5."
    },
    {
      id: "exp_morgan_stanley",
      role: "Senior Java Developer",
      company: "Sapient Corporation (Client: Morgan Stanley)",
      description: "Developed mission-critical derivative contract systems (Swaps Trading Engine). Independently engineered the ATS ARES Automated Reset/Rebalance/Roll Engine to seamlessly rebook trades and optimize short-term financial gains for institutional clients."
    },
    {
      id: "exp_passport_seva",
      role: "Systems Engineer",
      company: "Tata Consultancy Services (Client: Govt. of India)",
      description: "Core systems developer for the Passport Seva Project, processing millions of citizen applications. Architected secure cross-platform networking utilities featuring TLS encryption and MAC binding."
    }
  ],

  projectMatrix: [
    {
      id: "proj_depin",
      title: "DePIN-Agent-Economy",
      status: "Production",
      techStack: ["Rust", "Solidity", "Arbitrum Stylus", "zkML", "Smart Contracts"],
      architectureSummary: "Architected a decentralized physical infrastructure network integrating zero-knowledge machine learning (zkML) verification. Led the engineering effort to achieve sub-150ms verification times for enterprise blockchain solutions.",
      media: { video: "/assets/projects/depin.mp4", fallback: "/assets/projects/depin.jpg" },
      githubUrl: "https://github.com/vikastiwari/DePIN-Agent-Economy"
    },
    {
      id: "proj_hft",
      title: "ultra-low-latency-hft-engine",
      status: "Production",
      techStack: ["C++20", "DPDK", "TensorRT", "Lock-free SPSC", "Kernel-Bypass"],
      architectureSummary: "Directed the development of a zero-copy High-Frequency Trading execution engine. Designed lock-free structures leveraging DPDK kernel-bypass networking to deliver absolute deterministic microsecond-scale latency.",
      media: { video: "/assets/projects/hft.mp4", fallback: "/assets/projects/hft.jpg" },
      githubUrl: "https://github.com/vikastiwari/ultra-low-latency-hft-engine"
    },
    {
      id: "proj_hybrid_hft",
      title: "hybrid-ai-hft-engine",
      status: "Production",
      techStack: ["Rust", "Java 22", "Python", "Aeron IPC", "Deep RL"],
      architectureSummary: "Spearheaded an enterprise-grade stock trading platform utilizing Deep Reinforcement Learning. Implemented a robust Rust and Aeron IPC backbone to ensure resilient, real-time market data processing.",
      media: { video: "/assets/projects/hybrid_hft.mp4", fallback: "/assets/projects/hybrid_hft.jpg" },
      githubUrl: "https://github.com/vikastiwari/hybrid-ai-hft-engine"
    },
    {
      id: "proj_swarm",
      title: "enterprise-agent-swarm",
      status: "Production",
      techStack: ["Java 21", "Spring AI", "Virtual Threads", "LangGraph"],
      architectureSummary: "Engineered a highly concurrent, multi-agent microservice architecture utilizing Java 21 Virtual Threads. Delivered a scalable, self-healing communication graph and advanced RAG pipelines for fortune-500 deployment.",
      media: { video: "/assets/projects/swarm.mp4", fallback: "/assets/projects/swarm.jpg" },
      githubUrl: "https://github.com/vikastiwari/enterprise-agent-swarm"
    },
    {
      id: "proj_job_apply",
      title: "multi-agent-job-apply-eu",
      status: "Production",
      techStack: ["Python", "CrewAI", "Selenium", "LLMs"],
      architectureSummary: "Designed an autonomous AI swarm framework to streamline human resource acquisition and compliance screening, autonomously navigating complex UI states to optimize enterprise recruitment pipelines.",
      media: { video: "/assets/projects/job_apply.mp4", fallback: "/assets/projects/job_apply.jpg" },
      githubUrl: "https://github.com/vikastiwari/multi-agent-job-apply-eu"
    },
    {
      id: "proj_dashboard",
      title: "ai-studio-dashboard",
      status: "Production",
      techStack: ["React 19", "Vite", "Zustand", "WebGPU"],
      architectureSummary: "Built an executive visualization dashboard for monitoring complex AI state machines. Focused on real-time observability, WebGL hardware acceleration, and robust UX engineering.",
      media: { video: "/assets/projects/dashboard.mp4", fallback: "/assets/projects/dashboard.jpg" },
      githubUrl: "https://github.com/vikastiwari/ai-studio-dashboard"
    },
    {
      id: "proj_parkour",
      title: "Humanoid Parkour- apex",
      status: "WIP",
      techStack: ["C++", "Reinforcement Learning", "Physics Simulation", "MuJoCo"],
      architectureSummary: "Leading research and development in physical simulation, training humanoid robotics models to perform complex locomotion utilizing advanced Deep Reinforcement Learning.",
      media: { video: "/assets/projects/humanoid_parkour.mp4", fallback: "/assets/projects/humanoid_parkour.jpg" },
      githubUrl: "https://github.com/vikastiwari/apex-humanoid-rl"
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
      media: { fallback: "/assets/projects/ats_ares.png" }
      // Proprietary: No githubUrl
    },
    {
      id: "proj_gameloft",
      title: "ball-breaker-physics",
      status: "Production",
      techStack: ["Java Swing", "Custom Physics Engine", "Game Dev"],
      architectureSummary: "Engineered a robust physics-based 2D game from scratch. The architectural design and rendering optimizations directly resulted in an engineering job offer from Gameloft.",
      media: { fallback: "/assets/projects/ball_breaker.png" }
      // Proprietary: No githubUrl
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
