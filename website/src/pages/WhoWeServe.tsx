import { motion } from 'framer-motion'
import {
  Building2, Landmark, Factory, Heart, GraduationCap, ShoppingBag,
  Bolt, Banknote, Truck, Stethoscope, ArrowRight, CheckCircle2, Users
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'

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

const roles = [
  { title: 'CFOs & Finance Directors', benefit: 'Complete financial visibility across all entities, automated consolidation, and real-time dashboards for strategic decision-making.' },
  { title: 'Group Financial Controllers', benefit: 'Multi-entity consolidation with automated eliminations, currency translation, and IFRS compliance — all in one platform.' },
  { title: 'IFRS Compliance Officers', benefit: '7+ IFRS standards covered out-of-the-box with automated calculations, disclosure generation, and audit trails.' },
  { title: 'Financial Analysts', benefit: 'Built-in BI tools with visual query builder, 12+ chart types, and multi-database connectivity for deep analysis.' },
  { title: 'IT Directors & CIOs', benefit: 'Single platform replacing 5-10 point solutions, reducing integration complexity and total cost of ownership.' },
  { title: 'Internal Auditors', benefit: 'Comprehensive audit trail, role-based access control, and data validation rules for SOX and regulatory compliance.' },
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
              <div className="glass-card rounded-2xl p-7 h-full group">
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
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Roles */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Built For Every Role</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
              Designed Around Your Team
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {roles.map((role, i) => (
              <AnimatedSection key={role.title} delay={i * 0.06}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <Users className="w-6 h-6 text-sea-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{role.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{role.benefit}</p>
                </div>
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
                  {[
                    { entities: '10 Entities', status: 'Fully Ready', color: 'text-emerald-400' },
                    { entities: '100 Entities', status: 'Ready with Minor Degradation', color: 'text-sea-400' },
                    { entities: '1,000 Entities', status: 'Optimized Performance', color: 'text-blue-400' },
                    { entities: '10,000+ Entities', status: 'Enterprise Architecture', color: 'text-violet-400' },
                  ].map((s) => (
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
