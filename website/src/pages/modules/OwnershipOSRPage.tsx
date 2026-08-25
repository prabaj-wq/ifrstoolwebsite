import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRight, CheckCircle2, Building2, Target, Layers, ChevronRight,
  ChevronDown, Calculator, Settings, BookOpen, Shield, Eye, Database,
  Lock, GitMerge, BarChart3, PlayCircle, PieChart
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const eventCategories = [
  { category: 'Acquisition', color: 'from-emerald-500/20 to-emerald-600/10', events: [
    { name: 'Acquisition (Full)', desc: 'New subsidiary with goodwill per IFRS 3' },
    { name: 'Step Acquisition', desc: 'Remeasure previously held equity at fair value' },
    { name: 'Capital Injection', desc: 'Increase ownership stake, adjust equity' },
  ]},
  { category: 'Disposal', color: 'from-rose-500/20 to-rose-600/10', events: [
    { name: 'Disposal (Full)', desc: 'Deconsolidation with gain/loss recognition' },
    { name: 'Partial Disposal', desc: 'No control loss — equity adjustment only' },
    { name: 'Loss of Control', desc: 'Deconsolidate, remeasure retained interest' },
  ]},
  { category: 'Ownership Change', color: 'from-amber-500/20 to-amber-600/10', events: [
    { name: 'Capital Decrease', desc: 'Return of capital, pro-rata adjustments' },
    { name: 'Ownership Change (No Loss)', desc: 'Equity adjustment — no P&L impact' },
    { name: 'Deconsolidation', desc: 'Remove entity from group scope' },
  ]},
  { category: 'Business Combinations', color: 'from-blue-500/20 to-blue-600/10', events: [
    { name: 'Merger', desc: 'IFRS 3 business combination accounting' },
    { name: 'Step-up Consolidation', desc: 'Fair value remeasurement on control gain' },
  ]},
]

const goodwillMethods = [
  {
    name: 'Full Goodwill (IFRS 3)',
    items: [
      'Fair value of consideration transferred',
      'Fair value of NCI at acquisition date',
      'Less: net identifiable assets at fair value',
      'Goodwill includes NCI share',
      'Impairment testing per IAS 36'
    ]
  },
  {
    name: 'Non-Full Goodwill (Proportionate)',
    items: [
      'Fair value of consideration transferred',
      'Less: parent share of net assets at fair value',
      'Goodwill = parent share only',
      'Lower carrying amount on balance sheet',
      'Proportionate NCI calculation'
    ]
  }
]

const eventChainSteps = [
  { step: 'Record', desc: 'Capture ownership change with date and percentages', icon: BookOpen },
  { step: 'Validate', desc: 'Check completeness and consistency', icon: Shield },
  { step: 'Preview', desc: 'Review journals and equity impacts before commit', icon: Eye },
  { step: 'Chain', desc: 'Link to prior state, update snapshots', icon: GitMerge },
  { step: 'Post', desc: 'Journals post to consolidation automatically', icon: PlayCircle },
  { step: 'Update OSR', desc: 'New state with audit trail', icon: Database },
]

const settingsItems = [
  { label: 'Goodwill Method', desc: 'Full or Non-Full per entity or group-wide', icon: Calculator },
  { label: 'Equity Mapping', desc: 'Map subsidiary equity to parent elimination lines', icon: PieChart },
  { label: 'Elimination Flags', desc: 'Mark accounts for automatic elimination', icon: Target },
  { label: 'Consolidation Behaviour', desc: 'Full, proportionate, or cost per relationship', icon: Settings },
  { label: 'Locked Periods', desc: 'Prevent events in closed fiscal periods', icon: Lock },
  { label: 'Net Assets Config', desc: 'Define accounts for goodwill net asset calculation', icon: BarChart3 },
]

const integrationModules = [
  { module: 'Consolidation', desc: 'OSR events auto-post elimination journals to the consolidation DAG engine.', icon: Layers },
  { module: 'Goodwill Engine', desc: 'Full and Non-Full goodwill calculated automatically on acquisition events.', icon: Calculator },
  { module: 'Journal Posting', desc: 'Every OSR event generates auditable double-entry journals in the GL.', icon: BookOpen },
  { module: 'Fiscal Management', desc: 'Locked period enforcement prevents events in closed fiscal periods.', icon: Lock },
]

const faqItems = [
  { q: 'How many event types does the OSR support?', a: '30+ event types covering acquisitions, disposals, step acquisitions, deconsolidations, mergers, capital changes, and ownership transitions — all with correct IFRS treatment.' },
  { q: 'Can I preview journal entries before committing?', a: 'Yes. The preview engine shows all proposed journal entries, equity impacts, and goodwill calculations before any changes are committed.' },
  { q: 'What happens during a step acquisition?', a: 'Previously held equity interest is remeasured at fair value with a gain or loss recognised in profit or loss. The new total consideration determines goodwill or bargain purchase.' },
  { q: 'How does event chain tracking work?', a: 'Each event links to the previous ownership state. You can trace the complete history of ownership changes, see cumulative equity impacts, and audit every transition.' },
  { q: 'Can I switch between Full and Non-Full goodwill?', a: 'Yes. The setting is configurable group-wide or per entity. Changing the method recalculates all historical goodwill entries for consistency.' },
  { q: 'How are locked periods handled?', a: 'Events cannot be recorded in locked fiscal periods. You must unlock the period first, which requires appropriate authorization — preserving financial period integrity.' },
]

export default function OwnershipOSRPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Building2 className="w-4 h-4" />
              Ownership Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ownership Structure{' '}
              <span className="gradient-text">Register</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              30+ event types for every ownership change scenario — acquisition, disposal, step-up, merger,
              deconsolidation — with IFRS 3 compliant goodwill calculation, event chain tracking, and
              automatic journal posting to consolidation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>

        {/* Overview */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">What It Does</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Ownership Change Accounting</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  The OSR engine records every ownership change as a dated event. Each event triggers the correct
                  IFRS accounting treatment — from equity adjustments to full goodwill calculations — then posts
                  auditable journal entries to the consolidation engine.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['30+ event types with IFRS compliance', 'Full and Non-Full goodwill methods', 'Event chain with complete audit trail', 'Preview before commit workflow'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Group Accountants & Controllers</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Group financial controllers managing ownership structures',
                    'Consolidation teams replacing manual OSR spreadsheets',
                    'Auditors requiring traceable ownership change history',
                    'Finance teams handling mid-year acquisitions and disposals'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Event Types */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Event Types</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every ownership change scenario covered. Each event triggers the correct accounting treatment automatically.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {eventCategories.map((cat, ci) => (
              <AnimatedSection key={cat.category} delay={ci * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <h4 className="text-base font-bold text-white mb-3">{cat.category}</h4>
                  <div className="space-y-3">
                    {cat.events.map((e) => (
                      <div key={e.name} className={`glass-light rounded-lg px-4 py-3 bg-gradient-to-r ${cat.color}`}>
                        <div className="text-sm font-semibold text-white">{e.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{e.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Goodwill Calculation */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Goodwill Calculation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            IFRS 3 compliant goodwill computation — Full and Non-Full methods configurable per entity.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goodwillMethods.map((method) => (
              <div key={method.name} className="glass-card rounded-2xl p-7">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-sea-400" />
                  {method.name}
                </h3>
                <div className="space-y-2">
                  {method.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-gray-400">
                      <span className="w-5 h-5 rounded-full bg-sea-400/10 flex items-center justify-center text-[10px] text-sea-400 font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Event Processing Chain */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Event Processing Chain</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every event follows a governed workflow — from capture through validation, preview, and posting.
          </p>
          <div className="glass-card rounded-3xl p-8 overflow-x-auto">
            <div className="flex items-center gap-3 min-w-max pb-2">
              {eventChainSteps.map((s, i) => (
                <div key={s.step} className="flex items-center">
                  <div className="glass-light rounded-xl px-5 py-4 text-center hover:bg-sea-400/15 transition-colors min-w-[150px]">
                    <s.icon className="w-5 h-5 text-sea-400 mx-auto mb-2" />
                    <div className="text-xs font-bold text-white mb-1">{s.step}</div>
                    <div className="text-[10px] text-gray-400 leading-relaxed">{s.desc}</div>
                  </div>
                  {i < eventChainSteps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-sea-400 mx-1 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Settings & Configuration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Settings & Configuration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Full control over goodwill method, equity mapping, elimination flags, and consolidation behaviour.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {settingsItems.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <s.icon className="w-6 h-6 text-sea-400 mb-3" />
                  <h4 className="text-sm font-bold text-white mb-1">{s.label}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Integration with Consolidation */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration with Consolidation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            OSR events feed directly into the consolidation engine — ownership changes drive automatic recalculations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {integrationModules.map((item, i) => (
              <AnimatedSection key={item.module} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                    <item.icon className="w-4 h-4 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{item.module}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-semibold text-white pr-4">{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-sea-400 transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-400 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 glow-border text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Automate Ownership Changes?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace manual OSR spreadsheets with an event-driven engine that handles IFRS 3 goodwill,
              event chains, and automatic journal posting to consolidation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </div>
  )
}
