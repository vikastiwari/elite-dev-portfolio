import re

file_path = "src/config/portfolio.config.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

new_experience = """  experienceTimeline: [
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
  ],"""

# Replace the existing experienceTimeline
content = re.sub(
    r'  experienceTimeline:\s*\[.*?\]\s*,',
    new_experience,
    content,
    flags=re.DOTALL
)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Successfully updated experience timeline.")
