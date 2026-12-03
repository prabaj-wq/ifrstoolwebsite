import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, ArrowRight, CheckCircle2, ChevronRight, ChevronDown,
  Calculator, TrendingUp, ArrowLeftRight, RefreshCw, Database,
  PieChart, DollarSign, Globe, Layers, Target, AlertTriangle
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const calcSteps = [
  'Load Subsidiary TB', 'Apply Adjustments', 'NCI % Lookup',
  'Line-by-Line Calc', 'Profit Share', 'OCI Allocation', 'Store Results'
]

const equitySteps = [
  { icon: ArrowLeftRight, label: 'Opening Balance' },
  { icon: TrendingUp, label: 'Profit Share' },
  { icon: PieChart, label: 'OCI Share' },
  { icon: DollarSign, label: 'Dividends' },
  { icon: Globe, label: 'FX Translation' },
  { icon: RefreshCw, label: 'Ownership Change' },
  { icon: Calculator, label: 'Closing Balance' },
]

const ownershipChanges = [
  { icon: ArrowLeftRight, title: 'Previous vs New', desc: 'Snapshot of ownership before and after each change event with full audit trail.' },
  { icon: Target, title: 'Trigger Detection', desc: 'Automatic detection of ownership changes from the OSR during consolidation runs.' },
  { icon: TrendingUp, title: 'Equity Adjustment', desc: 'Reclassification between parent and NCI equity without P&L impact.' },
  { icon: AlertTriangle, title: 'Loss of Control', desc: 'Full deconsolidation treatment with remeasurement of retained interest at fair value.' },
]

const integrations = [
  { module: 'Consolidation Engine', desc: 'NCI runs as a node in the 31-node DAG. Results feed directly into consolidated financial statements.' },
  { module: 'Journals', desc: 'NCI profit share and equity movement entries posted as auditable journal lines.' },
  { module: 'OSR', desc: 'Ownership Structure Register provides ownership percentages and change events driving NCI calculations.' },
  { module: 'Trial Balance', desc: 'Entity trial balances provide the raw account data for line-by-line NCI computation.' },
]

const faqItems = [
  { q: 'What is the line-by-line NCI approach?', a: 'We apply the NCI percentage to every individual account — revenue, expenses, assets, liabilities, equity — giving full traceability and IFRS compliance.' },
  { q: 'How are ownership changes handled?', a: 'Changes are detected via the OSR. Retained control = equity transaction. Loss of control = full deconsolidation per IFRS 10.' },
  { q: 'Can NCI be calculated for partial periods?', a: 'Yes. If an entity joins mid-year, NCI only applies from the acquisition date onward. Partial-period calculations are automatic.' },
  { q: 'What tables store NCI data?', a: 'nci_results (line-by-line per entity/account/period), nci_equity_movements (opening-to-closing flow), and nci_ownership_changes (previous vs new snapshots).' },
  { q: 'Is the audit trail JSONB?', a: 'Yes. Every calculation step stores inputs, formulas, and outputs as structured JSONB for full auditor traceability.' },
]

export default function NCIPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Users className="w-4 h-4" />Consolidation Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Non-Controlling <span className="gradient-text">Interest</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Line-by-line NCI calculation with full traceability, equity movement tracking, ownership change detection, and IFRS-compliant audit trail.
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated NCI Computation</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Calculates NCI across all subsidiary accounts line-by-line, tracks equity movements, detects ownership changes, and stores every step in a JSONB audit trail.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['IFRS 10 compliant calculation', 'Three-table storage model', 'Line-by-line account-level detail', 'Full JSONB audit trail'].map((item) => (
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
                    'Consolidation teams managing multi-entity groups',
                    'Auditors requiring line-by-line calculation evidence',
                    'Organizations with complex ownership structures',
                    'Finance teams replacing Excel-based NCI models'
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">NCI Calculation — Line by Line</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every account in the subsidiary trial balance is multiplied by the NCI percentage — no aggregations, no shortcuts.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {calcSteps.map((label, i) => (
                <div key={label} className="flex items-center">
                  <div className="glass-light rounded-lg px-4 py-2.5 text-center min-w-[130px] text-xs font-semibold text-white">{label}</div>
                  {i < calcSteps.length - 1 && <ChevronRight className="w-4 h-4 text-sea-400 mx-1 flex-shrink-0" />}
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-4">Result per Account</h3>
              <div className="glass-light rounded-xl p-5 font-mono text-sm">
                <div className="text-gray-400 mb-2">Example — Subsidiary X, Period Q4-2025:</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { l: 'Revenue', c: '1,000,000 × 30% = 300,000' },
                    { l: 'Total Assets', c: '5,200,000 × 30% = 1,560,000' },
                    { l: 'Net Income', c: '180,000 × 30% = 54,000' },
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

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">NCI Equity Movements</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Track the complete NCI equity flow from opening to closing balance across every period.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {equitySteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-4 text-center hover:bg-sea-400/10 transition-all min-w-[130px]">
                    <step.icon className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                    <div className="text-sm font-bold text-white">{step.label}</div>
                  </div>
                  {i < equitySteps.length - 1 && <ChevronRight className="w-5 h-5 text-sea-400/40 hidden sm:block" />}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Ownership Change Tracking</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every change in ownership percentage is detected, recorded, and accounted for correctly.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ownershipChanges.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <f.icon className="w-7 h-7 text-sea-400 mb-3" />
                  <h4 className="text-base font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Transparency</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">JSONB Audit Trail</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every calculation stores inputs, formulas, and outputs as structured JSONB. Auditors can trace any NCI figure to individual account lines.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Per-entity, per-account, per-period detail', 'Drill-down from consolidated to entity lines'].map((item) => (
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
                    { name: 'nci_results', desc: 'Line-by-line NCI per entity, account, period' },
                    { name: 'nci_equity_movements', desc: 'Opening, profit, dividends, FX, closing' },
                    { name: 'nci_ownership_changes', desc: 'Previous vs new percentage snapshots' },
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration with Consolidation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            NCI is a core step in the consolidation workflow — it consumes entity data and feeds consolidated statements.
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

        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 glow-border text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Automate NCI Calculations?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace spreadsheet-based NCI models with a line-by-line engine that provides full traceability and IFRS-compliant audit trails.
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
