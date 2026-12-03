import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Shield, BarChart3, Brain, Monitor, FileSpreadsheet, Smartphone,
  BookOpen, Building2, Cpu, Newspaper, Layers, PieChart, Bot, Table2,
  Lock, KeyRound, Fingerprint, UserCheck, Building, ScrollText,
  Database, Server, Container, Globe, ArrowRight, ChevronRight, CheckCircle2,
  Zap, TrendingUp, Workflow, GitBranch
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

function useCountUp(end: number, duration = 2000, start = 0) {
  const [count, setCount] = useState(start)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let startTime = 0
    const step = (ts: number) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      setCount(Math.floor(progress * (end - start) + start))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, end, duration, start])

  return { count, ref }
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value)
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-slate-400 text-sm">{label}</div>
    </div>
  )
}

const platformCards = [
  { icon: BookOpen, title: 'IFRS Compliance', desc: 'IFRS 16, 9, 17, 18, IAS 16, 36, 38 — full standard coverage with 500+ lease parameters, NPV, ROU assets, and real-time event tracking.' },
  { icon: Building2, title: 'Financial Consolidation', desc: 'Multi-entity consolidation with a 31-node DAG engine, NCI calculations, goodwill, eliminations, and the Ownership Structure Register.' },
  { icon: Brain, title: 'AI-Powered Intelligence', desc: 'Multi-provider LLM integration, contract analysis, agentic workflows, and an intelligent assistant across your entire platform.' },
  { icon: Monitor, title: 'OS Desktop Environment', desc: 'Desktop-class experience with 15 integrated applications — journals, trial balance, fixed assets, reports, and more.' },
  { icon: FileSpreadsheet, title: 'Report Studio', desc: 'Semantic reporting with a built-in formula engine, Excel & PowerPoint export, and real-time data binding.' },
  { icon: Smartphone, title: 'Mobile-First Design', desc: 'Full PWA with QR scanning, responsive dashboards, and native-feel interfaces for on-the-go finance teams.' },
]

const flowSteps = [
  'Data Entry', 'Journals', 'Trial Balance', 'Consolidation',
  'Eliminations', 'Financial Statements', 'Reports', 'Excel'
]

const moduleCards = [
  { icon: BookOpen, label: 'IFRS 16', color: '#14b89e' },
  { icon: Layers, label: 'IAS 16', color: '#38bdf8' },
  { icon: Building2, label: 'Consolidation', color: '#a78bfa' },
  { icon: Newspaper, label: 'Journals', color: '#f59e0b' },
  { icon: PieChart, label: 'Assets', color: '#f472b6' },
  { icon: BarChart3, label: 'Reports', color: '#34d399' },
  { icon: Bot, label: 'AI Assistant', color: '#818cf8' },
  { icon: Table2, label: 'Excel Integration', color: '#22d3ee' },
]

const securityFeatures = [
  { icon: Lock, label: 'JWT Authentication' },
  { icon: Shield, label: 'Two-Factor Auth' },
  { icon: Fingerprint, label: 'Passkeys / WebAuthn' },
  { icon: KeyRound, label: 'SSO Integration' },
  { icon: UserCheck, label: 'RBAC Permissions' },
  { icon: Building, label: 'Company Isolation' },
  { icon: ScrollText, label: 'Audit Trails' },
]

const techStack = [
  { icon: Server, label: 'Python FastAPI', desc: 'High-performance async backend' },
  { icon: Globe, label: 'React + TypeScript', desc: 'Modern frontend framework' },
  { icon: Database, label: 'PostgreSQL', desc: 'Enterprise-grade database' },
  { icon: Zap, label: 'Redis', desc: 'Caching & real-time pub/sub' },
  { icon: Container, label: 'Docker', desc: 'Containerized deployment' },
  { icon: Smartphone, label: 'Progressive Web App', desc: 'Installable on any device' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] overflow-hidden">
      {/* ───── HERO ───── */}
      <section className="relative min-h-screen flex items-center justify-center bg-grid">
        <div className="absolute inset-0 bg-radial-large pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#14b89e]/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24 pb-20">
          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm text-[#14b89e]">
                <Zap className="w-3.5 h-3.5" />
                Enterprise Performance Management Platform
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.08]">
                Enterprise Financial<br />
                <span className="gradient-text text-glow">Intelligence</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                The complete IFRS compliance and consolidation platform.
                Financial reporting, lease accounting, and AI-driven analytics
                — unified in one secure, multi-tenant system.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link to="/contact" className="btn-primary flex items-center gap-2 text-lg">
                  Request Demo <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/product/platform" className="btn-secondary flex items-center gap-2 text-lg">
                  View Platform <ChevronRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                <StatCounter value={30} suffix="+" label="Integrated Modules" />
                <StatCounter value={500} suffix="+" label="Lease Parameters" />
                <StatCounter value={28} suffix="" label="Node Consolidation Engine" />
                <StatCounter value={4} suffix="" label="Multi-Provider AI" />
              </div>
            </motion.div>
          </AnimatedSection>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1a] to-transparent" />
      </section>

      {/* ───── TRUSTED BY ───── */}
      <section className="py-16 border-t border-white/5">
        <AnimatedSection>
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-slate-500 text-sm uppercase tracking-widest mb-8">Built for professional finance teams worldwide</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {['Big Four Advisory', 'Multinational Corporates', 'Asset Managers', 'Private Equity', 'Insurance Groups', 'Public Sector'].map((label) => (
                <div key={label} className="flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-[#14b89e]" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ───── PLATFORM OVERVIEW ───── */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-radial pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                One Platform. <span className="gradient-text">Every Standard.</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">
                From journal entry to boardroom presentation — a connected ecosystem for modern finance.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {platformCards.map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full shimmer-border">
                  <div className="w-12 h-12 rounded-xl bg-[#14b89e]/10 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-[#14b89e]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-white">{card.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Connected <span className="gradient-text">Platform Flow</span>
              </h2>
              <p className="text-slate-400 text-lg">Data flows seamlessly from entry to reporting.</p>
            </div>
          </AnimatedSection>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {flowSteps.map((step, i) => (
              <AnimatedSection key={step} delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-3 text-sm font-medium text-white flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-[#14b89e]" />
                    {step}
                  </div>
                  {i < flowSteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#14b89e]/50 shrink-0" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───── KEY MODULES ───── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Core <span className="gradient-text">Modules</span>
              </h2>
              <p className="text-slate-400 text-lg">30+ integrated modules — here are the essentials.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {moduleCards.map((m, i) => (
              <AnimatedSection key={m.label} delay={i * 0.06} direction="scale">
                <div className="glass-card rounded-2xl p-6 text-center group cursor-pointer">
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${m.color}15` }}
                  >
                    <m.icon className="w-7 h-7" style={{ color: m.color }} />
                  </div>
                  <span className="text-sm font-medium text-slate-300">{m.label}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ENTERPRISE SECURITY ───── */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="absolute inset-0 bg-radial pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Enterprise <span className="gradient-text">Security</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">
                Bank-grade security with full multi-tenant isolation and compliance-ready audit trails.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {securityFeatures.map((f, i) => (
              <AnimatedSection key={f.label} delay={i * 0.06} direction="scale">
                <div className="glass-card rounded-xl p-5 flex flex-col items-center text-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#14b89e]/10 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-[#14b89e]" />
                  </div>
                  <span className="text-xs font-medium text-slate-300">{f.label}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───── TECHNOLOGY ───── */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Built on <span className="gradient-text">Modern Tech</span>
              </h2>
              <p className="text-slate-400 text-lg">Battle-tested stack for performance, reliability, and scale.</p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {techStack.map((t, i) => (
              <AnimatedSection key={t.label} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#14b89e]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <t.icon className="w-5 h-5 text-[#14b89e]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-0.5">{t.label}</div>
                    <div className="text-xs text-slate-500">{t.desc}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="py-28 relative">
        <div className="absolute inset-0 bg-radial-large pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Ready to transform<br />
              <span className="gradient-text">your financial reporting?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-lg mx-auto">
              Join finance teams using IFRS Tool to close faster, report smarter, and stay compliant.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2 text-lg">
                Request Demo <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-secondary flex items-center gap-2 text-lg">
                Contact Sales <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
