'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 glass-effect"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg flex items-center justify-center font-bold text-slate-900">
            AC
          </div>
          <div>
            <p className="text-sm font-semibold text-cyan-400">Avinash Chennamadhav</p>
            <p className="text-xs text-slate-400">AI Architect & FinTech Contact Center AI Specialist</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#projects" className="text-sm text-slate-300 hover:text-cyan-400 transition-smooth">Projects</a>
          <a href="#skills" className="text-sm text-slate-300 hover:text-cyan-400 transition-smooth">Skills</a>
          <a href="#impact" className="text-sm text-slate-300 hover:text-cyan-400 transition-smooth">Impact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a 
            href="https://github.com/ze-aviche" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:bg-cyan-400/10 rounded-lg transition-smooth"
          >
            <Github size={18} className="text-slate-300 hover:text-cyan-400" />
          </a>
          <a 
            href="https://linkedin.com/in/avinash-chennamadhav-007ab512b" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:bg-cyan-400/10 rounded-lg transition-smooth"
          >
            <Linkedin size={18} className="text-slate-300 hover:text-cyan-400" />
          </a>
          <a 
            href="mailto:chavinash0419@gmail.com"
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-smooth"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.header>
  )
}
