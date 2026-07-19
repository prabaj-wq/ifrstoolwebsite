import { motion } from 'framer-motion'
import {
  Building2, Landmark, Factory, Heart, GraduationCap, ShoppingBag,
  Bolt, Banknote, Truck, Stethoscope, ArrowRight, CheckCircle2, Layers,
  BarChart3, Globe, Target, Database, GitBranch
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const industries = [
  {
    icon: Landmark,
    name: 'Banking & Financial Services',
    description: 'Banks, insurance companies, asset managers, and fintech firms requiring strict IFRS compliance and complex consolidation.',
    needs: ['IFRS 9 (Financial Instruments)', 'IFRS 17 (Insurance)', 'Multi-entity consolidation', 'Regulatory reporting'],
    color: 'from-sea-400 to-emerald-500',
  },
  {
    icon: Building2,
    name: 'Conglomerates & Groups',
    description: 'Large multi-entity corporate groups with complex ownership structures spanning multiple countries and currencies.',
    needs: ['Multi-entity consolidation', 'Currency translation', 'NCI & Goodwill calculations', 'IC eliminations'],
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Factory,
    name: 'Manufacturing & Industrial',
    description: 'Manufacturing companies with significant fixed assets, lease portfolios, and multi-location operations.',
    needs: ['IFRS 16 (Lease Accounting)', 'IAS 16 (PP&E)', 'Cost management', 'Segment reporting'],
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Bolt,
    name: 'Energy & Utilities',
    description: 'Energy companies with complex contracts, long-term leases, and international operations requiring robust IFRS compliance.',
    needs: ['Contract management', 'IFRS 16 leases', 'Multi-currency reporting', 'Asset impairment testing'],
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: Truck,
    name: 'Logistics & Transportation',
    description: 'Transport companies with extensive fleet leases, multiple entities, and cross-border operations.',
    needs: ['Fleet lease management', 'Multi-entity consolidation', 'Forex management', 'Budget & forecasting'],
    color: 'from-pink-400 to-rose-500',
  },
  {
    icon: Stethoscope,
    name: 'Healthcare',
    description: 'Healthcare organizations with complex asset portfolios, regulatory requirements, and multi-facility structures.',
    needs: ['Asset management (IAS 16)', 'IFRS compliance', 'Budget management', 'Regulatory reporting'],
    color: 'from-teal-400 to-cyan-500',
  },
  {
    icon: GraduationCap,
    name: 'Education & Government',
    description: 'Educational institutions and government entities requiring transparent financial reporting and public accountability.',
    needs: ['Financial statements', 'Budget vs. actual', 'Transparency reporting', 'Multi-department consolidation'],
    color: 'from-indigo-400 to-violet-500',
  },
  {
    icon: ShoppingBag,
    name: 'Retail & E-Commerce',
    description: 'Retail businesses with numerous lease locations, inventory management needs, and rapid growth.',
    needs: ['IFRS 16 (store leases)', 'Inventory management', 'Revenue recognition', 'Multi-location consolidation'],
    color: 'from-orange-400 to-amber-500',
  },
  {
    icon: Banknote,
    name: 'Private Equity & Fund Management',
    description: 'Investment firms needing portfolio company consolidation, fair value measurement, and investor reporting.',
    needs: ['Investment consolidation', 'IFRS 9 (instruments)', 'Fair value reporting', 'Portfolio analytics'],
    color: 'from-emerald-400 to-green-500',
  },
]

const multiGaapFeatures = [
  { icon: Layers, title: 'Multi-GAAP Ledger', desc: 'Maintain parallel ledgers under different accounting frameworks — IFRS, local GAAP, US GAAP, and custom standards — all from a single source of truth.' },
  { icon: GitBranch, title: 'Automatic Reconciliation', desc: 'Built-in reconciliation between GAAP frameworks automatically identifies and tracks differences in recognition, measurement, and presentation.' },
  { icon: BarChart3, title: 'Dual Reporting', desc: 'Generate financial statements for multiple frameworks simultaneously. One data set, multiple compliant outputs.' },
  { icon: Globe, title: 'Country-Specific Standards', desc: 'Pre-configured templates for 50+ country-specific local GAAP requirements alongside international standards.' },
]

const osrFeatures = [
  { icon: Target, title: 'Space-Based Reporting', desc: 'Organize financial reporting by operational spaces — business units, product lines, geographies, or any custom dimension — rather than just legal entity hierarchies.' },
  { icon: Database, title: 'Flexible Data Mapping', desc: 'Map operational data directly to reporting spaces with automatic consolidation rules, eliminating manual reclassification.' },
  { icon: BarChart3, title: 'Real-Time KPI Dashboards', desc: 'Each operational space gets its own live dashboard with drill-down from group level to individual cost centers.' },
  { icon: GitBranch, title: 'Cross-Space Analytics', desc: 'Compare performance across spaces, track inter-space transactions, and run what-if scenarios across the entire operational structure.' },
]

const customAxesFeatures = [
  { icon: Layers, title: 'Multi-Dimensional Analysis', desc: 'Define unlimited custom axes — by product, geography, channel, project, or any business dimension — and analyze financials along any combination.' },
  { icon: Target, title: 'Axis-Based Consolidation', desc: 'Run consolidation along custom axes: consolidate by region, by product line, or by management segment — all with proper eliminations.' },
  { icon: BarChart3, title: 'Dynamic Slicing & Dicing', desc: 'Users can pivot financial data along any axis in real-time. Drag, drop, filter — instant multi-dimensional insights.' },
  { icon: Globe, title: 'Regulatory Segment Reporting', desc: 'Automatically produce IFRS 8 segment disclosures from your custom axes configuration, including required reconciliations.' },
]

const scaleCapabilities = [
  { entities: '10 Entities', status: 'Fully Ready', color: 'text-emerald-400' },
  { entities: '100 Entities', status: 'Ready with Minor Degradation', color: 'text-sea-400' },
  { entities: '1,000 Entities', status: 'Optimized Performance', color: 'text-blue-400' },
  { entities: '10,000+ Entities', status: 'Enterprise Architecture', color: 'text-violet-400' },
]

export default function WhoWeServe() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who We Serve</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Built for <span className="gradient-text">Finance Teams</span>
            <br />Across Every Industry
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From startups with 10 entities to enterprise groups with 1,000+ — our platform scales 
            to meet the demands of modern finance operations.
          </p>
        </AnimatedSection>

        {/* Industries */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {industries.map((industry, i) => (
            <AnimatedSection key={industry.name} delay={i * 0.06}>
              <InteractiveTile className="glass-card rounded-2xl p-7 h-full group" glowColor="rgba(20, 184, 158, 0.1)">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <industry.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{industry.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{industry.description}</p>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-sea-400 uppercase tracking-wider">Key Modules</span>
                  {industry.needs.map((need) => (
                    <div key={need} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{need}</span>
                    </div>
                  ))}
                </div>
              </InteractiveTile>
            </AnimatedSection>
          ))}
        </div>

        {/* Multi-GAAP Support */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Accounting Frameworks</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
              Multi-GAAP Support
            </h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Report under multiple accounting frameworks from a single data set.
              No duplicate entries, no reconciliation headaches.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {multiGaapFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-7 h-full" glowColor="rgba(20, 184, 158, 0.12)">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Operational Space Reporting */}
        <AnimatedSection className="mb-24">
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="text-center mb-10">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Beyond Legal Entities</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
                Operational Space Reporting
              </h2>
              <p className="text-gray-400 mt-2 max-w-xl mx-auto">
                Report financials by how your business actually operates — not just by legal entity.
                Define operational spaces and get real-time consolidated views across any organizational dimension.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {osrFeatures.map((f, i) => (
                <AnimatedSection key={f.title} delay={i * 0.08}>
                  <InteractiveTile className="glass-light rounded-2xl p-6 h-full" glowColor="rgba(56, 189, 248, 0.12)">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-ocean-400/10 flex items-center justify-center flex-shrink-0">
                        <f.icon className="w-5 h-5 text-ocean-400" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                        <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </InteractiveTile>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Custom Axes */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Flexible Analysis</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
              Custom Axes
            </h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Define your own analytical dimensions. Slice, dice, and consolidate
              financial data along any business axis you need.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customAxesFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-7 h-full" glowColor="rgba(20, 184, 158, 0.12)">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-violet-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Scale Section */}
        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Scales With You</span>
                <h2 className="text-3xl font-bold text-white mt-3 mb-4">
                  From 10 to 10,000 Entities
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Our database-per-tenant architecture ensures your data is fully isolated and secure, 
                  while our high-connection pool handles peak loads during month-end close.
                </p>
                <div className="space-y-4">
                  {scaleCapabilities.map((s) => (
                    <div key={s.entities} className="flex items-center justify-between p-3 glass-light rounded-xl">
                      <span className="text-sm font-medium text-white">{s.entities}</span>
                      <span className={`text-sm font-medium ${s.color}`}>{s.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="glass-light rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold gradient-text mb-2">20+</div>
                  <div className="text-sm text-gray-400">Countries Served</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-light rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs text-gray-400">Support</div>
                  </div>
                  <div className="glass-light rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-white">99.9%</div>
                    <div className="text-xs text-gray-400">Uptime SLA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="mt-16 text-center">
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            See If We Fit Your Industry <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  )
}
