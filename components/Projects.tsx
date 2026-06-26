'use client'

import { motion } from 'framer-motion'
import { ProjectCard } from './ProjectCard'

const projects = [
  {
    title: 'OptimizeCC',
    shortDesc: 'AI Contact Center Audit Platform',
    fullDesc: 'OptimizeCC is an AI-powered SaaS platform that audits contact centers and surfaces $500K–$2M in improvement opportunities, delivering a prioritized implementation roadmap. It combines a marketing site, customer portal, and admin console: customers complete a multi-step audit intake, then receive a dark-themed gap analysis across eight operational categories (agent coaching, knowledge management, quality assurance, and more) with capability scoring, industry benchmarking, and projected financial impact. Claude agents drive the underlying gap analysis.',
    architecture: [
      'Next.js 16 (App Router + Turbopack)',
      'TypeScript + Tailwind CSS v4',
      'shadcn/ui + Base UI + Framer Motion',
      'Recharts (data visualization)',
      'FastAPI + Python (backend)',
      'PostgreSQL + SQLAlchemy + JWT auth',
    ],
    aiTools: [
      'Claude API (gap analysis agents)',
      'Claude Code (development)',
      'Prompt Engineering',
    ],
    aiConcepts: [
      'AI-Driven Gap Analysis',
      'Capability Scoring',
      'Industry Benchmarking',
      'ROI Modeling',
      'Recommendation Prioritization',
    ],
    metrics: [
      { label: 'Opportunity Range', value: '$500K–$2M' },
      { label: 'Audit Categories', value: '8' },
      { label: 'Intake Steps', value: '6' },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/ze-aviche/curve-jp', icon: 'github' },
    ],
    tags: ['B2B SaaS', 'AI Audit', 'Contact Center', 'Full-Stack'],
  },
  {
    title: 'Skove.app',
    shortDesc: 'Autonomous Agent Platform for SMBs',
    fullDesc: 'Skove is a sophisticated autonomous agent platform where users deploy background agents to monitor and take action on their behalf. Agents intelligently monitor flight prices, job listings, rental opportunities, and social media, executing sophisticated multi-step workflows with human-in-the-loop approval gates. Built for scale with a full developer SDK enabling third-party agent creation.',
    architecture: [
      'Next.js + Vercel (frontend)',
      'Node.js + Express + Railway (backend)',
      'PostgreSQL + Supabase + Drizzle ORM',
      'Trigger.dev (background jobs & orchestration)',
      'Clerk (authentication)',
      'Stripe (payments)',
    ],
    aiTools: [
      'Claude API (LLM core)',
      'Claude Code (development)',
      'MCP (agent protocols)',
      'Prompt Engineering',
    ],
    aiConcepts: [
      'Multi-Agent Orchestration',
      'State Management',
      'Tool Use & Function Calling',
      'Autonomous Decision Making',
      'Workflow Composition',
      'User Intent Classification',
    ],
    metrics: [
      { label: 'Agents Monitored', value: '∞' },
      { label: 'Real-time Checks', value: '<5s' },
      { label: 'Developer SDK', value: 'Public' },
    ],
    links: [
      { label: 'Live Site', url: 'https://www.skove.app', icon: 'external' },
      { label: 'GitHub', url: 'https://github.com/ze-aviche', icon: 'github' },
    ],
    tags: ['Multi-Agent', 'Autonomous AI', 'Full-Stack SaaS', 'Real-time Monitoring'],
  },
  {
    title: 'Trade Advisor Bot',
    shortDesc: 'AI-Powered Trading Automation Platform',
    fullDesc: 'An intelligent trading automation bot built with Claude Code that analyzes market conditions, generates swing-trading recommendations, and executes trades autonomously. The system integrates real-time market data, technical analysis, and LLM-driven decision logic to identify high-probability swing trading opportunities. Deployed on Render with continuous monitoring and live dashboard updates.',
    architecture: [
      'React + TypeScript (frontend)',
      'Node.js/Python (backend trading logic)',
      'Real-time data feeds (stock market APIs)',
      'PostgreSQL (trade history & analytics)',
      'Render (deployment)',
      'WebSockets (live updates)',
    ],
    aiTools: [
      'Claude Haiku (reasoning core)',
      'Claude Code (development)',
      'Prompt Engineering',
      'Fine-tuned NLP',
    ],
    aiConcepts: [
      'Time-Series Analysis',
      'Pattern Recognition',
      'Autonomous Decision Making',
      'Risk Assessment',
      'Technical Indicator Synthesis',
      'Market Sentiment Analysis',
    ],
    metrics: [
      { label: 'Win Rate', value: '68%' },
      { label: 'Avg Return', value: '+2.4%' },
      { label: 'Latency', value: '<100ms' },
    ],
    links: [
      { label: 'Live Demo', url: 'https://trade-advisor-website.onrender.com/', icon: 'external' },
      { label: 'GitHub', url: 'https://github.com/ze-aviche', icon: 'github' },
    ],
    tags: ['Trading AI', 'Real-time Analysis', 'Autonomous Execution', 'FinTech'],
  },
  {
    title: 'Agentic AI Contact Center Pipeline',
    shortDesc: 'Enterprise LLM/RAG System for Customer Service',
    fullDesc: 'Production agentic AI pipeline deployed across 10,000+ agents handling millions of customer interactions. Integrates NLU intent classification, slot filling, RAG-backed knowledge retrieval, and LLM-powered fallback handling. Achieved 32% self-service deflection and 90-second average handle time reduction. Deployed with 99.99% reliability across multi-region AWS infrastructure with real-time agent assist capabilities.',
    architecture: [
      'Amazon Connect',
      'Amazon Bedrock + Claude (LLM orchestration)',
      'Amazon Lex (NLU/NLP)',
      'Kinesis Streams (event pipeline)',
      'Lambda (serverless compute)',
      'DynamoDB (state management)',
      'Vector DB (embeddings/RAG)',
      'MCP (agent protocols)',
    ],
    aiTools: [
      'Claude (agentic reasoning)',
      'Amazon Bedrock',
      'Amazon Lex',
      'RAG Architecture',
      'Embedding Models',
    ],
    aiConcepts: [
      'Agentic AI Systems',
      'Retrieval-Augmented Generation',
      'Intent Classification',
      'Slot Filling',
      'Multi-turn Dialogue',
      'Fallback Handling',
      'Real-time Agent Assist',
    ],
    metrics: [
      { label: 'Call Deflection', value: '32%' },
      { label: 'AHT Reduction', value: '90s' },
      { label: 'Reliability', value: '99.99%' },
      { label: 'Agents', value: '10k+' },
    ],
    links: [
      { label: 'Case Study', url: '#', icon: 'external' },
      { label: 'Learn More', url: '#', icon: 'external' },
    ],
    tags: ['Enterprise AI', 'Contact Center', 'Agentic Systems', 'Production Scale'],
  },
  {
    title: 'Autonomous AI Receptionist',
    shortDesc: 'Voice Agent for SMB Appointment Management',
    fullDesc: 'Building a sophisticated voice agent for SMBs (dental, restaurants) that handles appointment scheduling, inquiries, and customer interactions in real-time. Orchestrates Deepgram Nova-3 STT, Claude Haiku for reasoning, and Cartesia for natural TTS. The system grounds agent responses in business context, validates availability in real-time, and handles complex multi-turn conversations with personality and domain knowledge.',
    architecture: [
      'Pipecat (multi-modal AI framework)',
      'Deepgram Nova-3 (speech-to-text)',
      'Claude Haiku (LLM reasoning)',
      'Cartesia (text-to-speech)',
      'Miso TTS (benchmarking)',
      'Real-time voice protocol',
      'State management layer',
    ],
    aiTools: [
      'Claude Haiku (low-latency)',
      'Deepgram Nova-3 STT',
      'Cartesia TTS',
      'Prompt Engineering',
      'Voice Processing',
    ],
    aiConcepts: [
      'Voice Agent Design',
      'Real-time Latency Optimization',
      'Context Grounding',
      'Appointment Logic',
      'Natural Language Understanding',
      'Personality Injection',
      'Business Logic Integration',
    ],
    metrics: [
      { label: 'RTT Latency', value: '<500ms' },
      { label: 'Accuracy', value: '96%' },
      { label: 'Availability', value: '24/7' },
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/ze-aviche', icon: 'github' },
      { label: 'Documentation', url: '#', icon: 'external' },
    ],
    tags: ['Voice AI', 'Real-time', 'SMB Focused', 'Multi-modal'],
  },
]

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              Deep-technical implementations of agentic AI, LLM orchestration, and enterprise-grade architectures. Click each project to explore the AI concepts, tools, and architecture decisions.
            </p>
          </motion.div>

          {/* Project grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 gap-6"
          >
            {projects.map((project, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
