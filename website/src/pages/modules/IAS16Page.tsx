import { Link } from 'react-router-dom'
import {
  Building2, ArrowRight, CheckCircle2, AlertTriangle, Zap, Layers,
  Calculator, BarChart3, FileText, RefreshCw, DollarSign, GitBranch,
  Database, Clock, Eye, TrendingUp, Settings, FileSpreadsheet, Download,
  Upload, Shield, Target, PieChart, Calendar, BookOpen, Landmark,
  ChevronRight, RotateCcw, GitCommit, ArrowUpRight, ArrowDownRight, Globe
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const lifecycleSteps = [
  { icon: GitCommit, label: 'Recognition', desc: 'Initial measurement at cost', color: 'from-emerald-400 to-teal-500' },
  { icon: RefreshCw, label: 'Depreciation', desc: 'Systematic allocation over useful life', color: 'from-blue-400 to-cyan-500' },
  { icon: TrendingUp, label: 'Revaluation', desc: 'Fair value adjustments with surplus', color: 'from-violet-400 to-purple-500' },
  { icon: AlertTriangle, label: 'Impairment', desc: 'Recoverable amount testing', color: 'from-amber-400 to-orange-500' },
  { icon: RotateCcw, label: 'Disposal', desc: 'Gain/loss on derecognition', color: 'from-rose-400 to-red-500' },
]

const depreciationMethods = [
  { name: 'Straight Line (SLM)', formula: '(Cost - Residual Value) / Useful Life', desc: 'Equal allocation of depreciable amount over each period. Most common for assets with uniform benefit consumption.', use: 'Buildings, furniture, fixtures' },
  { name: 'Written Down Value (WDV)', formula: 'NBV × Depreciation Rate', desc: 'Accelerated method applying a constant rate to diminishing net book value. Higher depreciation expense in early years.', use: 'Vehicles, technology assets' },
  { name: 'Units of Production', formula: '(Cost - Residual Value) × (Units This Period / Total Estimated Units)', desc: 'Depreciation based on actual usage or output rather than time. Expense varies with production volume.', use: 'Machinery, equipment, mining assets' },
]

const eventTypes = [
  { type: 'RECOGNITION', desc: 'Asset initially recorded at cost', icon: GitCommit },
  { type: 'DEPRECIATION', desc: 'Periodic depreciation charge recognized', icon: RefreshCw },
  { type: 'REVALUATION', desc: 'Fair value adjustment with OCI surplus', icon: TrendingUp },
  { type: 'IMPAIRMENT', desc: 'Loss recognized when NBV exceeds recoverable amount', icon: AlertTriangle },
  { type: 'DISPOSAL', desc: 'Asset derecognized with gain/loss calculation', icon: RotateCcw },
  { type: 'COMPONENT_REPLACEMENT', desc: 'Individual component derecognized and replaced', icon: Layers },
  { type: 'TRANSFER', desc: 'Asset moved between classes or categories', icon: ArrowRight },
  { type: 'USEFUL_LIFE_CHANGE', desc: 'Revised estimate of remaining useful life', icon: Clock },
  { type: 'MODEL_CHANGE', desc: 'Switch between cost and revaluation model', icon: Settings },
]

const reports = [
  { icon: BarChart3, name: 'Asset Register', desc: 'Complete listing of all PPE with carrying amounts, depreciation, and movements' },
  { icon: FileSpreadsheet, name: 'Movement Rollforward', desc: 'Opening to closing reconciliation with additions, disposals, and adjustments' },
  { icon: Calculator, name: 'Depreciation Schedule', desc: 'Period-by-period depreciation charges by method, asset, and component' },
  { icon: BookOpen, name: 'Journal Entries', desc: 'Auto-generated double-entry journals for all PPE transactions' },
  { icon: PieChart, name: 'Category Summary', desc: 'Aggregated balances and movements by asset class' },
  { icon: FileText, name: 'Disclosure Notes', desc: 'IFRS-compliant PPE disclosure notes ready for financial statements' },
]

const faqItems = [
  { q: 'How does the cost model differ from the revaluation model?', a: 'IAS 16.30 carries assets at cost less accumulated depreciation and impairment. The revaluation model (IAS 16.31) carries assets at revalued amount with changes recognized in OCI.' },
  { q: 'Can I track individual components of an asset?', a: 'Yes. IAS 16.43-47 requires component accounting for significant parts. Each component is tracked independently with its own useful life, depreciation method, and residual value.' },
  { q: 'How does event sourcing work for asset tracking?', a: 'Every state change is recorded as an immutable event. Current state is reconstructed by replaying events. Snapshots are taken after each event for fast point-in-time queries.' },
  { q: 'What is the dual book support feature?', a: 'Dual book tracks the same assets under both IFRS and local GAAP simultaneously. Events are applied to both books, with differences in depreciation or revaluation policy handled per book.' },
  { q: 'How are disposals handled?', a: 'The system calculates gain or loss as disposal proceeds minus carrying amount. Accumulated depreciation and impairment are reversed, and the net difference is posted to P&L.' },
]

export default function IAS16Page() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IAS 16</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Property, Plant
                <br />
                <span className="gradient-text">& Equipment</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Complete lifecycle management for property, plant and equipment under IAS 16. 
                From recognition to disposal, with component accounting, revaluation, 
                event sourcing, and full dual-book support — all audit-ready.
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
                Key Numbers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '9', label: 'Event Types' },
                  { val: '3', label: 'Depreciation Methods' },
                  { val: '7+', label: 'Export Templates' },
                  { val: '2', label: 'Book Models' },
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

        {/* Problem & Solution */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-red-400 uppercase tracking-wider">The Problem</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">PPE Management Is Fragmented</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Spreadsheets can't handle component-level tracking across thousands of assets</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Revaluation adjustments require manual recompute of depreciation schedules</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Dual reporting for IFRS and local GAAP doubles the workload</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Audit trails are scattered across files with no event-level traceability</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">One Engine, Full Lifecycle</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Event-sourced asset lifecycle with immutable audit trail</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Component accounting with independent depreciation per component</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Parallel IFRS and local GAAP books from a single event stream</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Automated journal entries, reports, and disclosure notes</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Asset Lifecycle Visual */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Asset Lifecycle</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Every PPE event is captured, immutable, and reconstructable. Full state at any point in time.</p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {lifecycleSteps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.08} className="w-full md:w-auto">
                <div className="glass-card rounded-xl p-5 text-center group hover:bg-sea-400/10 transition-colors">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-3`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-sm font-bold text-white mb-1">{step.label}</div>
                  <div className="text-xs text-gray-400">{step.desc}</div>
                </div>
                {i < lifecycleSteps.length - 1 && (
                  <div className="hidden md:flex justify-center py-2">
                    <ChevronRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
                  </div>
                )}
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Depreciation Methods */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Depreciation Methods</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Three built-in methods aligned with IAS 16.34-35. Switch methods at any time with automatic schedule regeneration.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {depreciationMethods.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center mb-4">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{m.name}</h3>
                  <div className="glass-light rounded-lg px-3 py-2 mb-3">
                    <code className="text-xs text-sea-300">{m.formula}</code>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-3">{m.desc}</p>
                  <div className="text-xs text-gray-500">
                    <span className="font-medium text-gray-300">Best for:</span> {m.use}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Component Accounting */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="flex-1">
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Component Accounting</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Track Each Significant Part</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Per IAS 16.43-47, significant parts with different useful lives or consumption patterns must be accounted for as separate components. Each has its own cost, useful life, depreciation method, and residual value.
                </p>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><Layers className="w-4 h-4 text-sea-400 mt-0.5" />Individual depreciation schedules per component</li>
                  <li className="flex items-start gap-2"><Layers className="w-4 h-4 text-sea-400 mt-0.5" />Component replacement with gain/loss on derecognition</li>
                  <li className="flex items-start gap-2"><Layers className="w-4 h-4 text-sea-400 mt-0.5" />Major inspection or overhaul treated as separate component</li>
                  <li className="flex items-start gap-2"><Layers className="w-4 h-4 text-sea-400 mt-0.5" />Aggregate minor components into a single category</li>
                </ul>
              </div>
              <div className="w-full lg:w-80 space-y-3">
                {['Engine', 'Fuselage', 'Landing Gear', 'Avionics'].map((comp, i) => (
                  <div key={comp} className="glass-light rounded-xl px-5 py-3 flex items-center justify-between">
                    <span className="text-sm text-gray-300 font-medium">{comp}</span>
                    <span className="text-xs text-gray-500">25 years / SLM</span>
                  </div>
                ))}
                <div className="text-xs text-gray-500 text-center pt-2">Example: Aircraft component tracking</div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Revaluation & Impairment */}
        <AnimatedSection className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center mb-5">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Revaluation Model</h3>
              <p className="text-sm text-gray-400 mb-4">IAS 16.31-36 revaluation with surplus tracking in OCI.</p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Full revaluation to fair value at reporting date</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Revaluation surplus recorded in OCI</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Surplus recognized in P&L on asset realization</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Cumulative depreciation adjusted proportionally</li>
                </ul>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-5">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Impairment</h3>
              <p className="text-sm text-gray-400 mb-4">IAS 16.56-60 impairment loss recognition and NBV adjustment.</p>
                <ul className="space-y-2">
                  {['Recoverable amount comparison at each reporting date', 'Impairment loss reduces carrying amount', 'Loss recognized in profit or loss', 'Component-level impairment supported'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* Event Sourcing & Snapshots */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Event Sourcing & Snapshots</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Every change is an immutable event. State is reconstructed by replaying events. Snapshots provide fast point-in-time access.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {eventTypes.map((e, i) => (
              <AnimatedSection key={e.type} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-4 flex items-start gap-3 group hover:border-sea-400/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sea-400/20 to-sea-600/20 flex items-center justify-center flex-shrink-0">
                    <e.icon className="w-4 h-4 text-sea-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-0.5">{e.type}</div>
                    <div className="text-xs text-gray-400 leading-relaxed">{e.desc}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-6 glass-light rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400">
              <span className="font-medium text-gray-300">Scenario Simulation:</span> Run what-if hypothetical events without affecting production data. 
              Test revaluation, disposal, or useful life changes before committing.
            </p>
          </div>
        </AnimatedSection>

        {/* Dual Book Support */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="w-full lg:w-96">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card rounded-xl p-5 text-center">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mx-auto mb-3">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm font-bold text-white mb-1">IFRS</div>
                    <div className="text-xs text-gray-400">Revaluation model, component accounting, IAS 16 full compliance</div>
                  </div>
                  <div className="glass-card rounded-xl p-5 text-center">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center mx-auto mb-3">
                      <Landmark className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-sm font-bold text-white mb-1">LOCAL_GAAP</div>
                    <div className="text-xs text-gray-400">Cost model, tax-basis depreciation, jurisdiction-specific rules</div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Dual Book Support</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Two Books, One Event Stream</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  A single event (e.g., depreciation charge) is applied to both books simultaneously. 
                  Differences in depreciation method, useful life, or revaluation policy are configured per book. 
                  Reports are generated independently for each book.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Independent depreciation schedules per book</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Separate revaluation and impairment tracking</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Side-by-side comparison reports</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Reporting & Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Reporting & Export</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reports.map((r) => (
              <div key={r.name} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <r.icon className="w-5 h-5 text-sea-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">{r.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Download, label: '7+ Export Templates', desc: 'Excel, PDF, CSV formats' },
              { icon: Upload, label: 'Bulk Import', desc: 'Import assets from spreadsheet' },
              { icon: Database, label: 'Schema Warmup', desc: 'Auto-create tables across tenants' },
            ].map((f) => (
              <div key={f.label} className="glass-light rounded-xl px-5 py-4 flex items-center gap-3">
                <f.icon className="w-5 h-5 text-sea-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">{f.label}</div>
                  <div className="text-xs text-gray-400">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Integration */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10 text-center">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Integration</span>
            <h2 className="text-2xl font-bold text-white mt-2 mb-4">Connected Across the Platform</h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              IAS 16 PPE feeds directly into the asset register and general journal. Depreciation charges, revaluation gains, impairment losses, and disposal gains/losses flow automatically into the financial statements.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {['Asset Register', 'General Journal', 'Trial Balance', 'Financial Statements'].map((s, i) => (
                <AnimatedSection key={s} delay={i * 0.1}>
                  <div className="glass-light rounded-xl px-6 py-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-sea-400" />
                    <span className="text-sm text-gray-300 font-medium">{s}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqItems.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-6">
                  <h4 className="text-base font-bold text-white mb-2">{faq.q}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Modernize Your PPE Management?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Replace fragmented spreadsheets with an event-sourced, auditable, IFRS-compliant property, plant and equipment engine.</p>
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
