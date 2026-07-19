import { Link } from 'react-router-dom'
import {
  Layers, ArrowRight, CheckCircle2, ChevronRight, Globe, Users, GitBranch,
  TrendingUp, AlertTriangle, Zap, Building2, Shield, DollarSign,
  BarChart3, FileText, Settings, Target, PieChart, Briefcase, Calculator,
  ArrowLeftRight, BookOpen, FileCheck, RefreshCw
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const consolidationMethods = [
  { name: 'Full Equity Method', desc: '100% elimination of subsidiary equity against parent investment, full goodwill recognition', applicable: 'Subsidiaries (>50% control)' },
  { name: 'Partial Equity Method', desc: 'Proportional elimination based on ownership percentage, partial goodwill', applicable: 'Partial ownership (20-50% with significant influence)' },
  { name: 'Proportionate Consolidation', desc: 'Share of assets, liabilities, income, and expenses recognized proportionally', applicable: 'Joint ventures (IFRS 11)' },
  { name: 'Cost Method', desc: 'Investment carried at cost, dividend income recognized on receipt', applicable: 'Investments without significant influence (<20%)' },
  { name: 'Fair Value Method', desc: 'Investment measured at fair value with changes in P&L or OCI', applicable: 'Financial instruments (IFRS 9)' },
]

const eliminationTypes = [
  'Intercompany Revenue & COGS', 'Intercompany Receivables & Payables',
  'Unrealized Profit in Inventory', 'Unrealized Profit in Fixed Assets',
  'Intercompany Dividends', 'Intercompany Interest',
  'Investment in Subsidiary vs Subsidiary Equity', 'Goodwill Impairment',
  'Foreign Currency Translation Differences', 'Deferred Tax on Eliminations',
]

const eventTypes = [
  { name: 'Acquisition of Subsidiary', icon: Building2, desc: 'Full consolidation with goodwill calculation per IFRS 3' },
  { name: 'Disposal of Subsidiary', icon: ArrowLeftRight, desc: 'Deconsolidation with gain/loss recognition' },
  { name: 'Change in Ownership (No Loss of Control)', icon: Users, desc: 'Equity adjustment without gain/loss recognition' },
  { name: 'Loss of Control', icon: Target, desc: 'Full deconsolidation, remeasurement of retained interest' },
  { name: 'Capital Injection', icon: DollarSign, desc: 'Increase in investment with corresponding equity entry' },
  { name: 'Capital Reduction', icon: TrendingUp, desc: 'Return of capital with pro-rata adjustments' },
  { name: 'Merger', icon: Layers, desc: 'Business combination accounting per IFRS 3' },
  { name: 'Deconsolidation', icon: GitBranch, desc: 'Remove entity from consolidation group' },
]

export default function ConsolidationSolution() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-2 text-sm text-sea-400 mb-4">
            <Link to="/" className="hover:text-sea-300 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/features" className="hover:text-sea-300 transition-colors">Solutions</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">IFRS Consolidation</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IFRS Consolidation</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Multi-Entity Consolidation
                <br />
                <span className="gradient-text">Made Simple</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Consolidate complex multi-entity groups with automated eliminations, currency translation, 
                goodwill calculations, and NCI — modeled after the best enterprise CPM tools but with 
                a modern, intuitive interface.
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
                  { val: '20+', label: 'Event Types in OSR' },
                  { val: '150+', label: 'Currencies Supported' },
                  { val: '5', label: 'Consolidation Methods' },
                  { val: '10+', label: 'Elimination Types' },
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

        {/* Problem / Solution */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-red-400 uppercase tracking-wider">The Problem</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Consolidation Is Error-Prone & Slow</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Complex ownership structures with 20+ entities require days of manual work</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Intercompany eliminations often miss transactions, creating phantom revenue</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Currency translation across subsidiaries uses inconsistent rates</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Goodwill and NCI calculations in Excel are audit nightmares</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />No way to simulate ownership changes before they happen</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated, Auditable, Fast</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Visual consolidation builder with drag-and-drop method design</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Automated IC eliminations with full audit trail</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Multi-currency translation with 3 rate methods and CTA tracking</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Goodwill per IFRS 3 (Full & Non-Full) with automated calculations</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />What-if simulator for ownership changes before posting</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Ownership Structure Register */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Ownership Structure Register</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            Model complex group structures with 20+ event types covering every possible ownership change scenario.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {eventTypes.map((e, i) => (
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

        {/* Consolidation Methods */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Consolidation Methods</h2>
          <div className="space-y-4">
            {consolidationMethods.map((m, i) => (
              <div key={m.name} className="glass-card rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <h4 className="text-base font-bold text-white mb-1">{m.name}</h4>
                  <p className="text-sm text-gray-400">{m.desc}</p>
                </div>
                <div className="text-xs text-sea-400 bg-sea-400/10 px-3 py-1.5 rounded-full whitespace-nowrap">
                  {m.applicable}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Elimination Types */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Automated IC Eliminations</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            Every intercompany transaction is automatically identified and eliminated with full traceability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {eliminationTypes.map((e) => (
              <div key={e} className="glass-light rounded-lg px-5 py-3 text-sm text-gray-300 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                {e}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Visual Builder */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">Visual Consolidation Method Builder</h2>
            <p className="text-gray-400 mb-6 max-w-xl">
              Design custom consolidation methods with drag-and-drop. No code required. 
              Drag components from the palette, connect them, configure parameters, and save as a reusable method.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                'Financial Investment', 'Net Assets', 'Ownership %', 'Fair Value',
                'NCI Calculation', 'FX Translation', 'IC Elimination', 'Goodwill',
                'Equity Pickup', 'Deconsolidation', 'Step Acquisition', 'Merger',
                'Capital Change', 'Partial Disposal', 'Full Disposal',
              ].map((comp) => (
                <div key={comp} className="glass-light rounded-lg px-3 py-2 text-xs text-center text-gray-300 font-medium hover:bg-sea-400/10 transition-colors cursor-pointer">
                  {comp}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">Plus 30+ additional components: control flow (if/else/switch/loop), data operations (filter/aggregate/lookup/formula), and journal operations</p>
          </div>
        </AnimatedSection>

        {/* How Easy */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">How Simple Is It?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Set Up Entities', desc: 'Import your group structure or add entities manually. Assign ownership percentages and consolidation methods.' },
              { step: '2', title: 'Load Data', desc: 'Import trial balances via Excel or connect directly to your ERP. Data flows into each entity automatically.' },
              { step: '3', title: 'Run Consolidation', desc: 'Click Consolidate. The engine handles eliminations, FX translation, goodwill, NCI, and produces the consolidated output.' },
            ].map((s, i) => (
              <AnimatedSection key={s.step} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                    {s.step}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Consolidate Smarter?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Replace your consolidation spreadsheets with an automated, auditable engine.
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
