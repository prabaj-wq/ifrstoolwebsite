import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Layers, Database, Shield, Server, Zap, Globe, 
  BarChart3, FileSpreadsheet, Calculator, BookOpen,
  ArrowRight, CheckCircle2, Lock, Cpu, Cloud, Monitor
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const capabilities = [
  {
    icon: <Database className="w-6 h-6" />,
    title: 'Unified Data Model',
    description: 'Single source of truth across all IFRS standards. Journals flow from individual modules through trial balance to consolidated financial statements.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Real-time Processing',
    description: 'Event-sourced calculations with instant recalculation. Every change propagates through the connected module ecosystem.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Enterprise Security',
    description: 'JWT authentication, two-factor auth, passkeys, SSO integration, role-based access control, and complete company-level data isolation.',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Multi-tenant Architecture',
    description: 'Each company operates in complete isolation with its own database schema. Schema warmup ensures consistency across all tenants.',
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: 'API-first Design',
    description: 'Every feature accessible via REST APIs. Power BI, Qlik, Excel add-ins, and custom integrations connect through a unified API layer.',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'AI-Powered Intelligence',
    description: 'Multi-provider LLM integration with agentic analysis, contract intelligence, and contextual guidance across all modules.',
  },
]

const architectureLayers = [
  { name: 'Access Layer', items: ['OS Desktop', 'Mobile PWA', 'Excel Add-in', 'API'], color: 'from-blue-500/20 to-blue-600/10' },
  { name: 'Intelligence Layer', items: ['AI Assistant', 'Dashboards', 'Report Studio', 'Analytics'], color: 'from-purple-500/20 to-purple-600/10' },
  { name: 'Consolidation Layer', items: ['Ownership/OSR', 'IC Elimination', 'NCI', 'Goodwill', 'FX'], color: 'from-amber-500/20 to-amber-600/10' },
  { name: 'Standards Layer', items: ['IFRS 16', 'IAS 16', 'IAS 36', 'IFRS 9', 'IFRS 17', 'IFRS 18'], color: 'from-sea-500/20 to-sea-600/10' },
  { name: 'Core Layer', items: ['Trial Balance', 'Journals', 'Chart of Accounts', 'Fiscal Management'], color: 'from-emerald-500/20 to-emerald-600/10' },
]

const flowSteps = [
  'Data Entry', 'Journals', 'Trial Balance', 'Consolidation', 'Eliminations', 'Statements', 'Reports', 'Excel'
]

export default function PlatformOverview() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Layers className="w-4 h-4" />
              Platform Overview
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              The Complete Enterprise{' '}
              <span className="gradient-text">Financial Platform</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A comprehensive IFRS compliance and financial consolidation platform 
              with 30+ integrated modules, AI-powered intelligence, and enterprise-grade security.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-white text-center mb-12">Platform Architecture</h2>
            <div className="space-y-3">
              {architectureLayers.map((layer, i) => (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`glass-card rounded-xl p-5 bg-gradient-to-r ${layer.color}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="md:w-48 font-semibold text-white text-sm">{layer.name}</div>
                    <div className="flex flex-wrap gap-2">
                      {layer.items.map((item) => (
                        <span key={item} className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-gray-300 border border-white/5">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-white text-center mb-4">Key Capabilities</h2>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Built from the ground up for professional finance teams requiring comprehensive IFRS compliance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-sea-400/10 flex items-center justify-center text-sea-400 mb-4">
                    {cap.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{cap.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{cap.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-white text-center mb-4">Connected Module Ecosystem</h2>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Every module connects through a centralized journal engine and shared trial balance, 
              ensuring data flows seamlessly from entry to consolidated financial statements.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {flowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-3 text-sm font-medium text-white">
                    {step}
                  </div>
                  {i < flowSteps.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-sea-400 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-white text-center mb-12">Deployment Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Server className="w-6 h-6" />, title: 'Docker Compose', desc: 'Full stack deployment with PostgreSQL, Redis, and all services. One command to launch.' },
                { icon: <Cloud className="w-6 h-6" />, title: 'Cloud', desc: 'Deploy to Render, Railway, or any cloud provider. Includes managed database options.' },
                { icon: <Monitor className="w-6 h-6" />, title: 'Desktop App', desc: 'Native Windows application built with Python and WebView2. Standalone .exe deployment.' },
              ].map((opt, i) => (
                <motion.div
                  key={opt.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-sea-400/10 flex items-center justify-center text-sea-400 mx-auto mb-4">
                    {opt.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{opt.title}</h3>
                  <p className="text-sm text-gray-400">{opt.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="text-center glass-card rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">Experience the Platform</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              See how the IFRS Tool can transform your financial reporting and compliance workflows.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Request Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/modules" className="btn-secondary flex items-center gap-2">
                Explore Modules <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
