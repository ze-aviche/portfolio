import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Avinash Chennamadhav - AI Architect & FinTech Contact Center AI Specialist',
  description: 'AI Architect & FinTech Contact Center AI Specialist | Agentic AI Systems | LLM/RAG Design | Enterprise-Grade Cloud Infrastructure',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏗️</text></svg>',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#06b6d4" />
      </head>
      <body className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900">
        {children}
      </body>
    </html>
  )
}
