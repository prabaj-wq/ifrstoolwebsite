import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Shield, Zap, Globe, BarChart3, Layers, Brain, ArrowRight,
  Building2, FileText, Database, Lock, Workflow, TrendingUp,
  CheckCircle2, Star, ChevronRight, FileCheck, Landmark, Scale, ClipboardList, Briefcase
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const stats = [
  { value: '30+', label: 'Integrated Modules' },
  { value: '175+', label: 'API Endpoints' },
  { value: '7', label: 'IFRS Standards' },
  { value: '24/7', label: 'Enterprise Support' },
]

const heroFeatures = [
  { icon: Shield, text: 'Enterprise Security' },
  { icon: Brain, text: 'AI-Powered Analytics' },
  { icon: Globe, text: 'Multi-Currency & Multi-Entity' },
  { icon: Lock, text: 'IFRS Compliant' },
]

const mainFeatures = [
  {
    icon: Layers,
    title: 'IFRS Consolidation',
    description: 'Multi-entity financial consolidation with currency translation, intercompany eliminations, NCI calculations, goodwill computation, and ownership structure management.',
    color: 'from-sea-400 to-emerald-500',
    link: '/solutions/consolidation',
  },
  {
    icon: FileText,
    title: 'Lease Accounting (IFRS 16)',
    description: 'Complete lease lifecycle management with 500+ parameters per lease, NPV calculations, modification accounting, scenario modeling, and PDF analysis.',
    color: 'from-blue-400 to-cyan-500',
    link: '/solutions/ifrs16',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Visual query builder, native SQL editor, 12+ chart types, dashboard creation, and multi-database connectivity — no coding required.',
    color: 'from-violet-400 to-purple-500',
    link: '/integrations',
  },
  {
    icon: Brain,
    title: 'AI-Powered Insights',
    description: 'Agentic AI with tool runtime, contract analysis, lease intelligence, and smart selectors powered by Gemini, OpenRouter, and NVIDIA.',
    color: 'from-amber-400 to-orange-500',
    link: '/solutions/ai',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description: 'Visual process designer with ReactFlow, workflow builder, task assignments, ETL pipelines, and scheduled job execution.',
    color: 'from-pink-400 to-rose-500',
    link: '/features',
  },
  {
    icon: Database,
    title: 'Multi-Database Analytics',
    description: 'Connect to PostgreSQL, MariaDB, SQLite, DuckDB, BigQuery, ClickHouse, and REST APIs — all from a single interface.',
    color: 'from-teal-400 to-cyan-500',
    link: '/integrations',
  },
]

const integrations = [
  'Power BI', 'Qlik Sense', 'Microsoft Excel', 'Word & PowerPoint',
  'OData Protocol', 'SharePoint', 'REST APIs', 'SMTP'
]

const testimonials = [
  {
    text: 'Surprisingly easy to pick up. Our team was running consolidations on day one without any training.',
    author: 'Group Financial Controller',
    industry: 'Conglomerate',
  },
  {
    text: 'One platform handles IFRS 16, consolidation, and BI — no more juggling three separate tools.',
    author: 'Head of Financial Reporting',
    industry: 'Manufacturing',
  },
  {
    text: 'Multi-GAAP support means we can produce both local GAAP and IFRS statements from the same data set.',
    author: 'IFRS Compliance Officer',
    industry: 'Banking & Financial Services',
  },
  {
    text: 'Custom axes let us slice financials by region, product line, and segment — without building a custom cube.',
    author: 'CFO',
    industry: 'Retail & E-Commerce',
  },
  {
    text: 'The operational space reporting gives our business units real-time visibility into their financial KPIs.',
    author: 'VP Finance',
    industry: 'Energy & Utilities',
  },
  {
    text: 'We went from SAP BPC to IFRS Tool in under a month. Half the cost, ten times the features.',
    author: 'IT Director',
    industry: 'Healthcare',
  },
]

const scaleCapabilities = [
  { entities: '10 Entities', status: 'Fully Ready', color: 'text-emerald-400' },
  { entities: '100 Entities', status: 'Ready with Minor Degradation', color: 'text-sea-400' },
  { entities: '1,000 Entities', status: 'Optimized Performance', color: 'text-blue-400' },
  { entities: '10,000+ Entities', status: 'Enterprise Architecture', color: 'text-violet-400' },
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sea-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-ocean-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sea-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <AnimatedSection>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-sea-400 animate-pulse" />
                <span className="text-sm text-gray-300">Enterprise Performance Management, Reimagined</span>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="text-white">The Complete</span>
                <br />
                <span className="gradient-text text-glow">EPM Platform</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
                IFRS consolidation, lease accounting, financial reporting, AI-powered analytics,
                and 30+ integrated modules — all in one secure, professional-grade platform.
                Built for finance teams who demand excellence.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link to="/features" className="btn-primary text-base flex items-center gap-2">
                  Explore Features
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary text-base">
                  View Pricing
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {heroFeatures.map((f, i) => (
                  <motion.div
                    key={f.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass-light"
                  >
                    <f.icon className="w-4 h-4 text-sea-400" />
                    <span className="text-sm text-gray-300">{f.text}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1a] to-transparent" />
      </section>

      {/* Stats */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <InteractiveTile key={stat.label} className="glass-card rounded-2xl p-6 text-center glow-border" glowColor="rgba(20, 184, 158, 0.2)">
                  <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </InteractiveTile>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Platform Capabilities</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
              Everything Your Finance Team Needs
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              From IFRS compliance to AI-driven analytics — a unified platform that eliminates 
              tool sprawl and delivers professional-grade financial management.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainFeatures.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.08}>
                <Link to={feature.link}>
                  <InteractiveTile className="glass-card rounded-2xl p-7 h-full group" glowColor="rgba(20, 184, 158, 0.12)">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    <div className="mt-5 flex items-center gap-1 text-sea-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ChevronRight className="w-4 h-4" />
                    </div>
                  </InteractiveTile>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/features" className="btn-secondary inline-flex items-center gap-2">
              View All Features
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Consolidation Highlight */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-radial pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Core Capability</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-6">
                IFRS Consolidation, Done Right
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Our consolidation engine handles multi-entity groups with complex ownership structures, 
                20+ event types, full and non-full goodwill calculations per IFRS 3, currency translation 
                across 150+ currencies, and automated intercompany eliminations.
              </p>
              <div className="space-y-4">
                {[
                  'Ownership Structure Register with 20+ event types',
                  'Full Goodwill & Non-Full Goodwill per IFRS 3',
                  'Automated IC eliminations & NCI calculations',
                  'Consolidation area management & signoff workflows',
                  'Scenario modeling & what-if analysis',
                  'Deferred tax & hyperinflation adjustments',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/solutions/consolidation" className="btn-primary mt-8 inline-flex items-center gap-2">
                Explore Modules
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="glass-card rounded-3xl p-8 glow-border">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'IFRS 16', desc: 'Lease Accounting', IconComp: FileText, link: '/solutions/ifrs16' },
                    { label: 'IFRS 17', desc: 'Insurance Contracts', IconComp: Shield, link: '/features' },
                    { label: 'IFRS 9', desc: 'Financial Instruments', IconComp: BarChart3, link: '/features' },
                    { label: 'IFRS 18', desc: 'Presentation & Disclosure', IconComp: ClipboardList, link: '/features' },
                    { label: 'IAS 16', desc: 'Property, Plant & Equipment', IconComp: Building2, link: '/features' },
                    { label: 'IAS 36', desc: 'Impairment of Assets', IconComp: TrendingUp, link: '/solutions/ias36' },
                  ].map((std) => (
                    <Link key={std.label} to={std.link}>
                      <InteractiveTile className="glass-light rounded-xl p-4 text-center hover:bg-sea-400/10 transition-colors cursor-pointer group" glowColor="rgba(20, 184, 158, 0.2)">
                        <std.IconComp className="w-7 h-7 text-sea-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <div className="text-sm font-bold text-white group-hover:text-sea-400 transition-colors">{std.label}</div>
                        <div className="text-xs text-gray-500 mt-1">{std.desc}</div>
                      </InteractiveTile>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Ecosystem</span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-5">Connects With Everything</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Native integrations with enterprise tools your team already uses.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-4">
              {integrations.map((tool) => (
                <InteractiveTile key={tool} className="glass-card rounded-xl px-6 py-3 flex items-center gap-2" glowColor="rgba(20, 184, 158, 0.15)">
                  <Building2 className="w-4 h-4 text-sea-400" />
                  <span className="text-sm font-medium text-gray-300">{tool}</span>
                </InteractiveTile>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-radial pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Trusted Worldwide</span>
            <h2 className="text-4xl font-bold text-white mt-3">What Our Users Say</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-7 h-full flex flex-col" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6 italic">"{t.text}"</p>
                  <div className="border-t border-white/5 pt-4">
                    <div className="text-sm font-semibold text-white">{t.author}</div>
                    <div className="text-xs text-gray-500">{t.industry}</div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <InteractiveTile className="glass-card rounded-3xl p-12 sm:p-16 text-center glow-border relative overflow-hidden" glowColor="rgba(20, 184, 158, 0.15)">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-sea-400 to-transparent" />
              <Zap className="w-12 h-12 text-sea-400 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Ready to Transform Your Finance Operations?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Join finance teams worldwide who trust IFRS Tool
                for their IFRS compliance and financial reporting needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary text-base flex items-center gap-2">
                  Schedule a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary text-base">
                  View Pricing
                </Link>
              </div>
            </InteractiveTile>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
