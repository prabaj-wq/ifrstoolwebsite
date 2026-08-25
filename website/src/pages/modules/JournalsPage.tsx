import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, ArrowRight, CheckCircle2, ChevronRight, Building2,
  GitBranch, Upload, Download, Layers, Zap, Database, Globe,
  FileSpreadsheet, PieChart, Settings, RefreshCw, Shield,
  FileCheck, Lock, Target, BookOpen, Plus, Minus, ArrowLeftRight
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const journalTypes = [
  { code: 'ORIGINAL', name: 'Original Journal', desc: 'Standard accounting entries for day-to-day transactions with full debit/credit validation', icon: FileText, color: 'from-blue-400 to-blue-600' },
  { code: 'ENTITY', name: 'Entity Journal', desc: 'Entity-level entries specific to a single legal entity with local GAAP compliance', icon: Building2, color: 'from-emerald-400 to-emerald-600' },
  { code: 'CONSOLIDATION', name: 'Consolidation Journal', desc: 'Group-level adjustments, eliminations, and consolidation entries for financial reporting', icon: Layers, color: 'from-purple-400 to-purple-600' },
  { code: 'IC', name: 'Intercompany Journal', desc: 'Cross-entity intercompany transactions with automatic matching and elimination', icon: ArrowLeftRight, color: 'from-amber-400 to-amber-600' },
]

const workflowSteps = [
  { label: 'Draft', desc: 'Create and edit', icon: FileText },
  { label: 'Submit', desc: 'Send for review', icon: ArrowRight },
  { label: 'Approve', desc: 'Authorization check', icon: CheckCircle2 },
  { label: 'Post', desc: 'GL posting', icon: Target },
  { label: 'Reverse', desc: 'Reversal support', icon: RefreshCw },
]

const features = [
  { icon: BookOpen, title: 'Journal Templates', desc: 'Save recurring entry patterns as templates. Apply with one click. Supports conditional fields and dynamic line generation.' },
  { icon: RefreshCw, title: 'Recurring Journals', desc: 'Template-based recurring generation with frequency scheduling. Monthly, quarterly, or custom periods with auto-posting.' },
  { icon: Shield, title: 'Control Group Balancing', desc: 'Engine validates debit/credit balance per control group. Blocks posting if out of balance with detailed variance report.' },
  { icon: Zap, title: 'Smart Selector', desc: 'Query-based journal line population. Pull balances, subledger data, or calculated amounts directly into journal lines.' },
  { icon: Settings, title: 'Custom Fields', desc: 'Dynamic custom field management. Add entity-specific fields without code changes. Supports text, number, date, and lookup types.' },
  { icon: Globe, title: 'Multi-Currency', desc: 'Automatic FX rate application. Realized and unrealized gain/loss tracking. Functional and reporting currency support.' },
]

const moduleIntegrations = [
  { name: 'IFRS 16', desc: 'Push lease accounting journals with drilldown from journal line to source lease schedule.', icon: FileText },
  { name: 'IAS 16', desc: 'Asset depreciation and impairment journals with automatic posting to fixed asset module.', icon: Database },
  { name: 'Consolidation', desc: 'Feed elimination entries and intercompany adjustments directly into consolidation engine.', icon: Layers },
]

const auditFeatures = [
  'Full change history with old/new values per line',
  'User attribution with timestamps',
  'Source transaction drilldown',
  'Approval chain documentation',
  'Reversal audit trail',
]

const faqItems = [
  { q: 'How does the journal balancing validation work?', a: 'The control group engine validates that total debits equal total credits within each defined control group. If a batch fails validation, it cannot be posted until corrected. The system provides a variance report showing the exact imbalance amount.' },
  { q: 'Can I import journals from Excel?', a: 'Yes. We support bulk journal import via Excel templates. The system validates all lines on import including account existence, balance checks, and period validity. A detailed error report is provided for any rejected lines.' },
  { q: 'What is a Smart Selector?', a: 'Smart Selectors are saved query definitions that automatically populate journal lines based on criteria. For example, pull all open payables over 30 days, or calculate depreciation for all assets in a category.' },
  { q: 'How do recurring journals work?', a: 'Create a journal template with the frequency and offset parameters. The system generates journal batches automatically on the defined schedule. Generated journals follow the standard workflow (Draft → Submit → Approve → Post).' },
  { q: 'Can journals be pushed to other modules?', a: 'Yes. The enterprise engine supports module push. Journals can be sent to IFRS 16, IAS 16, consolidation, and custom modules with full traceability back to the source journal.' },
  { q: 'What audit trail is maintained?', a: 'Every journal line change is captured with old and new values, user, timestamp, and reason code. Approval chains are documented. Source transactions are linked for full drilldown capability.' },
]

export default function JournalsPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Enterprise Journals</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Enterprise Journal
                <br />
                <span className="gradient-text">Engine</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Full-featured journal management with batch processing, enterprise journal types,
                workflow automation, templates, recurring entries, and control group balancing.
                Push journals to IFRS 16, IAS 16, and consolidation modules.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-sea-400" />
                At a Glance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '4', label: 'Journal Types' },
                  { val: '5', label: 'Workflow Steps' },
                  { val: '∞', label: 'Custom Fields' },
                  { val: '100%', label: 'Audit Trail' },
                ].map((s) => (
                  <div key={s.label} className="text-center glass-light rounded-xl p-3">
                    <div className="text-xl font-bold gradient-text">{s.val}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Overview */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Overview</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Journal Management Engine</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Enterprise-grade journal engine supporting four journal types, automated workflow,
                  template-based recurring entries, and deep integration with the IFRS 16, IAS 16,
                  and consolidation modules. Every entry is fully auditable with drilldown to source transactions.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Debit/credit validation, control group balancing, and multi-currency support ensure
                  accurate financial posting. Import from Excel, use Smart Selectors for line population,
                  or create journals manually — the engine handles it all.
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Key Capabilities</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Built for Complex Accounting</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Four journal types: Original, Entity, Consolidation, Intercompany',
                    'Automated workflow with approval chains and reversal support',
                    'Template-based journal creation and recurring generation',
                    'Smart Selectors for query-based line population',
                    'Control group balancing with real-time validation',
                    'Module push to IFRS 16, IAS 16, and Consolidation',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Journal Types */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Enterprise Journal Types</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Four specialized journal types for different accounting scenarios.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {journalTypes.map((t, i) => (
              <AnimatedSection key={t.code} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 flex items-start gap-4 h-full">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                    <t.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-sea-400 bg-sea-400/10 px-2 py-0.5 rounded">{t.code}</span>
                    <h4 className="text-sm font-bold text-white mt-2 mb-1">{t.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Workflow */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Journal Workflow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From draft to posting — each step is tracked and auditable.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {workflowSteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-4 text-center group hover:bg-sea-400/10 transition-all min-w-[130px]">
                    <step.icon className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                    <div className="text-sm font-bold text-white">{step.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{step.desc}</div>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-sea-400/40 hidden sm:block" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Features */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Powerful Features</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Templates, recurring entries, balancing, and smart automation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{f.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Module Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Journals push seamlessly across the financial close ecosystem.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {moduleIntegrations.map((c, i) => (
              <AnimatedSection key={c.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center mx-auto mb-4">
                    <c.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{c.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Audit Trail */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Audit Trail</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Full Change History</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every journal line change is captured with old and new values. User attribution,
                  timestamps, approval chains, and source transaction links provide complete
                  traceability for audit and compliance.
                </p>
                <ul className="space-y-2">
                  {auditFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {[
                  'Line 3: Account 5001 — Changed amount 50,000 → 52,500',
                  'Batch B-2024-001: Submitted by J. Smith at 14:32',
                  'Batch B-2024-001: Approved by M. Johnson at 16:15',
                  'Batch B-2024-001: Posted to GL at 16:20',
                  'Batch B-2023-412: Reversed by System at 00:00',
                ].map((v, i) => (
                  <div key={v} className="flex items-center gap-3 text-xs">
                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-sea-400' : 'bg-gray-600'}`} />
                    <span className="text-gray-300 font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Reporting & Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Reporting & Export</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: PieChart, name: 'Pivot Reports', desc: 'Dynamic pivot tables with drag-and-drop field arrangement and custom grouping' },
              { icon: Target, name: 'Drilldown Reports', desc: 'Navigate from summary totals to individual journal lines to source transactions' },
              { icon: FileSpreadsheet, name: 'Excel Export', desc: 'Async export with progress tracking. Formula-based and value-based options' },
              { icon: Upload, name: 'Excel Import', desc: 'Bulk journal import via validated Excel templates with error reporting' },
              { icon: FileCheck, name: 'Balance Reports', desc: 'Control group balance reports with variance analysis and exception highlighting' },
              { icon: Lock, name: 'Audit Package', desc: 'Full audit trail with source documents, calculations, and approval history' },
            ].map((r) => (
              <div key={r.name} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <r.icon className="w-5 h-5 text-sea-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">{r.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((faq, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-sea-400 transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Master Journal Entries?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Automate your journal workflows with enterprise-grade balancing, templates, and module integration.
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
