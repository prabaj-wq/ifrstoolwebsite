import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Gem, ArrowRight, CheckCircle2, ChevronRight, ChevronDown,
  Scale, Percent, Calculator, Layers, Database, TrendingDown, AlertTriangle, FileText
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const calcSteps = [
  'Identify Acquisition', 'Fair Value Adjustments', 'Net Assets at FV',
  'Consideration Transferred', 'NCI at Fair Value', 'Calculate Goodwill', 'Store Result'
]
const methods = [
  {
    icon: Scale, title: 'Full Goodwill (IFRS 3)',
    desc: 'Goodwill measured at 100% of the acquiree, regardless of ownership percentage. Includes NCI at fair value.',
    formula: 'Goodwill = Consideration + NCI(FV) – Net Assets(FV)',
    points: ['Full fair value of entity captured', 'NCI measured at full fair value', 'Required under IFRS 3 business combinations'],
  },
  {
    icon: Percent, title: 'Proportional Goodwill',
    desc: 'Goodwill recognized only to the extent of the parent\'s ownership interest. NCI valued proportionally.',
    formula: 'Goodwill = Consideration – (Ownership% × Net Assets(FV))',
    points: ['Only parent share recognized', 'NCI at proportionate share of net assets', 'Simpler calculation approach'],
  },
]
const impairmentSteps = [
  { icon: TrendingDown, label: 'Identify CGU' }, { icon: Calculator, label: 'Recoverable Amount' },
  { icon: Scale, label: 'Compare to Carrying' }, { icon: AlertTriangle, label: 'Recognize Loss' },
  { icon: FileText, label: 'Disclose in Notes' },
]
const integrations = [
  { module: 'Consolidation Engine', desc: 'Goodwill runs as part of the acquisition node in the 31-node DAG, feeding consolidated balance sheet.' },
  { module: 'OSR', desc: 'Ownership Structure Register provides ownership percentages and acquisition dates for goodwill calculations.' },
  { module: 'Journals', desc: 'Goodwill recognition and impairment entries posted as auditable journal lines with full traceability.' },
  { module: 'Net Assets', desc: 'Fair value adjustments to net assets at acquisition are the core input for the goodwill formula.' },
]
const faqItems = [
  { q: 'When is full goodwill required?', a: 'IFRS 3 requires full goodwill when the acquirer achieves control. This includes business combinations where NCI is measured at fair value rather than proportionate share.' },
  { q: 'How is goodwill tested for impairment?', a: 'Goodwill is allocated to Cash Generating Units (CGUs) and tested at least annually. The recoverable amount is compared to the carrying value; any excess is recognized as an impairment loss.' },
  { q: 'Can goodwill be reversed after impairment?', a: 'No. Under IAS 36, impairment losses on goodwill cannot be reversed in subsequent periods, even if recoverable amount increases.' },
  { q: 'Where is goodwill stored in the system?', a: 'acquisition_details stores consideration, fair-value net assets, NCI at acquisition and calculated goodwill. goodwill_entries holds the per-period CGU rollforward. goodwill_impairments stores CGU-level impairment test results with valuation method, rates, projections and approval.' },
  { q: 'How does goodwill integrate with OSR events?', a: 'Ownership changes detected via the OSR can trigger goodwill remeasurement. Gain-on-bargain-purchase (negative goodwill) is recognized immediately in profit or loss.' },
]

export default function GoodwillPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Gem className="w-4 h-4" />Consolidation Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Goodwill <span className="gradient-text">Calculation</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              IFRS 3 compliant goodwill recognition, impairment testing, and journal generation — fully integrated with OSR and consolidation workflows.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">What It Does</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated Goodwill Management</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Calculates goodwill at acquisition, tracks impairment testing, and generates auditable journal entries with full JSONB traceability.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Full and proportional goodwill methods', 'Annual impairment testing workflow',
                    'Net assets fair value calculation', 'Integration with OSR ownership data'].map((item) => (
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
                  {['Teams managing acquisitions and business combinations', 'Auditors requiring goodwill calculation evidence',
                    'Organizations with multiple CGU impairment tests', 'Finance teams replacing Excel-based goodwill models'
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
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Goodwill Methods</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Choose the method that matches your reporting requirements — both fully supported.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {methods.map((m, i) => (
              <AnimatedSection key={m.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-sea-400/10 flex items-center justify-center">
                      <m.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{m.title}</h3>
                  </div>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{m.desc}</p>
                  <div className="glass-light rounded-xl p-4 mb-4">
                    <div className="text-xs text-gray-500 mb-1">Formula</div>
                    <div className="font-mono text-sm text-sea-400">{m.formula}</div>
                  </div>
                  <ul className="space-y-2">
                    {m.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{p}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Calculation Process</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Goodwill is calculated at each acquisition date through a structured, auditable workflow.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {calcSteps.map((label, i) => (
                <div key={label} className="flex items-center">
                  <div className="glass-light rounded-lg px-4 py-2.5 text-center min-w-[140px] text-xs font-semibold text-white">{label}</div>
                  {i < calcSteps.length - 1 && <ChevronRight className="w-4 h-4 text-sea-400 mx-1 flex-shrink-0" />}
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-4">Example Calculation</h3>
              <div className="glass-light rounded-xl p-5 font-mono text-sm">
                <div className="text-gray-400 mb-2">Acquisition — Entity B, 75% ownership:</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { l: 'Consideration', c: '$4,500,000' },
                    { l: 'Net Assets (FV)', c: '$5,200,000' },
                    { l: 'Goodwill (Full)', c: '$1,600,000' },
                  ].map((r) => (
                    <div key={r.l} className="bg-white/5 rounded-lg p-3">
                      <div className="text-xs text-gray-500">{r.l}</div>
                      <div className="text-sea-400 font-bold">{r.c}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        {/* Goodwill Rollforward */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Goodwill Rollforward</span>
            <h2 className="text-2xl font-bold text-white mt-2 mb-4">Opening to closing, by cash-generating unit</h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-2xl">
              Every reporting period reconciles opening goodwill to closing through auditable movements,
              per CGU, with a linked journal — nothing hidden in a spreadsheet tab.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { l: 'Opening', d: 'Prior-period closing' },
                { l: 'Additions', d: 'New acquisitions' },
                { l: 'Impairments', d: 'Recognized losses' },
                { l: 'Disposals', d: 'Derecognized on disposal' },
                { l: 'FX', d: 'Translation adjustment' },
                { l: 'Other', d: 'Adjustments' },
                { l: 'Closing', d: 'Carrying amount' },
              ].map((m) => (
                <div key={m.l} className="glass-light rounded-xl p-3 text-center">
                  <div className="text-sm font-bold text-white mb-1">{m.l}</div>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{m.d}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Acquisition Inputs */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Acquisition Inputs</h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
            Goodwill is not typed in. It is derived from fair-value adjustments on a structured acquisition record.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              'Consideration paid (and any contingent consideration)',
              'Fair value of identifiable net assets acquired',
              'Non-controlling interest at acquisition',
              'Acquisition-related costs separated out',
              'Fair-value adjustments to assets & liabilities',
              'Bargain-purchase (negative goodwill) gain recognition',
            ].map((item) => (
              <div key={item} className="glass-card rounded-xl p-4 flex items-start gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Impairment Methodology (IAS 36)</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Annual impairment testing with structured CGU allocation and loss recognition.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {impairmentSteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.08}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-4 text-center hover:bg-sea-400/10 transition-all min-w-[130px]">
                    <step.icon className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                    <div className="text-sm font-bold text-white">{step.label}</div>
                  </div>
                  {i < impairmentSteps.length - 1 && <ChevronRight className="w-5 h-5 text-sea-400/40 hidden sm:block" />}
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {[
              'Recoverable amount = higher of value in use and fair value less costs of disposal',
              'CGU-level allocation of goodwill',
              'Value in use: discounted cash flows with discount & growth rates',
              'Multi-year projections with sensitivity analysis',
              'Impairment loss reduces carrying amount; never reversed',
              'Approval workflow before posting',
              'Auditable journal generated',
              'Loss disclosed in notes',
            ].map((item) => (
              <div key={item} className="glass-light rounded-xl p-3 text-xs text-gray-300 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 mt-0.5 flex-shrink-0" />{item}
              </div>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration with OSR & Consolidation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Goodwill calculation is tightly coupled with ownership data and consolidation workflows.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((item, i) => (
              <AnimatedSection key={item.module} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                    <Layers className="w-4 h-4 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{item.module}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Storage</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Data Model</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Goodwill data stored in purpose-built tables with full JSONB audit trails for auditor traceability.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Per-entity acquisition details', 'CGU-level impairment results', 'Full auditable rollforward', 'Configurable posting accounts'].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-sea-400" />Storage Tables
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'acquisition_details', desc: 'Consideration paid, fair-value net assets, NCI at acquisition, acquisition costs, contingent consideration, goodwill calculated, bargain-purchase gain' },
                    { name: 'goodwill_entries', desc: 'Per-period goodwill rollforward by CGU: opening, additions, impairments, disposals, FX translation, other adjustments, closing; linked journal' },
                    { name: 'goodwill_impairments', desc: 'CGU impairment test: recoverable vs carrying, value-in-use / fair-value-less-costs, discount & growth rates, projections, sensitivity, approval' },
                    { name: 'goodwill_settings', desc: 'Method selection (full/non-full), NCI inclusion, posting accounts, optional amortization policy' },
                  ].map((t) => (
                    <div key={t.name} className="bg-white/5 rounded-xl p-4">
                      <div className="text-sm font-mono text-sea-400 mb-1">{t.name}</div>
                      <div className="text-xs text-gray-400">{t.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left">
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
        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 glow-border text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Automate Goodwill Calculations?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace spreadsheet-based goodwill models with an IFRS 3 compliant engine that handles recognition, impairment testing, and journal generation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
