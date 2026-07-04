import re

file_path = "src/config/portfolio.config.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

new_certs = """  certificationGraph: [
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
  ],"""

content = re.sub(
    r'  certificationGraph:\s*\[.*?\],\s*experienceTimeline:',
    new_certs + '\n\n  experienceTimeline:',
    content,
    flags=re.DOTALL
)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Certifications updated successfully.")
