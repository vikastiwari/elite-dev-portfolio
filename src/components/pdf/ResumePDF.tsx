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
    paddingRight: 20,
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  rightColumn: {
    width: '65%',
    paddingLeft: 20,
  },
  // --- Header & Summary ---
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  title: {
    fontSize: 12,
    color: '#3b82f6',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  contact: {
    fontSize: 9,
    color: '#64748b',
    marginBottom: 2,
  },
  summary: {
    fontSize: 10,
    color: '#334155',
    lineHeight: 1.4,
    marginTop: 10,
    marginBottom: 15,
  },
  
  // --- Section Headers ---
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 4,
    textTransform: 'uppercase',
  },
  
  // --- Experience & Projects ---
  itemBlock: {
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  itemCompany: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  itemDate: {
    fontSize: 9,
    color: '#64748b',
  },
  itemDesc: {
    fontSize: 9,
    color: '#334155',
    lineHeight: 1.4,
  },
  
  // --- Certifications & Skills (Left Column) ---
  tagBlock: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 5,
  },
  tag: {
    fontSize: 8,
    backgroundColor: '#f1f5f9',
    color: '#3b82f6',
    padding: '3 6',
    borderRadius: 4,
    marginBottom: 4,
  },
  certBlock: {
    marginBottom: 8,
  },
  certTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  certIssuer: {
    fontSize: 8,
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
    fontSize: 8,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 10,
  }
});

export default function ResumePDF() {
  const { resumeData, experienceTimeline, projectMatrix, certificationGraph, skills } = PORTFOLIO_CONFIG;
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* LEFT COLUMN */}
        <View style={styles.leftColumn}>
          <Text style={styles.name}>{resumeData.name}</Text>
          <Text style={styles.title}>{resumeData.title}</Text>
          <Text style={styles.contact}>{resumeData.email}</Text>
          <Text style={styles.contact}>github.com/vikastiwari/</Text>
          <Text style={styles.contact}>linkedin.com/in/vikastiwari88</Text>
          
          <Text style={styles.sectionTitle}>Skills & Domains</Text>
          <View style={styles.tagBlock}>
            {skills.map((skill, idx) => (
              <Text key={idx} style={styles.tag}>{skill.name}</Text>
            ))}
          </View>
          
          <Text style={styles.sectionTitle}>Key Certifications</Text>
          {certificationGraph.slice(0, 14).map((cert, idx) => (
            <View key={idx} style={styles.certBlock}>
              <Text style={styles.certTitle}>{cert.title}</Text>
              <Text style={styles.certIssuer}>{cert.issuer}</Text>
            </View>
          ))}
          {certificationGraph.length > 14 && (
            <View style={styles.certBlock}>
              <Text style={[styles.certTitle, { color: '#64748b' }]}>+ {certificationGraph.length - 14} Additional Specialized Certifications</Text>
              <Text style={styles.certIssuer}>Including IBM, Google, AWS & Meta</Text>
            </View>
          )}
        </View>
        
        {/* RIGHT COLUMN */}
        <View style={styles.rightColumn}>
          <Text style={styles.sectionTitle}>Executive Summary</Text>
          <Text style={styles.summary}>{resumeData.summary}</Text>
          
          <Text style={styles.sectionTitle}>Professional Experience</Text>
          {experienceTimeline.map((exp, idx) => (
            <View key={idx} style={styles.itemBlock}>
              <View style={styles.itemHeader}>
                <View>
                  <Text style={styles.itemTitle}>{exp.role}</Text>
                  <Text style={styles.itemCompany}>{exp.company}</Text>
                </View>
              </View>
              <Text style={styles.itemDesc}>{exp.description}</Text>
            </View>
          ))}
          
          <Text style={styles.sectionTitle}>Selected Architecture Projects</Text>
          {projectMatrix.filter(p => p.status === 'Production').slice(0, 4).map((proj, idx) => (
            <View key={idx} style={styles.itemBlock}>
              <Text style={styles.itemTitle}>{proj.title}</Text>
              <Text style={styles.itemCompany}>Tech: {proj.techStack.join(', ')}</Text>
              <Text style={styles.itemDesc}>{proj.architectureSummary}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>
          Dynamically rendered via @react-pdf/renderer | Edge-Free WASM Architecture
        </Text>
      </Page>
    </Document>
  );
}
