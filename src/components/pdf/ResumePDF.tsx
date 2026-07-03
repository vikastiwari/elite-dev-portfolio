import React from 'react';
import { Page, Text, View, Document, StyleSheet, Link } from '@react-pdf/renderer';
import { PORTFOLIO_CONFIG } from '../../config/portfolio.config';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 30,
    fontFamily: 'Helvetica',
  },
  leftColumn: {
    width: '35%',
    paddingRight: 15,
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  rightColumn: {
    width: '65%',
    paddingLeft: 15,
  },
  // --- Header & Summary ---
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 10,
    color: '#3b82f6',
    fontWeight: 'bold',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  contact: {
    fontSize: 8,
    color: '#64748b',
    marginBottom: 2,
  },
  summary: {
    fontSize: 9,
    color: '#334155',
    lineHeight: 1.4,
    marginBottom: 10,
  },
  
  // --- Section Headers ---
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 10,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 2,
    textTransform: 'uppercase',
  },
  
  // --- Text Blocks ---
  textBlock: {
    fontSize: 9,
    color: '#334155',
    lineHeight: 1.4,
    marginBottom: 6,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#0f172a',
  },
  
  // --- Experience & Projects ---
  itemBlock: {
    marginBottom: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  itemCompany: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  itemDate: {
    fontSize: 8,
    color: '#64748b',
    fontStyle: 'italic',
  },
  itemDesc: {
    fontSize: 9,
    color: '#334155',
    lineHeight: 1.4,
    marginTop: 2,
  },
  
  // --- Certifications & Skills (Left Column) ---
  certBlock: {
    marginBottom: 5,
  },
  certTitle: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#0f172a',
    lineHeight: 1.2,
  },
  certIssuer: {
    fontSize: 7,
    color: '#64748b',
    marginTop: 1,
  },
  
  footer: {
    position: 'absolute',
    bottom: 15,
    left: 30,
    right: 30,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 7,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 5,
  }
});

export default function ResumePDF() {
  const { certificationGraph } = PORTFOLIO_CONFIG;
  
  // Split certs to fit on 2 pages without breaking the flex-row layout
  const certsPage1 = certificationGraph.slice(0, 16);
  const certsPage2 = certificationGraph.slice(16);

  return (
    <Document>
      {/* PAGE 1 */}
      <Page size="A4" style={styles.page}>
        
        {/* LEFT COLUMN PAGE 1 */}
        <View style={styles.leftColumn}>
          <Text style={styles.name}>Vikas Tiwari</Text>
          <Text style={styles.title}>Principal AI & Systems Architect</Text>
          <Text style={styles.contact}>Ghaziabad, UP, India</Text>
          <Text style={styles.contact}>vikas.tiwari88@gmail.com</Text>
          <Text style={styles.contact}>+91-9819617639</Text>
          <Text style={styles.contact}>GitHub: /vikastiwari</Text>
          <Text style={styles.contact}>LinkedIn: /in/vikastiwari88</Text>
          
          <Text style={styles.sectionTitle}>Certifications (1/2)</Text>
          {certsPage1.map((cert, idx) => (
            <View key={idx} style={styles.certBlock}>
              <Text style={styles.certTitle}>{cert.title}</Text>
              <Text style={styles.certIssuer}>{cert.issuer}</Text>
            </View>
          ))}
        </View>
        
        {/* RIGHT COLUMN PAGE 1 */}
        <View style={styles.rightColumn}>
          <Text style={styles.sectionTitle}>Executive Summary</Text>
          <Text style={styles.summary}>
            Top 1% AI-Augmented Systems Architect blending a decade of mission-critical enterprise engineering (Morgan Stanley, Citi Bank) with bleeding-edge expertise in Deep Reinforcement Learning, zkML, and Autonomous AI Swarms. Following a deliberate, intensive 3-year technical sabbatical to master the modern AI/Web3 stack, I have architected 7+ production-grade decentralized networks and high-frequency trading engines. Driven by an ego-less engineering philosophy, I build highly concurrent, mathematically verified systems that redefine enterprise capabilities.
          </Text>
          
          <Text style={styles.sectionTitle}>Core Architecture & Tech Stack</Text>
          <Text style={styles.textBlock}><Text style={styles.boldText}>AI & Machine Learning:</Text> Deep Reinforcement Learning (PPO, D3QN), Agentic Swarms (CrewAI, LangGraph), PyTorch, TensorFlow, Spring AI, RAG Pipelines, LLM Quantization (AWQ/GGUF).</Text>
          <Text style={styles.textBlock}><Text style={styles.boldText}>Systems & Low-Latency:</Text> C++20, Rust, Java 21/22 (Project Panama/Virtual Threads), Aeron IPC, LMAX Disruptor, DPDK Kernel-Bypass, TensorRT.</Text>
          <Text style={styles.textBlock}><Text style={styles.boldText}>Web3 & Cryptography:</Text> Zero-Knowledge Proofs (zkML, Artemis CP-SNARKs), Arbitrum Stylus (Rust/WASM), Solidity, EIP-7702 Intent-Centric Smart Accounts, x402 Protocol.</Text>
          <Text style={styles.textBlock}><Text style={styles.boldText}>Frontend & DevOps:</Text> React 19, Astro, React Three Fiber (WebGPU), GCP (Vertex AI, GKE, Cloud Run), Docker.</Text>

          <Text style={styles.sectionTitle}>Independent AI Research & Architecture</Text>
          <View style={styles.itemHeader}>
            <Text style={styles.itemTitle}>Principal AI Systems Architect</Text>
            <Text style={styles.itemDate}>June 2021 – Present</Text>
          </View>
          <Text style={[styles.itemCompany, {marginBottom: 4}]}>Self-Funded Upskilling & Open-Source Development</Text>
          <Text style={styles.summary}>Executed a deliberate career pivot to master intelligent systems. Completed 37+ elite certifications (Princeton, Imperial College, Google) and architected 7 open-source, production-grade AI/Web3 platforms.</Text>
          
          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>DePIN-Agent-Economy <Text style={styles.itemCompany}>(Rust, Solidity, Arbitrum Stylus, zkML)</Text></Text>
            <Text style={styles.itemDesc}>Architected a decentralized physical infrastructure network. Engineered a sub-150ms on-chain verification pipeline using Artemis CP-SNARKs and Spheroid BlockTrain off-chain inference, resolving critical zkML computational bottlenecks.</Text>
          </View>

          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>ultra-low-latency-hft-engine <Text style={styles.itemCompany}>(C++20, DPDK, TensorRT)</Text></Text>
            <Text style={styles.itemDesc}>Directed the development of a zero-copy High-Frequency Trading execution engine. Designed lock-free structures leveraging kernel-bypass networking to deliver microsecond-scale execution latency.</Text>
          </View>

          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>hybrid-ai-hft-engine & drl-stock-trading <Text style={styles.itemCompany}>(Rust, Java, Python)</Text></Text>
            <Text style={styles.itemDesc}>Spearheaded a live paper-trading platform utilizing Deep Reinforcement Learning (PPO). Implemented a robust Rust/Aeron IPC backbone to ensure resilient, real-time market data processing alongside a Gemini-powered sentiment engine.</Text>
          </View>

          <View style={styles.itemBlock}>
            <Text style={styles.itemTitle}>enterprise-agent-swarm <Text style={styles.itemCompany}>(Java 21, Spring AI, Virtual Threads)</Text></Text>
            <Text style={styles.itemDesc}>Engineered a highly concurrent, multi-agent microservice architecture. Delivered a scalable, self-healing communication graph and advanced RAG pipelines designed for Fortune-500 enterprise deployment.</Text>
          </View>

        </View>
        <Text style={styles.footer}>Page 1 of 2 | Vikas Tiwari</Text>
      </Page>

      {/* PAGE 2 */}
      <Page size="A4" style={styles.page}>
        
        {/* LEFT COLUMN PAGE 2 */}
        <View style={styles.leftColumn}>
          <Text style={styles.sectionTitle}>Certifications (2/2)</Text>
          {certsPage2.map((cert, idx) => (
            <View key={idx} style={styles.certBlock}>
              <Text style={styles.certTitle}>{cert.title}</Text>
              <Text style={styles.certIssuer}>{cert.issuer}</Text>
            </View>
          ))}
          
          <Text style={styles.sectionTitle}>Education</Text>
          <Text style={styles.certTitle}>B.Tech in Electronics & Comm.</Text>
          <Text style={styles.certIssuer}>Ambedkar Institute of Technology (GGSIPU), New Delhi</Text>
          <Text style={styles.certIssuer}>Aug 2006 – July 2010</Text>
        </View>

        {/* RIGHT COLUMN PAGE 2 */}
        <View style={styles.rightColumn}>
          
          <Text style={styles.sectionTitle}>Enterprise Engineering Experience</Text>
          
          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Technical Lead</Text>
              <Text style={styles.itemDate}>March 2021 – June 2021</Text>
            </View>
            <Text style={styles.itemCompany}>Agnity Global Inc.</Text>
            <Text style={styles.itemDesc}>Engineered Intelligent Business Communication infrastructure. Independently implemented the complex Diameter SH interface (3GPP Specification #: 29.329) within the Communication Application Server, enabling vital service provider network functions (authentication, billing).</Text>
          </View>

          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Product Development Engineer II</Text>
              <Text style={styles.itemDate}>July 2020 – Oct 2020</Text>
            </View>
            <Text style={styles.itemCompany}>Phenom People / Microsoft</Text>
            <Text style={styles.itemDesc}>Monitored and optimized the Talent Experience Management (TXM) platform powering Microsoft Careers. Diagnosed JVM heap dumps and Java stack traces to resolve critical summer-month application slowness, directly refactoring MongoDB bottlenecks and fixing candidate social login systems.</Text>
          </View>

          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Senior Java Developer</Text>
              <Text style={styles.itemDate}>Aug 2018 – July 2020</Text>
            </View>
            <Text style={styles.itemCompany}>Impressico / Panasonic HDVC & RivitTV</Text>
            <Text style={styles.itemDesc}>• Panasonic HDVC: Created microservices using Spring Boot/Hibernate for User Management and Licensing. Implemented Google Memcached to drastically reduce API latency.
• Security Architecture: Engineered a custom JET (Java Encryption Tokens) system utilizing Public-Private key cryptography, upgrading security paradigms beyond standard JWT.
• RivitTV: Designed database architecture supporting i18n/l10n and implemented deep backend integrations with HubSpot workflows and Mandrill email alerts.</Text>
          </View>

          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Senior Technical Consultant (Java)</Text>
              <Text style={styles.itemDate}>Aug 2017 – June 2018</Text>
            </View>
            <Text style={styles.itemCompany}>IRIS Software / Citi Bank</Text>
            <Text style={styles.itemDesc}>Spearheaded cross-functional teams to deliver end-to-end optimizations for the Citi Risk Commercial project. Architected infrastructure upgrades (Java 1.8 & Spring 5) capable of handling millions of concurrent institutional clients across India and Brazil.</Text>
          </View>

          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Senior Java Developer</Text>
              <Text style={styles.itemDate}>Dec 2014 – Jan 2017</Text>
            </View>
            <Text style={styles.itemCompany}>Sapient / Morgan Stanley</Text>
            <Text style={styles.itemDesc}>Developed and optimized mission-critical enterprise infrastructure for the global SWAPS derivative trading desk.
• ATS ARES (Actively Traded Swaps): Engineered an automated Reset/Rebalance/Roll engine to close positions at EOD and rebook trades, optimizing short-term gains for institutional clients.
• Resolved illogical historical trade bugs in Trade Finance and boxing issues in Personal Financial Management via complex event replay mechanisms.</Text>
          </View>

          <View style={styles.itemBlock}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Systems Engineer</Text>
              <Text style={styles.itemDate}>March 2011 – Dec 2014</Text>
            </View>
            <Text style={styles.itemCompany}>Tata Consultancy Services (TCS) / Govt. of India</Text>
            <Text style={styles.itemDesc}>Core developer for the Passport Seva Project, delivering cross-platform, high-security infrastructure for nationwide citizen services across all Regional Passport Offices. Developed comprehensive backend data analytics tools, including a Traffic Analyzer via UNIX shell scripting and Dashboard Reports utilizing the BIRT framework and DB2.</Text>
          </View>

        </View>

        <Text style={styles.footer}>Page 2 of 2 | Vikas Tiwari</Text>
      </Page>
    </Document>
  );
}
