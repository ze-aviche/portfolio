'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ExternalLink, Github } from 'lucide-react'

interface ProjectCardProps {
  title: string
  shortDesc: string
  fullDesc: string
  architecture: string[]
  aiTools: string[]
  aiConcepts: string[]
  metrics?: { label: string; value: string }[]
  links: { label: string; url: string; icon: string }[]
  image?: string
  tags?: string[]
}

export function ProjectCard(props: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      layout
      className="glass-effect rounded-xl overflow-hidden cursor-pointer transition-smooth"
      onClick={() => setIsExpanded(!isExpanded)}
      whileHover={{ y: -4 }}
    >
      {/* Header */}
      <div className="p-6 border-b border-cyan-400/10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-cyan-400 mb-2">{props.title}</h3>
            <p className="text-slate-300">{props.shortDesc}</p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={24} className="text-cyan-400" />
          </motion.div>
        </div>

        {/* Tags */}
        {props.tags && (
          <div className="flex flex-wrap gap-2">
            {props.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-cyan-400/10 text-cyan-300 text-xs rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Expandable content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900/30"
          >
            <div className="p-6 space-y-6">
              {/* Full description */}
              <div>
                <h4 className="text-sm font-bold text-cyan-300 mb-2 uppercase tracking-wide">Overview</h4>
                <p className="text-slate-300 leading-relaxed">{props.fullDesc}</p>
              </div>

              {/* Architecture */}
              <div>
                <h4 className="text-sm font-bold text-cyan-300 mb-3 uppercase tracking-wide">Architecture Stack</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {props.architecture.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-300 text-sm">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Tools */}
              <div>
                <h4 className="text-sm font-bold text-cyan-300 mb-3 uppercase tracking-wide">AI Tools & Models</h4>
                <div className="flex flex-wrap gap-2">
                  {props.aiTools.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-cyan-500/20 text-cyan-200 text-xs rounded font-mono border border-cyan-400/30">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Concepts */}
              <div>
                <h4 className="text-sm font-bold text-cyan-300 mb-3 uppercase tracking-wide">AI Concepts Applied</h4>
                <div className="flex flex-wrap gap-2">
                  {props.aiConcepts.map((concept, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-purple-500/20 text-purple-200 text-xs rounded font-mono border border-purple-400/30">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              {props.metrics && (
                <div>
                  <h4 className="text-sm font-bold text-cyan-300 mb-3 uppercase tracking-wide">Impact</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {props.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-slate-800/50 p-3 rounded">
                        <div className="text-2xl font-bold text-cyan-400">{metric.value}</div>
                        <div className="text-xs text-slate-400 mt-1">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Links */}
              <div className="flex gap-3 pt-4 border-t border-cyan-400/10">
                {props.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 rounded font-semibold text-sm transition-smooth border border-cyan-400/30"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {link.icon === 'external' ? <ExternalLink size={16} /> : <Github size={16} />}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
