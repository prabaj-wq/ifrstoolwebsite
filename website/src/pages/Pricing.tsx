import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ArrowRight, Zap, Shield, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const plans = [
  {
    name: 'Starter',
    description: 'For growing companies beginning their IFRS compliance journey.',
    icon: Zap,
    monthly: 499,
    annual: 4790,
    color: 'from-sea-400 to-emerald-500',
    features: [
      { text: 'Up to 5 entities', included: true },
      { text: 'IFRS 16 Lease Accounting', included: true },
      { text: 'IFRS 18 Presentation', included: true },
      { text: 'Basic consolidation (single level)', included: true },
      { text: 'Financial statements (BS, P&L, CF)', included: true },
      { text: '1 user + 2 viewer seats', included: true },
      { text: 'Standard support (email)', included: true },
      { text: 'Basic BI dashboards', included: true },
      { text: 'IFRS 9/17/Consolidation', included: false },
      { text: 'AI Intelligence', included: false },
      { text: 'Office add-ins', included: false },
      { text: 'Power BI / Qlik connectors', included: false },
      { text: 'Custom integrations', included: false },
      { text: 'Process builder', included: false },
    ],
  },
  {
    name: 'Professional',
    description: 'For mid-market companies needing full IFRS compliance and consolidation.',
    icon: Shield,
    monthly: 1499,
    annual: 14390,
    popular: true,
    color: 'from-blue-400 to-cyan-500',
    features: [
      { text: 'Up to 50 entities', included: true },
      { text: 'All IFRS standards (9, 16, 17, 18)', included: true },
      { text: 'IAS 16, 36, 38 compliance', included: true },
      { text: 'Full consolidation with IC eliminations', included: true },
      { text: 'Currency translation (150+ currencies)', included: true },
      { text: 'NCI & Goodwill calculations', included: true },
      { text: '10 user seats', included: true },
      { text: 'Priority support + onboarding', included: true },
      { text: 'Full BI analytics suite', included: true },
      { text: 'AI Intelligence (basic)', included: true },
      { text: 'Excel add-in (IFRS Pro)', included: true },
      { text: 'Process builder', included: true },
      { text: 'Power BI / Qlik connectors', included: false },
      { text: 'Custom integrations', included: false },
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large groups requiring unlimited scale and white-glove support.',
    icon: Building2,
    monthly: 4999,
    annual: 47990,
    color: 'from-violet-400 to-purple-500',
    features: [
      { text: 'Unlimited entities', included: true },
      { text: 'All IFRS & IAS standards', included: true },
      { text: 'Full consolidation (multi-level)', included: true },
      { text: 'Advanced consolidation features', included: true },
      { text: 'Unlimited users', included: true },
      { text: 'AI Intelligence (full)', included: true },
      { text: 'All Office add-ins', included: true },
      { text: 'Power BI & Qlik connectors', included: true },
      { text: 'Custom API integrations', included: true },
      { text: 'White-glove onboarding', included: true },
      { text: 'Dedicated success manager', included: true },
      { text: 'SLA guarantee (99.9%)', included: true },
      { text: 'On-premise deployment option', included: true },
      { text: 'Custom module development', included: true },
    ],
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Pricing</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Transparent Pricing,
            <br />
            <span className="gradient-text">No Hidden Costs</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Choose the plan that fits your organization. All plans include core platform features 
            with transparent, predictable pricing.
          </p>

          {/* Billing Toggle */}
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
        </AnimatedSection>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.1}>
              <InteractiveTile
                className={`glass-card rounded-3xl p-8 h-full relative ${
                  plan.popular ? 'ring-2 ring-sea-400/40 shadow-xl shadow-sea-500/10' : ''
                }`}
                glowColor={plan.popular ? 'rgba(20, 184, 158, 0.2)' : 'rgba(20, 184, 158, 0.1)'}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sea-400 to-sea-600 text-white text-xs font-semibold">
                    Most Popular
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-5`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-400 mb-6">{plan.description}</p>

                <div className="mb-6">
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
                        {annual ? Math.round(plan.annual / 12).toLocaleString() : plan.monthly.toLocaleString()}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-sm text-gray-400">/mo</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {annual ? `Billed $${plan.annual.toLocaleString()}/year` : 'Billed monthly'}
                  </p>
                </div>

                <Link
                  to="/contact"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-300 mb-8 ${
                    plan.popular
                      ? 'btn-primary w-full'
                      : 'btn-secondary w-full'
                  }`}
                >
                  Get Started
                </Link>

                <div className="space-y-3">
                  {plan.features.map((f) => (
                    <div key={f.text} className="flex items-center gap-3">
                      {f.included ? (
                        <Check className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-600 flex-shrink-0" />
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

        {/* FAQ */}
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'Can I switch plans later?',
                a: 'Yes. You can upgrade or downgrade at any time. Changes take effect at the next billing cycle, with prorated credits for upgrades.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes. All plans come with a 14-day free trial with full feature access. No credit card required to start.',
              },
              {
                q: 'How is entity counting done?',
                a: 'An "entity" is any company, subsidiary, or business unit in your consolidation structure. Dormant entities are counted at 50%.',
              },
              {
                q: 'Do you offer on-premise deployment?',
                a: 'Enterprise plans include the option for on-premise or private cloud deployment. Docker containers included.',
              },
              {
                q: 'What support is included?',
                a: 'Starter: email support. Professional: priority support + onboarding call. Enterprise: dedicated success manager + 24/7 support.',
              },
              {
                q: 'Are updates included?',
                a: 'All plans include automatic updates with new IFRS standards, features, and security patches at no additional cost.',
              },
            ].map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <InteractiveTile className="glass-card rounded-2xl p-6" glowColor="rgba(20, 184, 158, 0.08)">
                  <h4 className="text-base font-semibold text-white mb-2">{faq.q}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="mt-16 text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Plan?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              For organizations with specific requirements, we offer tailored solutions with custom pricing.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Sales <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
