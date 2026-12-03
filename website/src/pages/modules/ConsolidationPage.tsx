import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Layers, ArrowRight, CheckCircle2, Building2, GitBranch, Users,
  TrendingUp, Zap, Globe, Shield, DollarSign, BarChart3, FileText,
  Settings, Target, PieChart, Briefcase, Calculator, ArrowLeftRight,
  BookOpen, FileCheck, RefreshCw, AlertTriangle, ChevronRight,
  Database, Server, Cpu, Lock, Monitor, Cloud, Search, PlayCircle,
  PauseCircle, RotateCcw, Eye, FileSpreadsheet, ChevronDown
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const workflowSteps = [
  'Entities', 'Ownership', 'Scope', 'Trial Balances', 'IC Matching',
  'IC Eliminations', 'OSR', 'NCI', 'Goodwill', 'Adjustments',
  'FX Translation', 'Consolidated TB', 'Financial Statements', 'Excel Export'
]

const dagNodes = [
  { id: 1, name: 'Validate Inputs', color: 'from-red-500/20 to-red-600/10' },
  { id: 2, name: 'Load Trial Balances', color: 'from-orange-500/20 to-orange-600/10' },
  { id: 3, name: 'Apply Adjustments', color: 'from-yellow-500/20 to-yellow-600/10' },
  { id: 4, name: 'IC Transaction Match', color: 'from-amber-500/20 to-amber-600/10' },
  { id: 5, name: 'IC Elimination', color: 'from-sea-500/20 to-sea-600/10' },
  { id: 6, name: 'OSR Calculation', color: 'from-emerald-500/20 to-emerald-600/10' },
  { id: 7, name: 'NCI Line-by-Line', color: 'from-teal-500/20 to-teal-600/10' },
  { id: 8, name: 'Goodwill Calc', color: 'from-cyan-500/20 to-cyan-600/10' },
  { id: 9, name: 'FX Translation', color: 'from-blue-500/20 to-blue-600/10' },
  { id: 10, name: 'Sum & Validate', color: 'from-indigo-500/20 to-indigo-600/10' },
  { id: 11, name: 'Consolidated TB', color: 'from-violet-500/20 to-violet-600/10' },
  { id: 12, name: 'Generate Statements', color: 'from-purple-500/20 to-purple-600/10' },
]

const entityFeatures = [
  { title: 'Entity Hierarchy', desc: 'Define parent-subsidiary relationships with unlimited nesting depth. Visual tree view shows the complete group structure at a glance.', icon: GitBranch },
  { title: 'Currency Assignment', desc: 'Each entity operates in its own functional currency. The engine automatically detects and translates using the correct rate type per account.', icon: Globe },
  { title: 'Ownership Structures', desc: 'Model direct and indirect ownership, cross-holdings, and complex multi-tier structures with percentage and control flags.', icon: PieChart },
  { title: 'Consolidation Methods', desc: 'Full equity, partial equity, proportionate, cost, or fair value — assigned per relationship with method-switching on ownership changes.', icon: Settings },
]

const runTypes = [
  { name: 'Full Consolidation', desc: 'Processes all nodes from scratch. Used for period-end close. Validates every entity and recalculates all eliminations, FX, goodwill, and NCI.', icon: PlayCircle },
  { name: 'Incremental Run', desc: 'Processes only changed entities and their impact chain. Dramatically faster for mid-period corrections. Tracks dirty queue automatically.', icon: RefreshCw },
  { name: 'Impacted Rerun', desc: 'Identifies all downstream entities affected by a change and reruns only the impacted path. Ensures consistency without full reprocessing.', icon: RotateCcw },
]

const icEliminationTypes = [
  'Revenue & COGS elimination', 'Receivables & Payables netting',
  'Unrealized profit in inventory', 'Unrealized profit in fixed assets',
  'Intercompany dividends', 'Intercompany interest & finance costs',
  'Investment vs subsidiary equity', 'Goodwill impairment entries',
  'Deferred tax on eliminations', 'FX translation differences on IC balances'
]

const osrEvents = [
  { name: 'Acquisition', icon: Building2, desc: 'Full consolidation with goodwill per IFRS 3' },
  { name: 'Disposal', icon: ArrowLeftRight, desc: 'Deconsolidation with gain/loss recognition' },
  { name: 'Ownership Change (No Control Loss)', icon: Users, desc: 'Equity adjustment only — no P&L impact' },
  { name: 'Loss of Control', icon: Target, desc: 'Full deconsolidation, remeasure retained interest' },
  { name: 'Capital Injection', icon: DollarSign, desc: 'Increase investment, adjust equity accounts' },
  { name: 'Capital Reduction', icon: TrendingUp, desc: 'Return of capital with pro-rata adjustments' },
  { name: 'Merger', icon: Layers, desc: 'Business combination accounting per IFRS 3' },
  { name: 'Step Acquisition', icon: ChevronRight, desc: 'Remeasure previously held equity at fair value' },
]

const fxRates = [
  { type: 'Closing Rate', use: 'Monetary assets & liabilities', standard: 'IAS 21' },
  { type: 'Average Rate', use: 'Income & expenses', standard: 'IAS 21' },
  { type: 'Historical Rate', use: 'Non-monetary items at historical cost', standard: 'IAS 21' },
  { type: 'Equity Rates', use: 'Share capital, reserves at transaction date', standard: 'IAS 21' },
]

const statements = [
  { name: 'Consolidated Balance Sheet', desc: 'Assets, liabilities, and equity with NCI clearly separated. Shows both current and comparative periods.' },
  { name: 'Consolidated Income Statement', desc: 'Group revenue, cost of sales, operating profit, and net income attributable to owners of parent and to NCI.' },
  { name: 'Cash Flow Statement', desc: 'Operating, investing, and financing activities. Eliminates IC cash flows automatically.' },
  { name: 'Statement of Equity', desc: 'Movements in equity including OCI, dividends, and comprehensive income. Tracks each equity component.' },
  { name: 'Comprehensive Income', desc: 'Total comprehensive income split between attributable to parent and NCI, including all OCI items.' },
]

const advancedModules = [
  { name: 'IAS 7 Cash Flow', desc: 'Indirect and direct cash flow statements built from consolidated movements, with IC cash flows eliminated.' },
  { name: 'IAS 12 Deferred Tax', desc: 'Temporary-difference provisioning with entity, country and row-level rates, plus deferred tax journals.' },
  { name: 'IAS 33 EPS', desc: 'Basic and diluted earnings per share, including adjustments for NCI and potential ordinary shares.' },
  { name: 'IFRS 8 Segments', desc: 'Segment disclosures by operating segment, product, geography or any reporting axis you define.' },
  { name: 'IAS 29 Hyperinflation', desc: 'Restate hyperinflationary entities to current purchasing power before IAS 21 translation.' },
  { name: 'IAS 36 Impairment', desc: 'CGU-level recoverable amount testing with value-in-use and fair-value-less-costs models.' },
  { name: 'Retained Earnings & Rollforward', desc: 'Opening balance rollforward with movement analysis and retained-earnings reconciliation.' },
  { name: 'Allocation Engine', desc: 'Rule-based cost and revenue allocations across entities, accounts and reporting dimensions.' },
  { name: 'Working Capital & Ratios', desc: 'DSO, DPO, DIO and cash conversion cycle alongside liquidity, leverage and profitability ratios.' },
  { name: 'Capex Planner', desc: 'Plan, approve and track capital expenditure with depreciation and funding impact.' },
  { name: 'Tax Provisioning', desc: 'Current and deferred tax provisioning by entity with effective-tax-rate analysis.' },
  { name: 'Sign-off & Disclosures', desc: 'Digital sign-off, disclosure checklists and certification before the period is locked.' },
]

const closedCycle = [
  { step: 'Capture', desc: 'Entity trial balances, journals and IC transactions land in one governed ledger.' },
  { step: 'Consolidate', desc: 'Matching, eliminations, NCI, goodwill and FX run in a single dependency-aware pass.' },
  { step: 'Adjust', desc: 'Top-side and adjustment journals carry approvals, audit trail and period lock.' },
  { step: 'Report', desc: 'Statements, notes and board packs refresh from the same consolidated numbers.' },
  { step: 'Review & certify', desc: 'Validation, sign-off and disclosure checklists close the loop before publication.' },
]

const faqItems = [
  { q: 'How many entities can the engine handle?', a: 'Unlimited. Benchmarks show 500+ entities consolidate in under 60 seconds with incremental runs.' },
  { q: 'Can I model cross-held subsidiaries?', a: 'Yes. Direct, indirect, and cross-holdings are fully supported with effective ownership calculated through the complete chain.' },
  { q: 'How does FX handle hyperinflationary economies?', a: 'IAS 29 hyperinflation adjustment is applied before translation, restating financials to current purchasing power first.' },
  { q: 'What happens if IC balances dont match?', a: 'Configurable tolerance thresholds flag unmatched items in the validation report with drilldown to source transactions.' },
  { q: 'Can I consolidate for a specific period only?', a: 'Yes. Scope management lets you include/exclude entities per period, including single-month consolidation.' },
]

const integrations = [
  { module: 'Trial Balance', desc: 'Direct data flow — entity trial balances feed into the consolidation engine automatically.' },
  { module: 'Journals', desc: 'Consolidation eliminations post as journal entries. IC eliminations, goodwill, and NCI adjustments all generate auditable journals.' },
  { module: 'Fiscal Management', desc: 'Period lock/unlock controls. Consolidation respects fiscal period status and prevents out-of-period processing.' },
  { module: 'AI Assistant', desc: 'Natural language queries on consolidated data. Ask "What is the group NCI?" and get instant answers.' },
]

export default function ConsolidationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Layers className="w-4 h-4" />
              Financial Consolidation Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Financial Consolidation{' '}
              <span className="gradient-text">Engine</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              A 31-node directed acyclic graph processing engine that automates multi-entity consolidation,
              intercompany eliminations, NCI, goodwill, FX translation, and produces audit-ready financial statements.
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated Group Consolidation</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  The consolidation engine takes individual entity trial balances, applies ownership-based elimination rules,
                  translates foreign currencies, calculates goodwill and non-controlling interest, and produces consolidated
                  financial statements — all in a single automated run.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Full IFRS 10 compliance', 'Unlimited entity nesting', 'Real-time dirty queue tracking', 'Complete audit trail on every elimination'].map((item) => (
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
                    'Group financial controllers managing multi-entity structures',
                    'Consolidation teams replacing Excel-based processes',
                    'CFOs needing real-time consolidated group reporting',
                    'Auditors requiring traceable elimination journal entries',
                    'Organizations with complex ownership and IC transaction volumes'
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

        {/* Workflow Visual */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Consolidation Workflow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">End-to-end processing from raw entity data to published financial statements.</p>
          <div className="glass-card rounded-3xl p-8 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max pb-2">
              {workflowSteps.map((step, i) => (
                <div key={step} className="flex items-center">
                  <div className="glass-light rounded-lg px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-sea-400/15 transition-colors">{step}</div>
                  {i < workflowSteps.length - 1 && <ChevronRight className="w-4 h-4 text-sea-400 mx-1 flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Entity & Ownership */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Entity & Ownership Management</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Define your group structure with full flexibility over hierarchies, currencies, and ownership percentages.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {entityFeatures.map((f, i) => (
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

        {/* Consolidation Engine — DAG */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">The 31-Node DAG Engine</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every consolidation runs through a directed acyclic graph ensuring correct execution order,
            parallel processing of independent nodes, and automatic dependency resolution. The grid below
            shows representative stages from the 31-node engine.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
              {dagNodes.map((node) => (
                <div key={node.id} className={`rounded-xl p-3 text-center bg-gradient-to-br ${node.color} border border-white/5`}>
                  <div className="text-[10px] text-gray-500 mb-1">Node {node.id}</div>
                  <div className="text-xs font-semibold text-white">{node.name}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-4">Run Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {runTypes.map((r) => (
                  <div key={r.name} className="glass-light rounded-xl p-5">
                    <r.icon className="w-5 h-5 text-sea-400 mb-2" />
                    <h4 className="text-sm font-bold text-white mb-1">{r.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Intercompany Eliminations */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Intercompany Eliminations</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Automatic matching and elimination of all intercompany transactions with full traceability and journal generation.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Matching Engine</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Configurable tolerance thresholds per currency</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Multi-criteria matching (amount, date, reference)</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Unmatched items flagged in validation report</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Drilldown from elimination to source transactions</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Elimination Types</h3>
                <div className="grid grid-cols-1 gap-2">
                  {icEliminationTypes.map((e) => (
                    <div key={e} className="glass-light rounded-lg px-4 py-2 text-xs text-gray-300 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />{e}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* NCI & Goodwill */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">NCI & Goodwill</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Line-by-line NCI calculation and IFRS 3 goodwill computation with automated impairment testing support.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-7">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-sea-400" />Non-Controlling Interest
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Line-by-line calculation across all accounts</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />NCI share of profit/loss and OCI</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Equity movements tracking through periods</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Ownership change adjustments</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Goodwill attributed to NCI (Full goodwill method)</li>
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-7">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-sea-400" />Goodwill Calculation
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />IFRS 3 Full and Non-Full goodwill methods</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Fair value of consideration transferred</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Fair value of NCI at acquisition date</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Net identifiable assets at fair value</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Bargain purchase (negative goodwill) handling</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Impairment testing support per IAS 36</li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* OSR Events */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Ownership Structure Register</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            30 ownership event types covering every ownership change scenario. Each event triggers the correct accounting treatment automatically.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {osrEvents.map((e, i) => (
              <AnimatedSection key={e.name} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <e.icon className="w-6 h-6 text-sea-400 mb-3" />
                  <h4 className="text-sm font-bold text-white mb-1">{e.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{e.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* FX Translation */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">FX Translation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Multi-currency translation with IAS 21 compliant rate types and cumulative translation adjustment tracking in OCI.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {fxRates.map((r) => (
                <div key={r.type} className="glass-light rounded-xl p-5 text-center">
                  <h4 className="text-sm font-bold text-white mb-1">{r.type}</h4>
                  <p className="text-xs text-gray-400 mb-2">{r.use}</p>
                  <span className="text-[10px] text-sea-400 bg-sea-400/10 px-2 py-1 rounded-full">{r.standard}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-3">Translation Process</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
                <div className="glass-light rounded-xl p-4">
                  <h4 className="font-semibold text-white mb-1">1. Classify Accounts</h4>
                  <p>Monetary vs non-monetary classification determines rate type per IAS 21.</p>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <h4 className="font-semibold text-white mb-1">2. Apply Rates</h4>
                  <p>Each account translated at the appropriate closing, average, or historical rate.</p>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <h4 className="font-semibold text-white mb-1">3. CTA in OCI</h4>
                  <p>Cumulative translation adjustment flows to equity via OCI, not through profit or loss.</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Financial Statements */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Financial Statements Output</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Consolidation produces all required IFRS financial statements with comparative periods, ready for reporting and audit.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {statements.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <FileText className="w-6 h-6 text-sea-400 mb-3" />
                  <h4 className="text-base font-bold text-white mb-2">{s.name}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
            <AnimatedSection delay={0.4}>
              <div className="glass-card rounded-2xl p-6 h-full border border-sea-400/20">
                <FileSpreadsheet className="w-6 h-6 text-sea-400 mb-3" />
                <h4 className="text-base font-bold text-white mb-2">Excel Export</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Export any statement to Excel with formatting, formulas, and drilldown links.
                  Supporting schedules and elimination details included.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>

        {/* Advanced Close Modules */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Beyond Consolidation: The Full Close</h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
            Consolidation is the apex, but a close is not finished at the consolidated trial balance.
            These modules carry the same data through tax, disclosure, analytics and sign-off.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {advancedModules.map((mod, i) => (
              <AnimatedSection key={mod.name} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <h4 className="text-sm font-bold text-white mb-1.5">{mod.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{mod.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Closed Cycle */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="text-center mb-10">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Closed-Cycle Reduction</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">Five stages. One connected loop.</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                The cycle only closes when the last reviewer signs off. IFRS Tool keeps every stage on the
                same data, so effort moves from rebuilding reports to reviewing them.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {closedCycle.map((stage, i) => (
                <div key={stage.step} className="relative glass-light rounded-xl p-4">
                  <div className="w-7 h-7 rounded-full bg-sea-400/10 border border-sea-400/20 text-sea-400 text-xs font-bold flex items-center justify-center mb-3">
                    {i + 1}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{stage.step}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{stage.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { value: 'No re-keying', label: 'Office documents read from the same consolidated source' },
                { value: 'No black box', label: 'Every elimination and adjustment is an auditable journal' },
                { value: 'No stale pack', label: 'Word and PowerPoint refresh after the final adjustment' },
              ].map((item) => (
                <div key={item.value} className="text-center glass-light rounded-xl p-4">
                  <div className="text-sm font-bold gradient-text mb-1">{item.value}</div>
                  <p className="text-xs text-gray-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Dashboard */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Real-Time Monitoring</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Consolidation Dashboard</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Monitor every consolidation run in real time. Track dirty queues, view node execution progress,
                  drill into elimination details, and validate results before publishing.
                </p>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Dirty queue: entities needing reprocessing after data changes',
                    'Run progress: visual DAG with node status (pending/running/complete)',
                    'Validation report: all warnings and errors before posting',
                    'Drilldown: from consolidated line to eliminating journal to source transaction',
                    'Period lock: prevent consolidation after close is finalized'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Entities in Scope', value: '12', status: 'complete' },
                  { label: 'IC Pairs Matched', value: '847 / 850', status: 'warning' },
                  { label: 'Unmatched Items', value: '3', status: 'warning' },
                  { label: 'NCI Calculated', value: 'Yes', status: 'complete' },
                  { label: 'Goodwill Tested', value: 'Yes', status: 'complete' },
                  { label: 'FX Translated', value: '4 currencies', status: 'complete' },
                  { label: 'Consolidation Status', value: 'Ready to Post', status: 'complete' },
                ].map((item) => (
                  <div key={item.label} className="glass-light rounded-xl px-5 py-3 flex items-center justify-between">
                    <span className="text-sm text-gray-400">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{item.value}</span>
                      <div className={`w-2 h-2 rounded-full ${item.status === 'complete' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Consolidation is the apex module — it consumes data from lower modules and produces the group output.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((item, i) => (
              <AnimatedSection key={item.module} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                    <Database className="w-4 h-4 text-sea-400" />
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Automate Group Consolidation?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace spreadsheet-based consolidation with an auditable, automated engine that handles eliminations,
              NCI, goodwill, and FX translation in a single run.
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
