import { motion } from 'framer-motion'
import {
  FileText, Calculator, BookOpen, Layers, GitBranch, Users, TrendingUp,
  Globe, BarChart3, FileSearch, Table2, Workflow, Database, Briefcase,
  ArrowRight, ChevronRight, ArrowUpRight, Building2, Shield, PieChart,
  Zap, DollarSign, Boxes, ClipboardList, AreaChart, Cpu
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const coreModules = [
  { icon: FileText, name: 'IFRS 16 Leases', tagline: 'Comprehensive lease accounting with 500+ parameters', color: 'from-blue-400 to-cyan-500', route: '/modules/ifrs16' },
  { icon: Calculator, name: 'IAS 16 PP&E', tagline: 'Property, plant & equipment lifecycle management', color: 'from-teal-400 to-cyan-500', route: '/modules/ias16' },
  { icon: BookOpen, name: 'Asset Register', tagline: 'Unified asset tracking with QR codes', color: 'from-emerald-400 to-green-500', route: '/modules/asset-register' },
  { icon: ClipboardList, name: 'Journals', tagline: 'Enterprise journal engine with workflow', color: 'from-violet-400 to-purple-500', route: '/modules/journals' },
  { icon: Layers, name: 'Consolidation', tagline: '28-node DAG consolidation engine', color: 'from-sea-400 to-emerald-500', route: '/modules/consolidation' },
  { icon: GitBranch, name: 'IC Cockpit', tagline: 'Intercompany elimination cockpit', color: 'from-indigo-400 to-violet-500', route: '/modules/ic-cockpit' },
  { icon: Building2, name: 'Ownership / OSR', tagline: 'Ownership structure register', color: 'from-amber-400 to-orange-500', route: '/modules/ownership-osr' },
  { icon: Users, name: 'NCI', tagline: 'Non-controlling interest calculations', color: 'from-rose-400 to-pink-500', route: '/modules/nci' },
  { icon: TrendingUp, name: 'Goodwill', tagline: 'Goodwill calculation & management', color: 'from-pink-400 to-rose-500', route: '/modules/goodwill' },
  { icon: Globe, name: 'FX / Currency', tagline: 'Foreign currency translation', color: 'from-cyan-400 to-blue-500', route: '/modules/fx-currency' },
  { icon: BarChart3, name: 'Dashboards', tagline: 'Financial dashboards & analytics', color: 'from-sky-400 to-blue-500', route: '/modules/dashboards' },
  { icon: FileSearch, name: 'Report Studio', tagline: 'Semantic report builder', color: 'from-orange-400 to-amber-500', route: '/modules/report-studio' },
  { icon: Table2, name: 'Excel Integration', tagline: 'Live editing & export', color: 'from-green-400 to-emerald-500', route: '/modules/excel-integration' },
  { icon: Workflow, name: 'Process / Workflow', tagline: '26 process types, DAG execution', color: 'from-rose-400 to-pink-500', route: '/modules/process-workflow' },
]

const additionalModules = [
  { icon: TrendingUp, name: 'IAS 36 Impairment', color: 'from-red-400 to-rose-500' },
  { icon: Cpu, name: 'IAS 38 Intangible Assets', color: 'from-purple-400 to-violet-500' },
  { icon: DollarSign, name: 'IFRS 9 Financial Instruments', color: 'from-amber-400 to-orange-500' },
  { icon: Shield, name: 'IFRS 17 Insurance Contracts', color: 'from-violet-400 to-purple-500' },
  { icon: PieChart, name: 'IFRS 18 Presentation & Disclosure', color: 'from-pink-400 to-rose-500' },
  { icon: Database, name: 'Bank Reconciliation', color: 'from-sky-400 to-blue-500' },
  { icon: Boxes, name: 'Inventory Management', color: 'from-teal-400 to-emerald-500' },
  { icon: Briefcase, name: 'AR / AP', color: 'from-orange-400 to-amber-500' },
  { icon: AreaChart, name: 'Budget Management', color: 'from-green-400 to-cyan-500' },
  { icon: Building2, name: 'PPA (Purchase Price Allocation)', color: 'from-indigo-400 to-violet-500' },
  { icon: Database, name: 'ETL Pipeline', color: 'from-slate-400 to-gray-500' },
  { icon: PieChart, name: 'Query Space & Analytics', color: 'from-cyan-400 to-blue-500' },
  { icon: BarChart3, name: 'BI Integration', color: 'from-lime-400 to-green-500' },
]

const flowSteps = [
  { from: 'ETL Pipeline', to: 'Asset Register', label: 'Ingest data' },
  { from: 'Asset Register', to: 'IAS 16 PP&E', label: 'Asset lifecycle' },
  { from: 'IFRS 16 Leases', to: 'Journals', label: 'Auto-post' },
  { from: 'Journals', to: 'IC Cockpit', label: 'IC entries' },
  { from: 'IC Cockpit', to: 'Consolidation', label: 'Eliminations' },
  { from: 'Consolidation', to: 'Dashboards', label: 'Reporting' },
]

export default function Modules() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-sea-400 uppercase tracking-wider"
          >
            Platform Modules
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            <span className="gradient-text">30+ Integrated Modules</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each module is purpose-built for its domain, yet deeply integrated with the entire platform.
            No silos — everything shares one data model.
          </p>
        </AnimatedSection>

        {/* Core Modules */}
        <AnimatedSection className="mb-20">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">Core Modules</span>
            <h2 className="text-3xl font-bold text-white mt-2">Deep-dive pages for every major module</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreModules.map((mod, i) => (
              <AnimatedSection key={mod.name} delay={i * 0.04}>
                <Link to={mod.route}>
                  <InteractiveTile className="glass-card rounded-2xl p-6 h-full group cursor-pointer" glowColor="rgba(20, 184, 158, 0.1)">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <mod.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white group-hover:text-sea-400 transition-colors">{mod.name}</h3>
                          <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-sea-400 transition-colors opacity-0 group-hover:opacity-100" />
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{mod.tagline}</p>
                      </div>
                    </div>
                  </InteractiveTile>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Additional Modules */}
        <AnimatedSection className="mb-20">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">Additional Modules</span>
            <h2 className="text-3xl font-bold text-white mt-2">More capabilities built in</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalModules.map((mod, i) => (
              <AnimatedSection key={mod.name} delay={i * 0.03}>
                <div className="glass-card rounded-xl p-4 flex items-center gap-3 group hover:border-sea-400/30 transition-colors">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${mod.color} flex items-center justify-center flex-shrink-0`}>
                    <mod.icon className="w-4.5 h-4.5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{mod.name}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* How Modules Connect */}
        <AnimatedSection className="mb-20">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">How Modules Connect</span>
            <h2 className="text-3xl font-bold text-white mt-2">Data flows automatically</h2>
          </div>
          <InteractiveTile className="glass-card rounded-3xl p-8 sm:p-10" glowColor="rgba(20, 184, 158, 0.08)">
            <div className="space-y-4">
              {flowSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-3 flex-wrap">
                  <span className="glass rounded-lg px-4 py-2 text-sm font-medium text-white min-w-[120px] text-center">{step.from}</span>
                  <div className="flex items-center gap-2 text-sea-400">
                    <ArrowRight className="w-5 h-5 flex-shrink-0" />
                    <span className="text-xs text-gray-500 italic whitespace-nowrap">{step.label}</span>
                  </div>
                  <span className="glass rounded-lg px-4 py-2 text-sm font-medium text-sea-400 min-w-[120px] text-center">{step.to}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2 justify-center">
              <Zap className="w-4 h-4 text-sea-400" />
              <span className="text-sm text-gray-400">All connected via shared data model — changes propagate instantly</span>
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-12" glowColor="rgba(20, 184, 158, 0.12)">
            <h2 className="text-3xl font-bold text-white mb-4">Explore the full platform</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              See how 30+ modules work together on one unified data model.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Book a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
