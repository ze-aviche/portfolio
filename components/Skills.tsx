'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    category: 'AI Architecture',
    skills: ['Agentic AI Systems', 'RAG Design', 'LLM Orchestration', 'Prompt Engineering', 'Vector Search', 'MCP/A2A Protocols'],
  },
  {
    category: 'Generative AI Platforms',
    skills: ['Claude (Anthropic)', 'Amazon Bedrock', 'Google Vertex AI', 'OpenAI', 'GitHub Copilot', 'Windsurf IDE'],
  },
  {
    category: 'Cloud & Infrastructure',
    skills: ['AWS (Lambda, API GW, Bedrock, SageMaker, Kinesis, DynamoDB)', 'GCP', 'Terraform', 'CloudFormation', 'Docker', 'Kubernetes'],
  },
  {
    category: 'MLOps / LLMOps',
    skills: ['Model Evaluation', 'Drift Detection', 'Observability', 'CI/CD for AI', 'GitHub Actions', 'AWS CodePipeline'],
  },
  {
    category: 'CCaaS & CX AI',
    skills: ['Genesys Cloud CX', 'Amazon Connect', 'Amazon Lex', 'NLU/NLP', 'IVR Automation', 'Real-time Agent Assist'],
  },
  {
    category: 'FinTech & Compliance',
    skills: ['SOC 2 Compliance', 'JWT/OAuth', 'AWS WAF', 'Secrets Management', 'TLS Encryption', 'Enterprise-grade Security'],
  },
  {
    category: 'Full-Stack Engineering',
    skills: ['React', 'Node.js', 'TypeScript', 'Python', 'Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Snowflake', 'Tableau'],
  },
  {
    category: 'Development Tools',
    skills: ['Claude Code', 'GitHub', 'Git', 'VS Code', 'JetBrains IDE', 'ChatGPT-4', 'Perplexity'],
  },
]

export function Skills() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section header */}
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Core Competencies</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              Expertise across AI systems, enterprise cloud infrastructure, and full-stack engineering at scale.
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="glass-effect p-6 rounded-xl"
              >
                <h3 className="text-lg font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-cyan-500 rounded" />
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skillIdx}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 bg-slate-800/50 text-slate-300 text-sm rounded-lg border border-cyan-400/20 hover:border-cyan-400/50 hover:text-cyan-300 transition-smooth cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
