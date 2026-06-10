'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Zap, Shield, Clock } from 'lucide-react'

const impactMetrics = [
  {
    icon: TrendingUp,
    value: '32%',
    label: 'Call Deflection',
    description: 'Via agentic AI with Amazon Bedrock + Lex',
  },
  {
    icon: Clock,
    value: '90s',
    label: 'AHT Reduction',
    description: 'Average handle time decrease for contact center',
  },
  {
    icon: Zap,
    value: '40%',
    label: 'QA Efficiency',
    description: 'Backlog reduction through AI-powered sentiment analysis',
  },
  {
    icon: Shield,
    value: '99.99%',
    label: 'Reliability',
    description: 'Multi-region pipeline uptime with fault tolerance',
  },
]

const achievements = [
  {
    title: 'Enterprise AI Deployment',
    description: 'Led agentic AI architecture for 10,000+ contact center agents at JPMorgan Chase, handling millions of real-time customer interactions with 99.99% reliability.',
  },
  {
    title: 'RAG System Design',
    description: 'Architected enterprise RAG knowledge system integrating internal data with LLM responses, ensuring accuracy and compliance in regulated financial environment.',
  },
  {
    title: 'Infrastructure Automation',
    description: 'Built reusable Terraform IaC templates for multi-region AI infrastructure, compressing new LOB onboarding from 6 weeks to 4 days.',
  },
  {
    title: 'Real-time Analytics',
    description: 'Designed custom AI-powered analytics platform ingesting near-real-time contact center data for 12+ Chase product teams and executive dashboards.',
  },
  {
    title: 'Autonomous Agents',
    description: 'Building Skove.app — autonomous agent platform enabling users to deploy background monitoring agents for job listings, flights, rentals, and more.',
  },
  {
    title: 'Voice AI Systems',
    description: 'Developing sophisticated autonomous receptionist handling real-time voice interactions with sub-500ms latency using Pipecat, Deepgram, and Claude Haiku.',
  },
]

export function Impact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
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
    <section id="impact" className="py-20 px-6 relative">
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
              <span className="gradient-text">Proven Impact</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              Quantified outcomes from enterprise AI deployments and innovative system design.
            </p>
          </motion.div>

          {/* Key metrics */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
          >
            {impactMetrics.map((metric, idx) => {
              const Icon = metric.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="glass-effect p-8 rounded-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-400/10 rounded-lg">
                      <Icon size={24} className="text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-3xl font-bold gradient-text mb-1">{metric.value}</div>
                      <div className="font-semibold text-slate-200 mb-2">{metric.label}</div>
                      <p className="text-sm text-slate-400">{metric.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Achievements grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="glass-effect p-6 rounded-xl border border-cyan-400/10 hover:border-cyan-400/30 transition-smooth"
              >
                <h3 className="text-lg font-semibold text-cyan-400 mb-3">{achievement.title}</h3>
                <p className="text-slate-300 leading-relaxed">{achievement.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
