import { motion } from 'framer-motion'
import {
  Factory, Landmark, Building, Zap, Cpu, HeartPulse,
  ShoppingCart, GraduationCap, Radio, ArrowRight,
  User, Briefcase, BarChart3, Shield, FileText, Database,
  Globe, Layers
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const industries = [
  {
    icon: Factory,
    name: 'Manufacturing',
    description: 'Asset-heavy operations requiring IFRS 16 lease management and IAS 16 PP&E tracking across production facilities.',
    tags: ['IFRS 16 Leases', 'IAS 16 PP&E'],
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Landmark,
    name: 'Financial Services',
    description: 'Complex consolidation needs with IFRS 9 financial instruments and multi-entity regulatory reporting.',
    tags: ['IFRS 9 Instruments', 'Consolidation'],
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: Building,
    name: 'Real Estate',
    description: 'Extensive lease portfolios and property asset management with full IFRS 16 compliance.',
    tags: ['Lease Portfolios', 'Property Assets'],
    color: 'from-emerald-400 to-green-500',
  },
  {
    icon: Zap,
    name: 'Energy & Mining',
    description: 'Multi-entity operations requiring FX translation, complex consolidation, and asset-intensive accounting.',
    tags: ['Multi-Entity', 'FX Translation'],
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Cpu,
    name: 'Technology',
    description: 'Software asset capitalization, global operations with multi-currency consolidation needs.',
    tags: ['Software Assets', 'Global Operations'],
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: HeartPulse,
    name: 'Healthcare',
    description: 'Equipment leases, multi-facility operations with complex ownership and consolidation structures.',
    tags: ['Equipment Leases', 'Multi-Facility'],
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: ShoppingCart,
    name: 'Retail & Hospitality',
    description: 'Lease-intensive operations with extensive property portfolios requiring streamlined IFRS compliance.',
    tags: ['Lease-Intensive', 'Property Portfolios'],
    color: 'from-orange-400 to-amber-500',
  },
  {
    icon: GraduationCap,
    name: 'Education',
    description: 'Institutional assets and multi-entity structures requiring transparent financial reporting.',
    tags: ['Institutional Assets', 'Multi-Entity'],
    color: 'from-indigo-400 to-violet-500',
  },
  {
    icon: Radio,
    name: 'Telecommunications',
    description: 'Infrastructure assets, complex consolidation across networks, and multi-currency operations.',
    tags: ['Infrastructure Assets', 'Complex Consolidation'],
    color: 'from-sky-400 to-blue-500',
  },
]

const personas = [
  { icon: User, title: 'CFOs & Finance Directors', description: 'Strategic financial oversight with real-time consolidated views across the organization.' },
  { icon: Briefcase, title: 'Group Financial Controllers', description: 'End-to-end control over multi-entity reporting, eliminations, and consolidation.' },
  { icon: Shield, title: 'IFRS Compliance Managers', description: 'Ensure full compliance with IFRS 16, IAS 16, IFRS 9, and other standards.' },
  { icon: Layers, title: 'Consolidation Accountants', description: 'Streamlined consolidation workflows with automated eliminations and adjustments.' },
  { icon: BarChart3, title: 'Management Accountants', description: 'Detailed management reporting with drill-down capabilities across entities.' },
  { icon: FileText, title: 'Financial Reporting Teams', description: 'Automated report generation with consistent, audit-ready financial statements.' },
  { icon: Shield, title: 'Internal Audit Teams', description: 'Full audit trails, version control, and compliance documentation.' },
  { icon: Database, title: 'IT / Finance Transformation', description: 'Modern platform integration, API access, and scalable architecture.' },
]

const capabilities = [
  { icon: Globe, label: 'Multi-GAAP Support', description: 'IFRS and local GAAP in parallel' },
  { icon: Database, label: 'Multi-Currency Consolidation', description: 'Automated FX translation and gains/losses' },
  { icon: Layers, label: 'Multi-Entity Structures', description: 'Unlimited hierarchy depth and complexity' },
  { icon: Briefcase, label: 'Complex Ownership', description: 'Partial ownership, NCI, and step acquisitions' },
  { icon: Building, label: 'Lease-Intensive Ops', description: 'Full IFRS 16 lifecycle with 500+ parameters' },
  { icon: Factory, label: 'Asset-Heavy Industries', description: 'IAS 16, IAS 36, and asset register integration' },
  { icon: Shield, label: 'IFRS Compliance', description: 'Standards-ready with automated calculations' },
  { icon: FileText, label: 'Reporting Automation', description: 'Report Studio with semantic report building' },
]

export default function WhoWeServe() {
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
            Who We Serve
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Built for{' '}
            <span className="gradient-text">Professional Finance Teams</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From single-entity startups to multinational groups, our platform scales to meet the
            complexity of your financial reporting requirements.
          </p>
        </AnimatedSection>

        {/* Industries Grid */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">Industries</span>
            <h2 className="text-3xl font-bold text-white mt-2">Purpose-built for your sector</h2>
            <p className="text-gray-400 mt-2 max-w-xl">
              Every industry has unique accounting challenges. Our platform is designed to handle
              the specific needs of asset-heavy, lease-intensive, and complex multi-entity operations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, i) => (
              <AnimatedSection key={ind.name} delay={i * 0.04}>
                <InteractiveTile
                  className="glass-card rounded-2xl p-6 h-full group cursor-pointer"
                  glowColor="rgba(20, 184, 158, 0.1)"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ind.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <ind.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white group-hover:text-sea-400 transition-colors">
                        {ind.name}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">{ind.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {ind.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2.5 py-1 rounded-full bg-sea-400/10 text-sea-400 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* User Personas */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">User Personas</span>
            <h2 className="text-3xl font-bold text-white mt-2">Who uses the platform</h2>
            <p className="text-gray-400 mt-2 max-w-xl">
              Designed for every role in the finance function — from strategic oversight to daily operations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {personas.map((persona, i) => (
              <AnimatedSection key={persona.title} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-5 h-full hover:border-sea-400/30 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400/20 to-emerald-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <persona.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{persona.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{persona.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Key Capabilities */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">Key Capabilities</span>
            <h2 className="text-3xl font-bold text-white mt-2">Built for complexity</h2>
            <p className="text-gray-400 mt-2 max-w-xl">
              The features that matter most to professional finance teams managing demanding reporting requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((cap, i) => (
              <AnimatedSection key={cap.label} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-5 h-full hover:border-sea-400/30 transition-all group text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sea-400/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <cap.icon className="w-6 h-6 text-sea-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{cap.label}</h3>
                  <p className="text-xs text-gray-400">{cap.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to transform your financial reporting?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Join finance teams across industries who trust our platform for their IFRS compliance and consolidation needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Request Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                Contact Sales <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
