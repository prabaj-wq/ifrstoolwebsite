import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ArrowLeftRight, CheckCircle2, ChevronRight, Layers,
  Zap, Globe, Target, RefreshCw, FileText, AlertTriangle, Database,
  Users, Search, Eye, FileCheck, Lock, Briefcase, BarChart3, Cpu
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const workflowSteps = [
  { label: 'Match', desc: 'Pair IC transactions', icon: Search },
  { label: 'Review', desc: 'Validate pairs', icon: Eye },
  { label: 'Difference', desc: 'Identify variances', icon: AlertTriangle },
  { label: 'Explanation', desc: 'Document reasons', icon: FileText },
  { label: 'Eliminate', desc: 'Generate entries', icon: ArrowLeftRight },
  { label: 'Journal', desc: 'Post to GL', icon: FileCheck },
  { label: 'Consolidate', desc: 'Feed consolidation', icon: Layers },
]

const eliminationTypes = [
  { icon: BarChart3, title: 'Revenue / Expense', desc: 'Eliminate IC revenue and cost of sales to prevent double-counting in group P&L.' },
  { icon: Briefcase, title: 'Receivable / Payable', desc: 'Net IC receivables and payables to zero for clean consolidated balance sheet.' },
  { icon: Target, title: 'Investment / Equity', desc: 'Eliminate parent investment against subsidiary equity at acquisition date.' },
  { icon: RefreshCw, title: 'Dividend', desc: 'Eliminate intercompany dividends declared and paid between group entities.' },
  { icon: Database, title: 'Loan', desc: 'Eliminate IC loan balances and associated interest income/expense.' },
  { icon: AlertTriangle, title: 'Unrealized Profit', desc: 'Remove profit on IC inventory and asset transfers until realized externally.' },
  { icon: Users, title: 'Management Fees', desc: 'Eliminate intra-group management and service fee charges and recoveries.' },
  { icon: Cpu, title: 'Cost Allocations', desc: 'Eliminate shared cost allocations and overhead charges between entities.' },
]

const matchingRules = [
  { title: 'Amount Matching', desc: 'Exact or tolerance-based amount matching across counterparty entities.', icon: Target },
  { title: 'Currency Matching', desc: 'Automatic FX-adjusted matching for transactions in different currencies.', icon: Globe },
  { title: 'Period Matching', desc: 'Cross-period matching with configurable grace windows for timing gaps.', icon: RefreshCw },
  { title: 'Auto-Pairing', desc: 'Engine auto-pairs unmatched transactions using rule-based scoring.', icon: Zap },
]

const approvalSteps = [
  { role: 'IC Coordinator', action: 'Reviews matched pairs and variance explanations', icon: Search },
  { role: 'Finance Manager', action: 'Approves elimination entries and offset amounts', icon: CheckCircle2 },
  { role: 'Controller', action: 'Final sign-off before journal posting', icon: Lock },
]

const faqItems = [
  { q: 'How does the IC matching engine work?', a: 'Pairs transactions from counterparty entities using configurable rules: amount tolerance, currency adjustment, period window, and reference matching. Unmatched items surface as exceptions.' },
  { q: 'What happens when IC balances do not match?', a: 'Differences are flagged with variance reports. An explanation is required for each variance before elimination can proceed. Explanations carry forward to consolidation notes.' },
  { q: 'Can eliminations be posted as journals?', a: 'Yes. Elimination entries are posted as consolidation-type journal lines through the journal engine pipeline with full audit trail and reversal support.' },
  { q: 'How does this integrate with consolidation?', a: 'Approved elimination journals feed directly into the consolidation engine as pre-consolidation adjustments with drilldown from consolidated balances.' },
  { q: 'What elimination types are supported?', a: 'Eight types: revenue/expense, receivable/payable, investment/equity, dividends, loans, unrealized profit, management fees, and cost allocations — extensible for custom types.' },
  { q: 'Is there an approval workflow?', a: 'Yes. A three-tier chain (Coordinator → Manager → Controller) gates journal posting with timestamps and user attribution for full audit compliance.' },
]

export default function ICCockpitPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Intercompany</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Intercompany Elimination
                <br />
                <span className="gradient-text">Cockpit</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Match, review, and eliminate intercompany transactions with full audit trail.
                Eight elimination types, approval workflow, and direct integration with the
                journal engine and consolidation pipeline.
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
                  { val: '8', label: 'Elimination Types' },
                  { val: '7', label: 'Workflow Steps' },
                  { val: '3', label: 'Approval Tiers' },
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
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Overview</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">IC Elimination Engine</h2>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Automates the full intercompany elimination lifecycle — from transaction matching
                  and variance analysis to journal posting and consolidation integration. Every step
                  is auditable with full change history for regulatory compliance.
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Key Capabilities</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Built for Complex Groups</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Automated IC matching with configurable tolerance',
                    'Eight elimination types for all standard scenarios',
                    'Variance tracking with mandatory explanations',
                    'Three-tier approval chain before posting',
                    'Direct journal engine integration',
                    'Seamless feed into consolidation',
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

        {/* Workflow */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Elimination Workflow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From matching to consolidation — each step is tracked and gated.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {workflowSteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-4 text-center group hover:bg-sea-400/10 transition-all min-w-[120px]">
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

        {/* Matching Engine */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Matching Engine</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            How IC transactions are automatically paired across entities.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {matchingRules.map((r, i) => (
              <AnimatedSection key={r.title} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-4 h-full">
                  <r.icon className="w-6 h-6 text-sea-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{r.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Elimination Types */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Elimination Types</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Eight standard elimination types covering all intercompany scenarios.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {eliminationTypes.map((t, i) => (
              <AnimatedSection key={t.title} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <t.icon className="w-6 h-6 text-sea-400 mb-3" />
                  <h4 className="text-sm font-bold text-white mb-1">{t.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{t.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Approval Workflow */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Approval Workflow</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Gated Journal Posting</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Elimination entries cannot post until the full approval chain is complete.
                </p>
                <ul className="space-y-3">
                  {approvalSteps.map((s) => (
                    <li key={s.role} className="flex items-start gap-3 glass-light rounded-xl px-4 py-3">
                      <s.icon className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white">{s.role}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{s.action}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {[
                  'IC-041: Pair matched — EUR 500K / EUR 500K',
                  'IC-042: Variance EUR 1,200 — FX rate difference',
                  'IC-043: Elimination journal J-ELIM-089 created',
                  'J-ELIM-089: Approved by Finance Manager at 10:42',
                  'J-ELIM-089: Posted to GL — Dr 5001 / Cr 5001',
                ].map((v, i) => (
                  <div key={v} className="flex items-center gap-3 text-xs">
                    <div className={`w-2 h-2 rounded-full ${i <= 1 ? 'bg-sea-400' : i <= 3 ? 'bg-emerald-400' : 'bg-gray-600'}`} />
                    <span className="text-gray-300 font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Integration with Consolidation */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration with Consolidation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Elimination journals feed directly into the consolidation pipeline.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: Database, title: 'Journal Engine', desc: 'Posted as consolidation journal lines with full debit/credit validation.' },
              { icon: Layers, title: 'Consolidation Engine', desc: 'Injected as pre-consolidation adjustments with drilldown to source.' },
              { icon: FileCheck, title: 'Audit Package', desc: 'Complete trail: matched pairs, explanations, approvals, and journals.' },
            ].map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 text-center">
                  <c.icon className="w-6 h-6 text-sea-400 mx-auto mb-3" />
                  <h4 className="text-sm font-bold text-white mb-2">{c.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
                </div>
              </AnimatedSection>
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
                      <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Eliminate IC Complexity?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Automate IC matching, elimination, and journal posting with a fully auditable cockpit.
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
