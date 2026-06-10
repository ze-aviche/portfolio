'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'

export function Hero() {
  const metrics = [
    { value: '32%', label: 'Call Deflection', sublabel: 'via agentic AI' },
    { value: '99.99%', label: 'Pipeline Reliability', sublabel: 'multi-region' },
    { value: '18+', label: 'Years Enterprise AI', sublabel: 'CCaaS specialist' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Main headline */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={20} className="text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400">AI Architect · FinTech Specialist</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Agentic AI at
            <span className="gradient-text"> Enterprise Scale</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            Building production-grade LLM/RAG systems, agentic orchestration frameworks, and AI-driven contact center platforms for Fortune 500 financial institutions. 18 years of cloud infrastructure, compliance, and conversational AI expertise.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-16">
          <a 
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/50 transition-smooth"
          >
            View My Work
            <ArrowRight size={18} />
          </a>
          <a 
            href="https://github.com/ze-aviche"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-cyan-400/50 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400/10 transition-smooth"
          >
            GitHub Profile
          </a>
        </motion.div>

        {/* Key metrics */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="glass-effect p-6 rounded-xl"
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 mb-1">
                {metric.label}
              </div>
              <div className="text-xs text-slate-400">
                {metric.sublabel}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
