import { motion } from 'framer-motion'
import {
  Layers, FileText, BarChart3, Brain, Workflow, Database, Shield,
  Calculator, Briefcase, Users, TrendingUp, FileSearch, Settings, GitBranch,
  Building2, Globe, Bell, Cpu, PieChart, BookOpen, Target, Lock, Zap,
  ArrowRight, ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const modules = [
  {
    icon: Layers,
    name: 'IFRS Consolidation',
    tagline: 'Multi-entity group consolidation engine',
    color: 'from-sea-400 to-emerald-500',
    features: [
      'Multi-entity consolidation with unlimited hierarchy depth',
      'Ownership Structure Register with 20+ event types',
      'Full Goodwill & Non-Full Goodwill per IFRS 3',
      'Currency translation across 150+ currencies',
      'Automated intercompany eliminations',
      'NCI calculations with multiple methods',
      'Consolidation area management',
      'Deferred tax provisioning',
      'Period-over-period rollforward',
      'Scenario modeling & what-if analysis',
      'Signoff workflow & diagnostics',
      'Disclosure note generation',
    ],
  },
  {
    icon: FileText,
    name: 'IFRS 16 — Lease Accounting',
    tagline: 'Complete lease lifecycle management',
    color: 'from-blue-400 to-cyan-500',
    features: [
      '500+ configurable parameters per lease',
      'NPV & present value calculations',
      'Lease classification (finance/operating)',
      'Modification accounting & remeasurement',
      'Impairment testing',
      'Automated journal generation',
      'FX translation across lease schedules',
      'Invoice reconciliation',
      'Scenario modeling',
      'PDF lease analysis',
      'Location mapping',
      'Lessor accounting support',
      'Excel import/export with templates',
      'Custom report builder',
    ],
  },
  {
    icon: Shield,
    name: 'IFRS 17 — Insurance Contracts',
    tagline: 'Insurance contract accounting engine',
    color: 'from-violet-400 to-purple-500',
    features: [
      'Contractual Service Margin (CSM) calculation',
      'Risk adjustment measurement',
      'Loss component tracking',
      'Reinsurance contract handling',
      'General Measurement Model',
      'Premium Allocation Approach',
      'Transition approach support',
    ],
  },
  {
    icon: BarChart3,
    name: 'IFRS 9 — Financial Instruments',
    tagline: 'Classification, measurement & ECL modeling',
    color: 'from-amber-400 to-orange-500',
    features: [
      'Financial instrument classification',
      'Expected Credit Loss (ECL) modeling',
      'Three-stage impairment model',
      'Fair value measurement',
      'Hedge accounting support',
      'Amortized cost calculation',
    ],
  },
  {
    icon: BookOpen,
    name: 'IFRS 18 — Presentation & Disclosure',
    tagline: 'Financial statement presentation',
    color: 'from-pink-400 to-rose-500',
    features: [
      'Structured financial statement presentation',
      'Disclosure note generation',
      'Subtotals & classification',
      'Minimum line item requirements',
      'Comparative period handling',
    ],
  },
  {
    icon: Calculator,
    name: 'PP&E — IAS 16',
    tagline: 'Property, Plant & Equipment management',
    color: 'from-teal-400 to-cyan-500',
    features: [
      'Asset register with full lifecycle',
      'Multiple depreciation methods',
      'Component accounting',
      'Revaluation model support',
      'Disposal & derecognition',
      'Subsequent expenditure handling',
    ],
  },
  {
    icon: TrendingUp,
    name: 'Asset Impairment — IAS 36',
    tagline: 'Impairment testing & recoverable amount',
    color: 'from-red-400 to-rose-500',
    features: [
      'Recoverable amount calculation',
      'Value in use computation',
      'Fair value less costs of disposal',
      'Cash-generating unit (CGU) testing',
      'Goodwill allocation & impairment',
      'Reversal of impairment losses',
    ],
  },
  {
    icon: Building2,
    name: 'PPA — Purchase Price Allocation',
    tagline: 'Business combination accounting',
    color: 'from-indigo-400 to-violet-500',
    features: [
      'Identifiable asset recognition',
      'Fair value measurement at acquisition',
      'Goodwill calculation',
      'Deferred tax recognition',
      'Non-controlling interest measurement',
      'Excel template import/export',
    ],
  },
  {
    icon: BarChart3,
    name: 'Query Space — BI Analytics',
    tagline: 'Visual query builder & dashboard platform',
    color: 'from-cyan-400 to-blue-500',
    features: [
      'Drag-and-drop visual query builder',
      'Native SQL editor with syntax highlighting',
      '12+ chart types (bar, line, pie, scatter, etc.)',
      'Multi-database connectivity (7+ engines)',
      'Dashboard creation & management',
      'Folder organization & team sharing',
      'Query variables for dynamic reports',
      'Execution caching & logging',
      'Notebooks for exploratory analysis',
    ],
  },
  {
    icon: Brain,
    name: 'AI Intelligence',
    tagline: 'AI-powered financial insights',
    color: 'from-amber-400 to-yellow-500',
    features: [
      'Agentic AI with tool runtime',
      'Session memory & context awareness',
      'Contract AI analyzer',
      'Lease intelligence insights',
      'Smart entity selector',
      'Multi-provider (Gemini, OpenRouter, NVIDIA)',
    ],
  },
  {
    icon: Workflow,
    name: 'Process Builder',
    tagline: 'Visual workflow & process automation',
    color: 'from-rose-400 to-pink-500',
    features: [
      'Visual node/edge process designer',
      'Financial process orchestration',
      'Custom workflow creation',
      'Task assignment & tracking',
      'Process templates library',
      'Flow control & conditional logic',
    ],
  },
  {
    icon: PieChart,
    name: 'Financial Statements',
    tagline: 'Balance sheet, P&L, cash flow & ratios',
    color: 'from-emerald-400 to-green-500',
    features: [
      'Balance sheet generation',
      'Profit & Loss statement',
      'Cash flow statement',
      'Financial ratio analysis',
      'Budget vs. actual variance',
      'Working capital analysis',
      'Segment reporting',
      'KPI tracking',
    ],
  },
  {
    icon: Database,
    name: 'Data Management',
    tagline: 'Multi-database connectivity & ETL',
    color: 'from-sky-400 to-blue-500',
    features: [
      'PostgreSQL, MariaDB, SQLite connectivity',
      'DuckDB, BigQuery, ClickHouse support',
      'REST API data sources',
      'ETL pipeline management',
      'Data connector engine with auto-mapping',
      'Trial balance import',
      'Excel data import/export',
    ],
  },
  {
    icon: Briefcase,
    name: 'Business Operations',
    tagline: 'AR, vendors, inventory & contracts',
    color: 'from-orange-400 to-amber-500',
    features: [
      'Accounts receivable & aging analysis',
      'Customer & vendor management',
      'Purchase orders & bills',
      'Inventory management',
      'Contract management with AI',
      'Bank reconciliation',
      'Forex rate management',
    ],
  },
  {
    icon: Lock,
    name: 'Security & Administration',
    tagline: 'Enterprise-grade security controls',
    color: 'from-slate-400 to-gray-500',
    features: [
      'JWT + TOTP 2FA + Passkey auth',
      'SSO (SAML/OAuth) integration',
      'Role-based access control (RBAC)',
      'Comprehensive audit trail',
      'Admin IP allowlisting',
      'Database-per-tenant isolation',
      'Security headers (HSTS, CSP, XSS)',
      'Redis session management',
    ],
  },
  {
    icon: Globe,
    name: 'Integrations & Office Add-ins',
    tagline: 'Connect with enterprise tools',
    color: 'from-lime-400 to-green-500',
    features: [
      'Power BI connector (OData APIs)',
      'Qlik Sense/Cloud connector',
      'IFRS Pro Excel add-in (UDFs)',
      'Word & PowerPoint add-ins',
      'OData protocol support',
      '175+ REST API endpoints',
    ],
  },
]

export default function Modules() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Platform Modules</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            <span className="gradient-text">30+ Modules</span>, One Platform
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each module is purpose-built for its domain, yet deeply integrated with the entire platform.
            No point solutions — everything works together.
          </p>
        </AnimatedSection>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod, i) => (
            <AnimatedSection key={mod.name} delay={i * 0.04}>
              <InteractiveTile className="glass-card rounded-2xl p-7 h-full group" glowColor="rgba(20, 184, 158, 0.08)">
                <div className="flex items-start gap-5">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <mod.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-white mb-1">{mod.name}</h3>
                    <p className="text-sm text-sea-400 mb-4">{mod.tagline}</p>
                    <div className="space-y-2">
                      {mod.features.map((f) => (
                        <div key={f} className="flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-sea-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-400">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </InteractiveTile>
            </AnimatedSection>
          ))}
        </div>

        {/* Architecture Note */}
        <AnimatedSection className="mt-20">
          <InteractiveTile className="glass-card rounded-3xl p-10 sm:p-12" glowColor="rgba(20, 184, 158, 0.1)">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Built Different</span>
                <h2 className="text-3xl font-bold text-white mt-3 mb-4">
                  One Platform, Not a Patchwork
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Unlike competitors who stitch together acquisitions, every module in IFRS Tool 
                  is built on a shared data model, security framework, and integration layer. Changes in 
                  one module automatically flow to all others — no double-entry, no data silos.
                </p>
                <div className="space-y-3">
                  {[
                    'Shared multi-dimensional data model (Entity, Account, Currency, Time)',
                    'Single sign-on across all modules with unified RBAC',
                    'Real-time data flow between consolidation, reporting, and analytics',
                    'Open API layer exposing all module functionality',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-sea-400 mt-2 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-light rounded-2xl p-8">
                <div className="grid grid-cols-3 gap-3 text-center">
                  {['Consolidation', 'Reporting', 'Analytics', 'AI', 'Workflows', 'Security'].map((mod) => (
                    <div key={mod} className="glass rounded-xl p-3 hover:bg-sea-400/10 transition-colors">
                      <span className="text-xs font-medium text-gray-300">{mod}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sea-400/10 border border-sea-400/20">
                    <Zap className="w-4 h-4 text-sea-400" />
                    <span className="text-xs font-medium text-sea-400">Shared Data Layer</span>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="mt-16 text-center">
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Explore Modules In Person <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  )
}
