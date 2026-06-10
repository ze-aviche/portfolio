'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { icon: Github, href: 'https://github.com/ze-aviche', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/avinash-chennamadhav-007ab512b', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:chavinash0419@gmail.com', label: 'Email' },
  ]

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-cyan-400/10 py-12 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* CTA Section */}
        <div className="mb-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to build <span className="gradient-text">AI-driven solutions?</span>
          </h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Let's discuss how agentic AI and enterprise-grade LLM systems can transform your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:chavinash0419@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-smooth inline-flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Get in Touch
            </a>
            <a
              href="https://linkedin.com/in/avinash-chennamadhav-007ab512b"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-cyan-400/50 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400/10 transition-smooth inline-flex items-center justify-center gap-2"
            >
              <Linkedin size={18} />
              Connect on LinkedIn
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-8 pb-8 border-b border-cyan-400/10">
          {links.map((link, idx) => {
            const Icon = link.icon
            return (
              <motion.a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                className="p-3 bg-cyan-400/10 hover:bg-cyan-400/20 rounded-lg transition-smooth group"
              >
                <Icon size={20} className="text-cyan-400 group-hover:text-cyan-300" />
              </motion.a>
            )
          })}
        </div>

        {/* Bottom info */}
        <div className="text-center">
          <p className="text-slate-400 text-sm mb-2">
            📍 Allen, Texas | 📧 chavinash0419@gmail.com | 📱 732-306-7883
          </p>
          <p className="text-slate-500 text-xs">
            © {currentYear} Avinash Chennamadhav. AI Architect & FinTech Conversational AI Specialist.
          </p>
          <p className="text-slate-600 text-xs mt-2">
            Building production-grade LLM systems and autonomous agents at enterprise scale.
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
