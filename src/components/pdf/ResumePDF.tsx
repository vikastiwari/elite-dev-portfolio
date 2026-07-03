import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { PORTFOLIO_CONFIG } from '../../config/portfolio.config';

// ---------------------------------------------------------
// DEEP RESEARCH: ATS-OPTIMIZED SINGLE-COLUMN LAYOUT
// ---------------------------------------------------------
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    paddingTop: 35,
    paddingBottom: 30,
    paddingHorizontal: 40,
    fontFamily: 'Helvetica',
  },
  
  // --- Header ---
  headerBlock: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 2,
  },
  title: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#334155',
    textAlign: 'center',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  contact: {
    fontSize: 8,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 1.4,
  },
  
  // --- Sections ---
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 10,
    marginBottom: 6,
    backgroundColor: '#f1f5f9',
    paddingVertical: 3,
    paddingHorizontal: 5,
    textTransform: 'uppercase',
  },
  summary: {
    fontSize: 9,
    color: '#1e293b',
    lineHeight: 1.5,
    marginBottom: 6,
    paddingHorizontal: 5,
  },
  
  // --- Text Blocks & Bullets ---
  bulletPointRow: {
    flexDirection: 'row',
    marginBottom: 3,
    paddingHorizontal: 5,
  },
  bulletPointDot: {
    width: 10,
    fontSize: 9,
    color: '#334155',
  },
  bulletPointText: {
    flex: 1,
    fontSize: 9,
    color: '#1e293b',
    lineHeight: 1.4,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#0f172a',
  },

  // --- Experience Items ---
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 2,
    paddingHorizontal: 5,
  },
  jobTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  jobCompany: {
    fontSize: 10,
    fontStyle: 'italic',
    color: '#334155',
  },
  jobDate: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#0f172a',
  },

  // --- Footer ---
  footer: {
    position: 'absolute',
    bottom: 15,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 7,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 5,
  }
});

const Bullet = ({ children }) => (
  <View style={styles.bulletPointRow}>
    <Text style={styles.bulletPointDot}>•</Text>
    <Text style={styles.bulletPointText}>{children}</Text>
  </View>
);

export default function ResumePDF() {
  const { resumeData, certificationGraph } = PORTFOLIO_CONFIG;
  
  return (
    <Document>
      {/* PAGE 1 */}
      <Page size="A4" style={styles.page}>
        <View style={styles.headerBlock}>
          <Text style={styles.name}>{resumeData.name}</Text>
          <Text style={styles.title}>{resumeData.title}</Text>
          <Text style={styles.contact}>
            Ghaziabad, UP, India | vikas.tiwari88@gmail.com | LinkedIn: /in/vikas-tiwari-859403374/ | GitHub: /vikastiwari
          </Text>
          <Text style={styles.contact}>Visa Status: Requires Sponsorship (Targeting EU/UK)</Text>
        </View>

        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <Text style={styles.summary}>{resumeData.summary}</Text>

        <Text style={styles.sectionTitle}>Core Technical Competencies</Text>
        <Bullet><Text style={styles.boldText}>AI & Machine Learning:</Text> Deep Reinforcement Learning (PPO, D3QN, AlphaZero), Agentic Swarms (CrewAI, LangGraph), PyTorch, TensorFlow, Spring AI, RAG Pipelines, LLM Quantization (AWQ/GGUF).</Bullet>
        <Bullet><Text style={styles.boldText}>Systems & Low-Latency:</Text> C++20, Rust, Python, Java 21 (Project Panama, FFM API, Virtual Threads), Aeron IPC, LMAX Disruptor, DPDK Kernel-Bypass, TensorRT, High-Frequency Concurrency.</Bullet>
        <Bullet><Text style={styles.boldText}>Web3 & Cryptography:</Text> Zero-Knowledge Proofs (zkML, Artemis CP-SNARKs), Arbitrum Stylus (Rust/WASM), Solidity, EIP-7702 (Account Abstraction), Smart Contract Security.</Bullet>
        <Bullet><Text style={styles.boldText}>Architecture & Principles:</Text> Egoless Engineering, Distributed Systems, Microservices, Event-Driven Architecture, Algorithmic Trading Systems, Mechanical Sympathy.</Bullet>

        <Text style={styles.sectionTitle}>Professional Experience</Text>
        
        {/* SABBATICAL */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Principal AI Researcher & Systems Architect (Independent Sabbatical)</Text>
            <Text style={styles.jobDate}>06/2021 – Present</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 4 }]}>Self-Directed Technical Sabbatical</Text>
          <Text style={styles.summary}>Executed a deliberate, self-funded career sabbatical to pivot entirely from enterprise systems to the frontier of Machine Learning, zero-knowledge cryptography, and Agentic AI. Operated with extreme discipline and an ego-less engineering philosophy to transition from theoretical research to building end-to-end, production-grade applications.</Text>
          
          <Bullet><Text style={styles.boldText}>DePIN & zkML Architecture:</Text> Architected a Decentralized Physical Infrastructure Network (DePIN) utilizing Artemis CP-SNARKs and Spheroid BlockTrain off-chain inference, ensuring verifiable ML execution without compromising base-model weights.</Bullet>
          <Bullet><Text style={styles.boldText}>Ultra-Low-Latency HFT Engine:</Text> Engineered a zero-copy high-frequency trading (HFT) execution engine leveraging C++20 and DPDK kernel-bypass, achieving deterministic microsecond-scale latency.</Bullet>
          <Bullet><Text style={styles.boldText}>Deep Reinforcement Learning (DRL):</Text> Built and deployed a live hybrid-AI paper-trading platform utilizing Proximal Policy Optimization (PPO), Monte Carlo Tree Search (MCTS), and Aeron IPC, augmented by a Gemini-powered LLM sentiment engine.</Bullet>
          <Bullet><Text style={styles.boldText}>Enterprise Agentic Swarms:</Text> Designed a highly concurrent microservice architecture using Java 21 (Virtual Threads), Spring AI, CrewAI, and LangGraph for Fortune-500 scale deployment, optimizing RAG pipelines and LLM Quantization.</Bullet>
          <Bullet><Text style={styles.boldText}>Continuous Upskilling (37+ Coursera Specializations):</Text> Mastered the modern AI stack via elite programs including AWS Cloud Solutions Architect, DeepLearning.AI Deep Learning, IBM Generative AI, and Imperial College Mathematics for Machine Learning. (Full verified list available on vikas-orbital.dev).</Bullet>
        </View>

        {/* AGNITY */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Technical Lead</Text>
            <Text style={styles.jobDate}>03/2021 – 06/2021</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>Agnity Global Inc.</Text>
          <Bullet>Spearheaded the architectural integration of intelligent business communication infrastructure for global enterprise networks.</Bullet>
          <Bullet>Independently engineered and implemented the Diameter SH interface (3GPP Specification #: 29.329) within the Communication Application Server, ensuring strict compliance with global telecommunications routing standards.</Bullet>
        </View>

        <Text style={styles.footer}>Vikas Tiwari | Page 1 of 2</Text>
      </Page>

      {/* PAGE 2 */}
      <Page size="A4" style={styles.page}>
        
        {/* PHENOM PEOPLE */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Product Development Engineer II</Text>
            <Text style={styles.jobDate}>07/2020 – 10/2020</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>Phenom People / Microsoft</Text>
          <Bullet>Architected critical performance optimizations for the Microsoft Careers platform (Talent Experience Management system).</Bullet>
          <Bullet>Conducted deep diagnostic analysis on JVM Heap Dumps and Java Stack Traces, resolving severe latency bottlenecks during peak enterprise load periods.</Bullet>
          <Bullet>Optimized high-latency MongoDB queries, substantially reducing database load and improving end-user response times.</Bullet>
        </View>

        {/* IMPRESSICO */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Senior Software Engineer</Text>
            <Text style={styles.jobDate}>08/2018 – 07/2020</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>Impressico Business Solutions (Client: Panasonic & RivitTV)</Text>
          <Bullet><Text style={styles.boldText}>Panasonic HDVC:</Text> Engineered a high-performance Spring Boot/Hibernate microservice for User Management and Licensing of Panasonic’s High-Definition Video Conferencing platform.</Bullet>
          <Bullet><Text style={styles.boldText}>Security Architecture:</Text> Replaced standard JWT with highly secure Java Encryption Tokens (JET) leveraging Public-Private key cryptography, ensuring mathematically verified authenticity across all internal and external microservices.</Bullet>
          <Bullet><Text style={styles.boldText}>Data Caching:</Text> Implemented Google Memcached across all Panasonic HDVC APIs, drastically reducing database read cycles and improving token-verification latency.</Bullet>
          <Bullet><Text style={styles.boldText}>RivitTV:</Text> Designed highly scalable, multi-language database architectures and integrated automated marketing workflows via HubSpot and Python/Django pipelines.</Bullet>
        </View>

        {/* CITI */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Senior Technical Consultant</Text>
            <Text style={styles.jobDate}>08/2017 – 06/2018</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>IRIS Software Inc. (Client: Citi Bank)</Text>
          <Bullet>Led end-to-end optimization of the Citi Risk Commercial (CRC) project, architecting infrastructure capable of handling millions of concurrent high-net-worth clients across the India and Brazil markets.</Bullet>
          <Bullet>Spearheaded the complex enterprise migration to Java 1.8 and Spring 5, ensuring zero downtime for critical credit-risk assessment operations.</Bullet>
        </View>

        {/* MORGAN STANLEY */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Senior Java Developer</Text>
            <Text style={styles.jobDate}>12/2014 – 01/2017</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>Sapient Corporation (Client: Morgan Stanley)</Text>
          <Bullet><Text style={styles.boldText}>Swaps Trading Engine:</Text> Developed and supported mission-critical derivative contract systems within Morgan Stanley’s Agile environment.</Bullet>
          <Bullet><Text style={styles.boldText}>ATS ARES:</Text> Independently engineered the Actively Traded Swaps (ARES) Automated Reset/Rebalance/Roll Engine. Developed logic to automatically close all positions at End-of-Day (EOD) and rebook trades, optimizing short-term financial gains for institutional clients.</Bullet>
          <Bullet><Text style={styles.boldText}>Trade Finance Optimization:</Text> Engineered automated replay mechanisms for historical trades to resolve systemic "boxing" errors in Personal Financial Management (OBDX) portfolios, ensuring absolute mathematical accuracy in ledger reconciliations.</Bullet>
        </View>

        {/* TCS */}
        <View style={{ marginBottom: 8 }}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Systems Engineer</Text>
            <Text style={styles.jobDate}>03/2011 – 12/2014</Text>
          </View>
          <Text style={[styles.jobCompany, { paddingHorizontal: 5, marginBottom: 2 }]}>Tata Consultancy Services (Client: Govt. of India)</Text>
          <Bullet>Served as a core systems developer for the Passport Seva Project, a massive-scale public-private infrastructure processing millions of citizen applications with strict uptime requirements.</Bullet>
          <Bullet>Architected cross-platform networking utilities, including a secure Remote Desktop Sharing Application featuring TLS encryption, MAC binding, and optimized file-transfer protocols.</Bullet>
          <Bullet>Developed Unix shell scripts and Java/Apache POI pipelines to automate over 100 daily workload analytics reports.</Bullet>
        </View>

        <Text style={styles.sectionTitle}>Education & Elite Benchmarks</Text>
        <Bullet><Text style={styles.boldText}>B.Tech in Electronics & Communication Engineering</Text>, Ambedkar Institute of Technology, Delhi (2006 – 2010)</Bullet>
        <Bullet><Text style={styles.boldText}>GATE (Computer Science):</Text> 97.72% National Percentile (Top 2.2% in India).</Bullet>
        <Bullet><Text style={styles.boldText}>Sun Certified Web Component Developer (SCWCD):</Text> 100% Perfect Score.</Bullet>
        <Bullet><Text style={styles.boldText}>Sun Certified Programmer for Java 2 Platform (SCJP):</Text> 90% Score.</Bullet>
        <Bullet><Text style={styles.boldText}>Tata Consultancy Services (TCS):</Text> Initial Learning Programme (ILP) Topper.</Bullet>

        <Text style={styles.footer}>Vikas Tiwari | Page 2 of 2 | ATS-Optimized Format</Text>
      </Page>
    </Document>
  );
}
