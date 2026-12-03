import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ArrowRight, Zap, Shield, Building2, ChevronDown, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const PROMO_RATE = 0.10

const tiers = [
  {
    name: 'Starter',
    description: 'For growing companies beginning their IFRS compliance journey.',
    icon: Zap,
    monthly: 998,
    annual: 798,
    color: 'from-sea-400 to-emerald-500',
    features: [
      { text: '1 company entity', included: true },
      { text: '5 users', included: true },
      { text: 'Core modules (Journals, IAS 16, Asset Register, Dashboards)', included: true },
      { text: 'Standard support', included: true },
      { text: 'Excel export', included: true },
      { text: 'Basic reporting', included: true },
      { text: 'IFRS 16 / Consolidation', included: false },
      { text: 'AI Assistant', included: false },
      { text: 'Report Studio', included: false },
      { text: 'Priority support', included: false },
      { text: 'API access', included: false },
      { text: 'Custom integrations', included: false },
    ],
  },
  {
    name: 'Professional',
    description: 'For mid-market companies needing full IFRS compliance, advanced close and AI-powered analytics.',
    icon: Shield,
    monthly: 2998,
    annual: 2398,
    popular: true,
    color: 'from-blue-400 to-cyan-500',
    features: [
      { text: 'Up to 5 company entities', included: true },
      { text: '20 users', included: true },
      { text: 'All modules including IFRS 16 & Consolidation', included: true },
      { text: 'Advanced close: cash flow, deferred tax, EPS, segment reporting', included: true },
      { text: 'Priority support', included: true },
      { text: 'AI Assistant', included: true },
      { text: 'Report Studio', included: true },
      { text: 'Excel live edit + Office add-ins', included: true },
      { text: 'Mobile PWA', included: true },
      { text: 'Custom integrations', included: false },
      { text: 'API access', included: false },
      { text: 'Advanced AI', included: false },
      { text: 'OS Desktop', included: false },
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large groups requiring unlimited scale, Office automation and dedicated support.',
    icon: Building2,
    monthly: 9998,
    annual: 7998,
    color: 'from-violet-400 to-purple-500',
    features: [
      { text: 'Unlimited entities', included: true },
      { text: 'Unlimited users', included: true },
      { text: 'All modules', included: true },
      { text: 'Dedicated support', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'API access', included: true },
      { text: 'Advanced AI + Office MCP automation', included: true },
      { text: 'Multi-entity consolidation', included: true },
      { text: 'Sign-off, disclosures & certification', included: true },
      { text: 'OS Desktop', included: true },
    ],
  },
  {
    name: 'Custom',
    description: 'Tailored solutions for organizations with specific requirements.',
    icon: MessageSquare,
    monthly: null,
    annual: null,
    color: 'from-amber-400 to-orange-500',
    features: [
      { text: 'On-premise deployment', included: true },
      { text: 'Custom modules', included: true },
      { text: 'Training & consulting', included: true },
      { text: 'SLA guarantees', included: true },
      { text: 'White-label options', included: true },
    ],
  },
]

const comparisonCategories = [
  {
    name: 'Platform',
    features: [
      { label: 'Company entities', starter: '1', professional: 'Up to 5', enterprise: 'Unlimited', custom: 'Custom' },
      { label: 'Users', starter: '5', professional: '20', enterprise: 'Unlimited', custom: 'Custom' },
      { label: 'Modules', starter: 'Core', professional: 'All', enterprise: 'All', custom: 'Custom' },
      { label: 'Support level', starter: 'Standard', professional: 'Priority', enterprise: 'Dedicated', custom: 'SLA-backed' },
    ],
  },
  {
    name: 'Modules & Features',
    features: [
      { label: 'Core modules (Journals, IAS 16, Assets, Dashboards)', starter: true, professional: true, enterprise: true, custom: true },
      { label: 'IFRS 16 (Leases)', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Consolidation + advanced close modules', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Sign-off, disclosures & certification', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Report Studio', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'AI Assistant', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Advanced AI', starter: false, professional: false, enterprise: true, custom: true },
      { label: 'OS Desktop', starter: false, professional: false, enterprise: true, custom: true },
    ],
  },
  {
    name: 'Data & Integration',
    features: [
      { label: 'Excel export', starter: true, professional: true, enterprise: true, custom: true },
      { label: 'Excel live edit', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Excel + Word + PowerPoint add-ins', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'Office MCP agent automation', starter: false, professional: false, enterprise: true, custom: true },
      { label: 'Mobile PWA', starter: false, professional: true, enterprise: true, custom: true },
      { label: 'API access', starter: false, professional: false, enterprise: true, custom: true },
    ],
  },
  {
    name: 'Deployment & Services',
    features: [
      { label: 'Cloud hosted', starter: true, professional: true, enterprise: true, custom: true },
      { label: 'On-premise deployment', starter: false, professional: false, enterprise: false, custom: true },
      { label: 'Custom modules', starter: false, professional: false, enterprise: false, custom: true },
      { label: 'SLA guarantees', starter: false, professional: false, enterprise: false, custom: true },
    ],
  },
]

const faqs = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes. You can upgrade or downgrade at any time. Changes take effect at the next billing cycle, with prorated credits for upgrades.',
  },
  {
    q: 'Is there a free trial?',
    a: 'All plans come with a 14-day free trial with full feature access. No credit card required to start.',
  },
  {
    q: 'How is entity counting done?',
    a: 'An "entity" is any company, subsidiary, or business unit in your consolidation structure. Dormant entities are counted at 50%.',
  },
  {
    q: 'What is the annual savings?',
    a: 'Annual billing saves 20% compared to monthly billing across all tiers, and the 10% launch discount is applied on top of the annual rate.',
  },
  {
    q: 'How does the 10% discount work?',
    a: 'Every published plan price currently includes a 10% launch discount. The discounted rate is what you pay — the crossed-out figure is the standard list price. The discount applies to both monthly and annual billing.',
  },
  {
    q: 'What support is included?',
    a: 'Starter: email support. Professional: priority support with faster response times. Enterprise: dedicated support manager. Custom: SLA-backed with guaranteed response times.',
  },
  {
    q: 'Do you offer on-premise deployment?',
    a: 'On-premise deployment is available for Custom plans, including Docker containers, documentation, and implementation support.',
  },
]

function ComparisonCell({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="w-4 h-4 text-sea-400 mx-auto" />
    ) : (
      <X className="w-4 h-4 text-gray-600 mx-auto" />
    )
  }
  return <span className="text-sm text-gray-300">{value}</span>
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const displayTiers = tiers.map((t) => {
    const listPrice = t.monthly !== null ? (annual ? t.annual! : t.monthly) : null
    return {
      ...t,
      listPrice,
      displayPrice: listPrice !== null ? Math.round(listPrice * (1 - PROMO_RATE)) : null,
    }
  })

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Pricing</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Simple, Transparent
            <br />
            <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Choose the plan that fits your organization. All plans include core platform features
            with predictable, transparent pricing.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 glass rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-sea-400/20 text-sea-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-sea-400/20 text-sea-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              Annual
              <span className="text-xs px-2 py-0.5 rounded-full bg-sea-400/20 text-sea-300">Save 20%</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            All plans include a 10% launch discount — applied automatically at checkout.
          </p>
        </AnimatedSection>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {displayTiers.map((tier, i) => (
            <AnimatedSection key={tier.name} delay={i * 0.1}>
              <InteractiveTile
                className={`glass-card rounded-3xl p-6 h-full relative flex flex-col ${
                  tier.popular ? 'ring-2 ring-sea-400/40 shadow-xl shadow-sea-500/10' : ''
                }`}
                glowColor={tier.popular ? 'rgba(20, 184, 158, 0.2)' : 'rgba(20, 184, 158, 0.1)'}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sea-400 to-sea-600 text-white text-xs font-semibold whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4`}>
                  <tier.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{tier.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{tier.description}</p>

                <div className="mb-4">
                  {tier.displayPrice !== null ? (
                    <>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/20">
                          10% launch discount
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <div className="flex items-baseline gap-1">
                          <span className="text-sm text-gray-400">$</span>
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={annual ? 'annual' : 'monthly'}
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -10, opacity: 0 }}
                              className="text-4xl font-bold text-white"
                            >
                              {tier.displayPrice.toLocaleString()}
                            </motion.span>
                          </AnimatePresence>
                          <span className="text-sm text-gray-400">/mo</span>
                        </div>
                        <span className="text-sm text-gray-500 line-through">
                          ${tier.listPrice!.toLocaleString()}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="text-4xl font-bold text-white">Custom</div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {tier.displayPrice !== null
                      ? annual
                        ? `Billed $${(tier.displayPrice * 12).toLocaleString()}/year after 10% discount`
                        : 'Billed monthly after 10% discount'
                      : 'Contact sales for pricing'}
                  </p>
                </div>

                <div className="flex gap-2 mb-5">
                  <Link
                    to={tier.monthly !== null ? '/demo' : '/contact'}
                    className={`flex-1 text-center py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      tier.popular ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    Request Demo
                  </Link>
                  {tier.monthly !== null && (
                    <Link
                      to="/contact"
                      className="flex-1 text-center py-2.5 rounded-xl font-semibold text-sm btn-secondary transition-all duration-300"
                    >
                      Contact Sales
                    </Link>
                  )}
                </div>

                <div className="space-y-2.5 flex-1">
                  {tier.features.map((f) => (
                    <div key={f.text} className="flex items-center gap-2.5">
                      {f.included ? (
                        <Check className="w-4 h-4 text-sea-400 shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-600 shrink-0" />
                      )}
                      <span className={`text-sm ${f.included ? 'text-gray-300' : 'text-gray-600'}`}>
                        {f.text}
                      </span>
                    </div>
                  ))}
                </div>
              </InteractiveTile>
            </AnimatedSection>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">Feature Comparison</h2>
            <p className="text-gray-400 mt-2">Detailed breakdown of what's included in each plan.</p>
          </div>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 px-6 text-sm font-semibold text-gray-400 w-1/5">Feature</th>
                    <th className="py-4 px-4 text-sm font-semibold text-white text-center w-1/5">Starter</th>
                    <th className="py-4 px-4 text-sm font-semibold text-sea-400 text-center w-1/5 relative">
                      Professional
                      <span className="block text-[10px] font-normal text-sea-400/70">(Popular)</span>
                    </th>
                    <th className="py-4 px-4 text-sm font-semibold text-white text-center w-1/5">Enterprise</th>
                    <th className="py-4 px-4 text-sm font-semibold text-white text-center w-1/5">Custom</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonCategories.map((cat) => (
                    <>
                      <tr key={`header-${cat.name}`} className="border-b border-white/5">
                        <td colSpan={5} className="py-3 px-6 text-xs font-semibold text-sea-400 uppercase tracking-wider bg-white/[0.02]">
                          {cat.name}
                        </td>
                      </tr>
                      {cat.features.map((feat) => (
                        <tr key={feat.label} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                          <td className="py-3 px-6 text-sm text-gray-300">{feat.label}</td>
                          <td className="py-3 px-4 text-center"><ComparisonCell value={feat.starter} /></td>
                          <td className="py-3 px-4 text-center bg-sea-400/[0.03]"><ComparisonCell value={feat.professional} /></td>
                          <td className="py-3 px-4 text-center"><ComparisonCell value={feat.enterprise} /></td>
                          <td className="py-3 px-4 text-center"><ComparisonCell value={feat.custom} /></td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="glass-card rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="text-sm font-semibold text-white pr-4">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: expandedFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Need Help Choosing?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Our team can help you find the right plan for your organization. Reach out to discuss your specific needs.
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
