import { Header, Hero, Projects, Skills, Impact, Footer } from '@/components'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900">
      <Header />
      
      {/* Skip space for fixed header */}
      <div className="pt-16" />
      
      <Hero />
      <Projects />
      <Skills />
      <Impact />
      <Footer />
    </main>
  )
}
