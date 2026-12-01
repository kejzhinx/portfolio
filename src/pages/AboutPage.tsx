import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Database,
  Server,
  Palette,
  Terminal,
  Activity,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  Flame,
  Globe,
  Sliders,
  Sparkles,
  Zap,
  Code2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import FloatingCyberObjects from '../components/FloatingCyberObjects';

interface CareerNode {
  id: string;
  yearRange: string;
  isCurrent?: boolean;
  role: string;
  company: string;
  location: string;
  department: string;
  classification: 'Enterprise' | 'Web3/Crypto' | 'Infrastructure' | 'Design & E-Com';
  scope: string;
  highlights: string[];
  technologies: string[];
  deliverableMetric: { label: string; value: string };
  threatProfile?: string;
}

export default function AboutPage() {
  const { isDark, isHalloween, isChristmas } = useTheme();

  const careerNodes: CareerNode[] = [
    {
      id: 'jw-summit',
      yearRange: '2026 - 2026',
      isCurrent: false,
      role: 'IT Support',
      company: 'JW Summit Group Inc.',
      location: 'On-Site & Client Deployments',
      department: 'IT Infrastructure & Technical Support',
      classification: 'Infrastructure',
      scope: 'Client Onsite Support, Server & IMAP Mail Deployment, Hardware RMA & Security Systems',
      highlights: [
        'Provide onsite technical support, equipment installation, and troubleshooting at client sites',
        'Performed RMA (Return Merchandise Authorization) item testing',
        'Built a standalone IMAP email server integrated with a chat system',
        'Assemble, install, configure, upgrade, and maintain computer hardware, software, printers, biometric devices, CCTV systems, servers, and network equipment',
        'Monitor incoming support emails, handle technical inquiries, and respond to support tickets through email',
        'Monitor and maintain company IT infrastructure, network connectivity, and internet services',
        'Provide technical support and troubleshoot hardware, software, network, CCTV, and biometric system issues'
      ],
      technologies: ['IMAP Email Server', 'Chat Integration', 'CCTV & Biometrics', 'Network & Servers', 'RMA Diagnostics'],
      deliverableMetric: { label: 'Support Coverage', value: 'Full Hardware & Network Stack' },
      threatProfile: 'Infrastructure uptime, endpoint troubleshooting & hardware diagnostics'
    },
    {
      id: 'american-tech',
      yearRange: '2025 - 2026',
      isCurrent: false,
      role: 'Data Management Staff',
      company: 'American Technologies Inc.',
      location: 'Enterprise On-Site',
      department: 'Enterprise Assets & Database Operations',
      classification: 'Enterprise',
      scope: 'Enterprise Oracle Database Asset Ingestion & Automated Python Integrity Validation',
      highlights: [
        'Engineered custom Python ETL parsing and validation routines ensuring 100% record integrity before ingestion into Oracle DB',
        'Administered structured enterprise repository archives utilizing M-Files document management system',
        'Performed relational data reconciliation, schema indexing verification, and critical database query audits'
      ],
      technologies: ['Python 3.x', 'Oracle Database', 'M-Files Enterprise', 'Data Reconciliation', 'Schema Validation'],
      deliverableMetric: { label: 'Data Ingestion Accuracy', value: '99.98% Zero Discrepancy' },
      threatProfile: 'Zero data truncation tolerance across mission-critical asset registries'
    },
    {
      id: 'gentech',
      yearRange: '2023 - 2025',
      isCurrent: false,
      role: 'I.T Technician & Web Administrator',
      company: 'Gentech IT Solutions Corp.',
      location: 'Full-Time On-Site',
      department: 'Technical Operations & Infrastructure',
      classification: 'Infrastructure',
      scope: 'Multi-Tenant Network Administration, Server Up-time & Digital Infrastructure',
      highlights: [
        'Maintained enterprise portal infrastructure, authoritative DNS zones, SSL certificates, and client support uptime',
        'Configured managed networking switches, rack-mounted hardware, secure gateway firewalls, and workstation routing',
        'Directed creative digital asset design for client marketing campaigns and technical architectural documentation'
      ],
      technologies: ['Network Routing', 'DNS / SSL', 'Server Administration', 'Hardware Diagnostics', 'Technical Support'],
      deliverableMetric: { label: 'Server Up-Time SLA', value: '99.9% Continuous' },
      threatProfile: 'Multi-office LAN isolation, rogue DHCP mitigation & hardware failover'
    },
    {
      id: 'pepecoin',
      yearRange: '2023 - 2024',
      isCurrent: false,
      role: 'Penetration Tester & App Sec Auditor',
      company: 'Pepecoin.org',
      location: 'Remote Engagement',
      department: 'Floppygame PEPE Ecosystem',
      classification: 'Web3/Crypto',
      scope: 'Real-Time WebSocket Protocol Reverse-Engineering & Anti-Cheat Cryptographic Audits',
      highlights: [
        'Reverse-engineered client-server WebSocket packet streams to identify and patch memory injection and token forgery vulnerabilities',
        'Implemented server-authoritative nonce validation preventing automated client score spoofing and bot-driven reward drains',
        'Authored vulnerability mitigation blueprints and patched critical game-economy transaction endpoints'
      ],
      technologies: ['WebSocket Auditing', 'Burp Suite Pro', 'Packet Inspection', 'Anti-Cheat Defense', 'Cryptographic Nonces'],
      deliverableMetric: { label: 'Vulnerability Elimination', value: '100% High CVEs Neutralized' },
      threatProfile: 'Automated headless bot swarms, websocket memory tampering & token extraction'
    },
    {
      id: 'stakecube',
      yearRange: '2020 - 2023',
      isCurrent: false,
      role: 'Information Security & Pentester',
      company: 'Stakecube.net',
      location: 'Remote Engagement',
      department: 'Cryptocurrency Staking & Exchange Core',
      classification: 'Web3/Crypto',
      scope: 'Order-Book API Concurrency Testing, Masternode Hardening & Cold-Storage Perimeter Defense',
      highlights: [
        'Audited high-throughput exchange matching engine API endpoints against race conditions, concurrency spikes, and double-spend exploits',
        'Conducted black-box and grey-box web application penetration testing on masternode pools and wallet gateway interfaces (OWASP Top 10)',
        'Delivered reproducible proof-of-concept mitigation reports directly to core blockchain engineering teams'
      ],
      technologies: ['OWASP Top 10', 'API Pentesting', 'Concurrency Testing', 'Crypto Exchange Security', 'Node Hardening'],
      deliverableMetric: { label: 'Exchange Security Perimeter', value: 'Multi-Tier Zero Exploit' },
      threatProfile: 'Microsecond race conditions, API replay payloads & wallet RPC exploitation'
    },
    {
      id: 'aercrypt',
      yearRange: '2021 - 2023',
      isCurrent: false,
      role: 'Penetration Tester',
      company: 'Aercrypt.net',
      location: 'Remote Engagement',
      department: 'Confidential Communications Network',
      classification: 'Web3/Crypto',
      scope: 'End-to-End Cryptographic Handshake Verification & Eavesdropping Resistance',
      highlights: [
        'Audited ECDH key agreements, TLS session parameters, and forward secrecy implementations across encrypted messaging relays',
        'Evaluated communication relays against MITM interception, server-side memory dumps, and protocol metadata leakage',
        'Hardened volatile message purging and verified cryptographic zeroization on terminal client disconnect'
      ],
      technologies: ['End-to-End Encryption', 'ECDH / AES-256-GCM', 'TLS Hardening', 'Packet Analysis', 'Memory Leak Triage'],
      deliverableMetric: { label: 'Cipher Suite Validation', value: 'Perfect Forward Secrecy' },
      threatProfile: 'Passive state-actor traffic tapping, plaintext heap scrapes & replay vectors'
    },
    {
      id: 'vitae',
      yearRange: '2020 - 2022',
      isCurrent: false,
      role: 'Web3 Security Auditor & Pentester',
      company: 'Vitae Token Platform',
      location: 'Remote Engagement',
      department: 'Social Rewards Blockchain Platform',
      classification: 'Web3/Crypto',
      scope: 'Sybil Resistance Architecture & Smart Reward Claim Verification',
      highlights: [
        'Audited social reward distribution endpoints against automated Sybil bot swarms and reward pool draining scripts',
        'Performed thorough web penetration testing and secure token session validation across decentralized user portals',
        'Architected cryptographic claim-signing challenges and published ecosystem security advisories'
      ],
      technologies: ['Web3 Auditing', 'Sybil Defense', 'API Security', 'Penetration Testing', 'Session Hardening'],
      deliverableMetric: { label: 'Reward Network Integrity', value: '50K+ Active Wallets Defended' },
      threatProfile: 'Distributed automated Sybil script attacks & unauthorized claim replay'
    },
    {
      id: 'socialsend',
      yearRange: '2019 - 2022',
      isCurrent: false,
      role: 'Infosec & Vulnerability Analyst',
      company: 'Socialsend.net',
      location: 'Remote Engagement',
      department: 'Social Crypto Transactions',
      classification: 'Web3/Crypto',
      scope: 'Production Web Application Penetration Testing & Crypto Transaction Gateways',
      highlights: [
        'Executed end-to-end penetration tests on production web interfaces identifying potential SQLi, XSS, and broken access controls',
        'Inspected real-time social tipping transaction endpoints and authentication tokens for session leakage and timing exploits',
        'Created technical remediation documentation and led developer security reviews'
      ],
      technologies: ['Kali Linux', 'Burp Suite Pro', 'OWASP Testing Guide', 'Crypto Gateways', 'Threat Modeling'],
      deliverableMetric: { label: 'Audit Resolutions', value: '100% CVE Remediation Rate' },
      threatProfile: 'Broken object-level authorization, session hijacking & transaction timing attacks'
    },
    {
      id: 'metrix',
      yearRange: '2019 - 2022',
      isCurrent: false,
      role: 'Infosec & Pentester',
      company: 'Metrixcoin.com',
      location: 'Remote Engagement',
      department: 'Proof-of-Stake Cryptocurrency Platform',
      classification: 'Web3/Crypto',
      scope: 'Proof-of-Stake Blockchain Explorer Stress-Testing & Binary Supply Chain Verification',
      highlights: [
        'Conducted rigorous penetration testing on block explorer APIs, governance voting interfaces, and masternode hosting nodes',
        'Executed stress and fuzz tests across RPC explorer queries preventing SQL injection and denial-of-service vulnerabilities',
        'Secured official wallet binary release channels with cryptographic SHA-256 signature enforcement'
      ],
      technologies: ['PoS Blockchain', 'API Fuzzing', 'SQLi Prevention', 'Supply-Chain Security', 'RPC Auditing'],
      deliverableMetric: { label: 'Release Channel Integrity', value: 'Tamper-Proof Binary Signatures' },
      threatProfile: 'Supply-chain binary injection, explorer RPC flooding & node de-synchronization'
    },
    {
      id: 'jaslink',
      yearRange: '2023',
      isCurrent: false,
      role: 'Graphics Designer & E-Commerce Lead',
      company: 'Jaslink Trading',
      location: 'Creative & Operations',
      department: 'E-Commerce & Brand Creative Suite',
      classification: 'Design & E-Com',
      scope: 'High-Impact Brand Architecture, E-Commerce Storefronts & Product Design',
      highlights: [
        'Directed visual identity, marketing collaterals, and high-converting storefront layouts across Shopee and Lazada',
        'Engineered custom apparel designs, digital vector patterns, and high-DPI print production workflows',
        'Managed multi-channel inventory synchronization, customer engagement assets, and launch campaigns'
      ],
      technologies: ['Adobe Photoshop', 'Canva Pro', 'E-Commerce (Lazada/Shopee)', 'Apparel Design', 'Visual Branding'],
      deliverableMetric: { label: 'Storefront Engagement', value: 'Multi-Month Conversion Boost' },
      threatProfile: 'Storefront abandonment, catalog desynchronization & low-resolution brand perception'
    }
  ];

  const [activeNodeId, setActiveNodeId] = useState<string>('jw-summit');

  const selectedNode = careerNodes.find((n) => n.id === activeNodeId) || careerNodes[0];

  const educationRecords = [
    {
      institution: 'AMA University & College',
      period: '2020 - 2021',
      degree: 'BS Computer Science / Information Technology',
      logo: '/image/ama.webp',
      notes: 'Focused on algorithms, software engineering, databases, and network fundamentals.',
    },
    {
      institution: 'Carlos L. Albert High School',
      period: '2018 - 2020',
      degree: 'Information & Communications Technology Strand',
      logo: '/image/carlos.webp',
      notes: 'Graduated with honors in technical computer hardware and programming fundamentals.',
    },
    {
      institution: 'Aurora A. Elementary',
      period: '2007 - 2014',
      degree: 'Primary Education',
      logo: '/image/auro.webp',
      notes: 'Early passion for computing, logic puzzles, and visual arts.',
    },
  ];

  return (
    <div className={`relative w-full py-16 sm:py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-300 ${
      isHalloween ? 'bg-[#090410]' : isChristmas ? 'bg-[#041220]' : isDark ? 'bg-[#050811]' : 'bg-[#F8FAFC]'
    }`}>
      <FloatingCyberObjects />

      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        {/* Top Hero Intro */}
        <div className="space-y-4">
          <div className="max-w-4xl space-y-6">
            <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Turning ideas into <span className="text-gradient">functional digital solutions</span>.
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              I'm a dedicated <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Cybersecurity & Web Specialist</span> with over 8 years of hands-on experience in vulnerability assessment, web security audits, and technical systems administration. I specialize in protecting digital infrastructures while engineering robust web solutions.
            </p>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* EDITORIAL CHRONICLE & ENGINEERING DOSSIER (NON-GENERIC DESIGN) */}
        {/* ------------------------------------------------------------- */}
        <section className="space-y-10">
          {/* Header Row: Title */}
          <div className={`pb-6 border-b ${
            isDark ? 'border-white/[0.08]' : 'border-slate-300'
          }`}>
            <div>
              <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Experience & Career
              </h2>
              <p className={`text-xs sm:text-sm mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Operational history, vulnerability auditing engagements, and enterprise systems engineering
              </p>
            </div>
          </div>

          {/* Chronicle Stream & Detailed Ledger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Ledger: Editorial Career Index (5 columns) */}
            <div className="lg:col-span-5 space-y-2">
                {careerNodes.map((node) => {
                  const isSelected = activeNodeId === node.id;

                  return (
                    <div
                      key={node.id}
                      onClick={() => setActiveNodeId(node.id)}
                      className={`group relative p-4 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
                        isSelected
                          ? isDark
                            ? 'bg-indigo-950/40 border-indigo-400/70 shadow-lg shadow-indigo-950/50'
                            : 'bg-indigo-50 border-indigo-500 shadow-sm'
                          : isDark
                          ? 'bg-[#080E1C]/80 border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.14]'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Left highlight tick */}
                      {isSelected && (
                        <div className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-indigo-400" />
                      )}

                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {/* Role & Live beacon */}
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                                isSelected
                                  ? 'bg-indigo-600 dark:bg-indigo-400'
                                  : 'bg-slate-300 dark:bg-slate-600 group-hover:bg-indigo-400'
                              }`}
                            />
                            <h3 className={`text-sm font-bold truncate leading-snug ${
                              isSelected
                                ? isDark ? 'text-white' : 'text-indigo-950'
                                : isDark ? 'text-slate-200 group-hover:text-white' : 'text-slate-800'
                            }`}>
                              {node.role}
                            </h3>
                            {node.isCurrent && (
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0 self-center" title="Active role" />
                            )}
                          </div>

                          {/* Company & Year */}
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs mt-1 text-slate-500 dark:text-slate-400 font-mono">
                            <span className={
                              isSelected
                                ? isDark ? 'text-indigo-300 font-semibold' : 'text-indigo-700 font-semibold'
                                : 'text-slate-500 dark:text-slate-400'
                            }>
                              {node.company}
                            </span>
                            <span>/</span>
                            <span>{node.yearRange}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Dossier: Technical Audit Dossier (7 columns, sticky) */}
              <div className="lg:col-span-7 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedNode.id}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`p-7 sm:p-9 rounded-2xl border relative overflow-hidden backdrop-blur-xl ${
                      isDark
                        ? 'bg-[#080D1A]/95 border-white/[0.12] shadow-2xl text-white'
                        : 'bg-white border-slate-300 shadow-xl text-slate-900'
                    }`}
                  >

                    {/* Role Title, Company & Timeframe */}
                    <div className={`space-y-2.5 pb-6 border-b ${
                      isDark ? 'border-white/[0.08]' : 'border-slate-200'
                    }`}>
                      <h3 className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}>
                        {selectedNode.role}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                        <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {selectedNode.company}
                        </span>
                        <span className="mx-2 text-slate-400">·</span>
                        <span className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                          {selectedNode.yearRange}
                        </span>
                      </p>
                    </div>

                    {/* Core Responsibilities & Impact */}
                    <div className="mt-7 space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold">
                        Key Technical Contributions
                      </h4>
                      <div className="space-y-3">
                        {selectedNode.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
                            <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0 mt-2" />
                            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
        </section>

        {/* Education Record Section */}
        <section className="space-y-8">
          <div className={`flex items-center justify-between pb-3 border-b ${
            isHalloween ? 'border-orange-500/20' : isChristmas ? 'border-emerald-500/20' : isDark ? 'border-white/[0.08]' : 'border-slate-200'
          }`}>
            <div className="space-y-1">
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {isHalloween ? '🕷️ Education History 🎃' : isChristmas ? '🔔 Education History ❄️' : 'Education History'}
              </h2>
              <p className={`text-xs ${isHalloween ? 'text-orange-200/60' : isChristmas ? 'text-emerald-200/60' : isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Academic journey and foundational learning
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationRecords.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`relative overflow-hidden p-6 flex flex-col justify-between group rounded-2xl border transition-all h-full ${
                  isHalloween
                    ? 'bg-[#140A1F]/90 border-orange-500/25 hover:border-orange-500/50 shadow-xl shadow-orange-950/40'
                    : isChristmas
                    ? 'bg-[#07192B]/90 border-emerald-500/25 hover:border-emerald-500/50 shadow-xl shadow-emerald-950/40'
                    : isDark
                    ? 'bg-[#0D1424] border-white/[0.08] hover:border-indigo-500/40'
                    : 'bg-white border-slate-200 shadow-sm hover:border-indigo-400 hover:shadow-md'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-indigo-400">
                      {edu.period}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-white p-2 flex items-center justify-center shadow-md border border-slate-100">
                      <img
                        src={edu.logo}
                        alt={edu.institution}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-lg font-bold transition-colors ${
                      isDark ? 'text-white group-hover:text-indigo-300' : 'text-slate-900 group-hover:text-indigo-600'
                    }`}>
                      {edu.institution}
                    </h3>
                    <p className={`text-xs font-medium mt-1 ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}>{edu.degree}</p>
                  </div>

                  <p className={`text-xs leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>{edu.notes}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
