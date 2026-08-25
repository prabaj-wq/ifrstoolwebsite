import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, ArrowRight, CheckCircle2, AlertTriangle, DollarSign,
  Calculator, Calendar, TrendingUp, BarChart3, ChevronRight,
  Building2, Landmark, GitBranch, Eye, Clock, Upload, Download,
  Layers, Zap, Shield, Database, Globe, FileSpreadsheet, BookOpen,
  PieChart, Settings, RefreshCw, ArrowLeftRight, Target, Briefcase,
  FileCheck, Lock, MapPin, Brain, Ban, Plus, Minus
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const lifecycleSteps = [
  { icon: Plus, label: 'Lease Creation', desc: 'Define all lease parameters' },
  { icon: Calculator, label: 'Initial Measurement', desc: 'NPV & ROU asset calculation' },
  { icon: BarChart3, label: 'Schedule Generation', desc: 'Depreciation & interest schedules' },
  { icon: Calendar, label: 'Period Accounting', desc: 'Monthly journal entries' },
  { icon: RefreshCw, label: 'Events', desc: 'Modifications & remeasurements' },
  { icon: Target, label: 'Remeasurement', desc: 'Recalculate on changes' },
  { icon: FileText, label: 'Journals', desc: 'Automated posting' },
  { icon: PieChart, label: 'Reports', desc: 'Disclosure & analytics' },
]

const leaseInputs = [
  { category: 'Core Details', items: ['Commencement Date', 'Lease Term (months)', 'Payment Frequency', 'Payment Timing (Advance/Arrears)', 'Currency'] },
  { category: 'Financial', items: ['Discount Rate (IBR)', 'Incremental Borrowing Rate', 'Residual Value Guarantee', 'Variable Lease Payments'] },
  { category: 'Costs & Incentives', items: ['Initial Direct Costs', 'Lease Incentives Received', 'Prepayments', 'Restoration Costs'] },
  { category: 'Options', items: ['Extension Options', 'Termination Options', 'Purchase Options', 'Renewal Assumptions'] },
  { category: 'Classification', items: ['Asset Category', 'Short-Term Detection', 'Low-Value Detection', 'Finance vs Operating'] },
  { category: 'Reference', items: ['Lease Name & Contract ID', 'Landlord Details', 'Entity Assignment', 'Book Assignment', 'Location (Google Maps)'] },
]

const calculationFeatures = [
  { icon: Calculator, title: 'NPV Calculation Engine', desc: 'Iterative discount factor engine supporting advance and arrears timing. Handles complex payment structures with precision.' },
  { icon: TrendingUp, title: 'ROU Asset Measurement', desc: 'Initial measurement includes initial direct costs, lease incentives, prepayments, and restoration cost estimates.' },
  { icon: BarChart3, title: 'Lease Liability Schedule', desc: 'Period-by-period amortization with interest expense calculation and principal reduction tracking.' },
  { icon: FileSpreadsheet, title: 'Depreciation Engine', desc: 'Straight-line depreciation over lease term or useful life. Automatic adjustment for modifications and impairments.' },
  { icon: ArrowLeftRight, title: 'Payment Schedules', desc: 'Manual entry, Excel import/export, and batch import capabilities. Supports bulk operations across portfolios.' },
  { icon: Database, title: 'Calculation Folders', desc: 'Group leases with shared account mapping and journal configuration for streamlined batch processing.' },
]

const eventTypes = [
  { name: 'Lease Modification', icon: Settings, desc: 'Scope changes, payment adjustments, term extensions' },
  { name: 'Early Termination', icon: Ban, desc: 'Derecognition with gain/loss calculation' },
  { name: 'Reassessment', icon: RefreshCw, desc: 'Lease term or payment probability changes' },
  { name: 'Rate Change', icon: TrendingUp, desc: 'Discount rate recalculation on index changes' },
  { name: 'COVID-19 Concession', icon: Shield, desc: 'Government-mandated rent relief handling' },
  { name: 'Buyback Option', icon: DollarSign, desc: 'Purchase option exercise accounting' },
  { name: 'Residual Value Change', icon: Target, desc: 'RGR modification and liability adjustment' },
  { name: 'Index Change', icon: Globe, desc: 'CPI/RPI-linked payment adjustments' },
  { name: 'Extension Exercise', icon: Calendar, desc: 'Renewal option exercise and term update' },
  { name: 'Termination Exercise', icon: Ban, desc: 'Early termination right exercise' },
  { name: 'Sublease Creation', icon: Layers, desc: 'Head lease to sublease relationship setup' },
  { name: 'Currency Change', icon: Globe, desc: 'Functional currency re-denomination' },
  { name: 'Impairment', icon: AlertTriangle, desc: 'ROU asset impairment per IAS 36' },
  { name: 'Remeasurement', icon: Calculator, desc: 'Lease liability remeasurement triggers' },
  { name: 'Transfer', icon: ArrowLeftRight, desc: 'Lease transfer between entities' },
  { name: 'Classification Change', icon: FileText, desc: 'Operating to finance reclassification' },
]

const versionControlFeatures = [
  'Full version history with timestamps and user attribution',
  'One-click restore to any previous version',
  'Side-by-side comparison of version changes',
  'Automated versioning on modifications',
  'Audit trail linking versions to events',
]

const deferredTaxItems = [
  { item: 'Temporary Difference', calc: 'Closing Lease Liability − ROU Asset Carrying Value' },
  { item: 'Deferred Tax Liability', calc: 'Temporary Difference × Tax Rate' },
  { item: 'Period Movement', calc: 'Closing DTL − Opening DTL' },
  { item: 'Tax Shield on Interest', calc: 'Interest Expense × Tax Rate' },
]

const lessorFeatures = [
  { category: 'Classification Tests', items: ['Finance Lease Transfer Test', 'PV of Payments Test', 'Lease Term Test', 'Specialized Asset Test', 'Alternative Use Test'] },
  { category: 'Finance Lease', items: ['Net Investment in Lease', 'Interest Income Recognition', 'Manufacturer/Dealer Profit', 'Unearned Finance Income'] },
  { category: 'Operating Lease', items: ['Lease Income Recognition', 'Asset Depreciation', 'Variable Payment Handling', 'Incentive Allocation'] },
  { category: 'Reports', items: ['Lessor Maturity Analysis', 'Net Investment Schedule', 'Interest Income Report', 'Classification Summary'] },
]

const integrationConnections = [
  { name: 'Asset Register', desc: 'Auto-create fixed assets from lease ROU calculations. Sync depreciation methods and useful lives.', icon: Database },
  { name: 'Journals', desc: 'Push journal entries to GL with drilldown from journal line back to source lease.', icon: FileText },
  { name: 'Consolidation', desc: 'Lease eliminations for intercompany leases. FX translation in consolidation currency.', icon: Layers },
  { name: 'Accounts Payable', desc: 'Match lease invoices against calculated payments. Variance analysis for audit.', icon: DollarSign },
]

const faqItems = [
  { q: 'How does the system handle short-term leases?', a: 'IFRS 16 short-term exemption applies to leases with term ≤12 months. Our system automatically detects qualifying leases and allows you to apply the exemption on a portfolio basis.' },
  { q: 'Can I import lease data from Excel?', a: 'Yes. We support bulk import via Excel templates with validation. The system validates all 500+ parameters on import and provides a detailed error report for any issues.' },
  { q: 'How are lease modifications handled?', a: 'Modifications trigger automatic remeasurement. The system recalculates the liability using a revised discount rate and adjusts the ROU asset proportionally. Full change log is maintained.' },
  { q: 'What about subleases?', a: 'Our sublease module handles head lease to sublease relationships, including classification tests, separate schedules, and intercompany elimination entries.' },
  { q: 'Can I run what-if scenarios?', a: 'Yes. The scenario engine lets you model rent changes, term extensions, rate changes, and early terminations with instant impact preview before committing changes.' },
  { q: 'How does FX translation work for leases?', a: 'Leases can be translated using closing rate, average rate, or historical rate methods. FX gains/losses are tracked separately and reported in the appropriate OCI or P&L line.' },
]

export default function IFRS16Page() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IFRS 16</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Lease Accounting
                <br />
                <span className="gradient-text">Made Effortless</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                The most comprehensive IFRS 16 lease accounting engine. Manage 500+ parameters per lease,
                generate automated schedules, handle 15+ event types, perform scenario modeling,
                and produce audit-ready reports — all from a single platform.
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
                  { val: '500+', label: 'Parameters per Lease' },
                  { val: '15+', label: 'Event Types' },
                  { val: '150+', label: 'Currencies' },
                  { val: '10+', label: 'Report Types' },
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
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">What is IFRS 16?</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Lease Accounting Standard</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  IFRS 16 requires lessees to recognize a right-of-use (ROU) asset and lease liability for virtually
                  all leases on the balance sheet. This eliminated the off-balance-sheet treatment of operating leases,
                  fundamentally changing how organizations account for real estate, equipment, and fleet leases.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Our module handles both lessee and lessor accounting with full compliance, automated calculations,
                  and comprehensive reporting — replacing complex spreadsheets with an intelligent engine.
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Built for Finance Teams</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {['IFRS 16 compliance officers managing large lease portfolios',
                    'Shared service centers processing hundreds of leases monthly',
                    'Finance teams needing automated journal generation',
                    'Auditors requiring full traceability and documentation',
                    'Organizations transitioning from IAS 17 or ASC 842',
                    'Companies with multi-currency lease portfolios'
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

        {/* Lease Lifecycle */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">The Lease Lifecycle</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From creation to reporting, every step is automated and auditable.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {lifecycleSteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="glass-card rounded-xl px-5 py-4 text-center group hover:bg-sea-400/10 transition-all min-w-[130px]">
                    <step.icon className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                    <div className="text-sm font-bold text-white">{step.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{step.desc}</div>
                  </div>
                  {i < lifecycleSteps.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-sea-400/40 hidden sm:block" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Lease Creation Inputs */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Lease Creation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Comprehensive input capture with 500+ configurable parameters per lease.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaseInputs.map((cat, i) => (
              <AnimatedSection key={cat.category} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-6 h-full">
                  <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-sea-400" />
                    {cat.category}
                  </h4>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Calculation Engine */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Calculation Engine</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Precision calculations across the entire lease lifecycle with real-time recalculation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {calculationFeatures.map((f, i) => (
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

        {/* Events & Modifications */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Events & Modifications</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            16+ event types with full modification accounting, change logs, and recalculation engine.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {eventTypes.map((e, i) => (
              <AnimatedSection key={e.name} delay={i * 0.03}>
                <div className="glass-card rounded-xl p-4 group hover:bg-sea-400/10 transition-all">
                  <e.icon className="w-5 h-5 text-sea-400 mb-2" />
                  <h4 className="text-sm font-bold text-white mb-1">{e.name}</h4>
                  <p className="text-xs text-gray-500">{e.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Version Control */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Version Control</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Full Audit Trail</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every change to a lease is tracked with full version history. Restore any previous
                  version with one click. Compare changes side-by-side and maintain complete traceability
                  for audit purposes.
                </p>
                <ul className="space-y-2">
                  {versionControlFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {['v3.2 — Rate change to 4.25%', 'v3.1 — Extended term by 12 months', 'v3.0 — Initial measurement', 'v2.0 — Term adjustment', 'v1.0 — Lease created'].map((v, i) => (
                  <div key={v} className="flex items-center gap-3 text-sm">
                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-sea-400' : 'bg-gray-600'}`} />
                    <span className="text-gray-300">{v}</span>
                    <span className="text-gray-600 ml-auto text-xs">{i === 0 ? 'Current' : `${i + 1} versions ago`}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Deferred Tax */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Deferred Tax</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Automated deferred tax calculation on temporary differences between carrying amounts and tax bases.
          </p>
          <div className="glass-card rounded-2xl overflow-hidden max-w-3xl mx-auto">
            <div className="grid grid-cols-2 bg-sea-400/10 px-6 py-3">
              <span className="text-sm font-bold text-sea-400">Item</span>
              <span className="text-sm font-bold text-sea-400">Calculation</span>
            </div>
            {deferredTaxItems.map((d, i) => (
              <div key={d.item} className={`grid grid-cols-2 px-6 py-4 ${i % 2 === 0 ? 'bg-white/5' : ''}`}>
                <span className="text-sm text-gray-300">{d.item}</span>
                <span className="text-sm text-gray-400 font-mono">{d.calc}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Scenarios & Simulation */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Scenarios & Simulation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            What-if analysis engine with impact preview. Test scenarios before committing real changes.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Rent +10%', desc: 'Model 10% rent increase impact on liabilities' },
              { name: 'Extend 2 Years', desc: 'Assess 24-month lease extension impact' },
              { name: 'Rate +1%', desc: 'Sensitivity analysis for rate increase' },
              { name: 'Early Termination', desc: 'Model termination penalty impact' },
              { name: 'Short-Term Exemption', desc: 'Test short-term lease eligibility' },
              { name: 'Low-Value Exemption', desc: 'Assess low-value asset qualification' },
              { name: 'Rent -5%', desc: 'Evaluate rent reduction scenario' },
              { name: 'Currency Change', desc: 'Model FX rate shift impact' },
            ].map((t) => (
              <div key={t.name} className="glass-card rounded-xl p-4 text-center group hover:bg-sea-400/10 transition-colors cursor-pointer">
                <div className="text-sm font-bold text-white group-hover:text-sea-400 transition-colors mb-1">{t.name}</div>
                <div className="text-xs text-gray-500">{t.desc}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Lessor Accounting */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Lessor Accounting</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Separate lessor module with finance and operating lease classification.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {lessorFeatures.map((cat, i) => (
              <AnimatedSection key={cat.category} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <h4 className="text-sm font-bold text-white mb-3">{cat.category}</h4>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-gray-400">
                        <CheckCircle2 className="w-3 h-3 text-sea-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Reporting & Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Reporting & Export</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: BarChart3, name: 'Lease Dashboard', desc: 'Visual analytics with configurable charts, portfolio composition, and geographic heatmap' },
              { icon: FileText, name: 'Maturity Analysis', desc: 'IFRS 16 required maturity analysis with undiscounted and discounted lease payments' },
              { icon: PieChart, name: 'Sensitivity Analysis', desc: 'Impact of discount rate and payment changes on lease liabilities' },
              { icon: FileSpreadsheet, name: 'Schedule Reports', desc: 'Complete depreciation and interest schedules with drilldown capability' },
              { icon: BookOpen, name: 'Disclosure Notes', desc: 'Auto-generated IFRS 16 disclosure notes ready for financial statements' },
              { icon: FileCheck, name: 'Audit Package', desc: 'Full audit trail with source documents, calculations, and approval history' },
              { icon: Download, name: 'Excel Export', desc: 'Async export with progress tracking, formula-based and value-based options' },
              { icon: Upload, name: 'Batch Import', desc: 'Bulk lease creation via validated Excel templates with error reporting' },
              { icon: MapPin, name: 'Drilldown Reports', desc: 'Navigate from summary to individual lease schedules with one click' },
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

        {/* Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration Points</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            IFRS 16 connects seamlessly across the financial close ecosystem.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {integrationConnections.map((c, i) => (
              <AnimatedSection key={c.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{c.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
                  </div>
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Simplify IFRS 16?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace complex spreadsheets with our automated lease accounting engine.
              Start your free trial today.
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
