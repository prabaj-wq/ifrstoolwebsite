import { Link } from 'react-router-dom'
import {
  Layers, ArrowRight, CheckCircle2, ChevronRight, AlertTriangle,
  Zap, Building2, Calculator, FileText, DollarSign, Target, BarChart3,
  Shield, Briefcase, TrendingUp
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

export default function PPAIS3Solution() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-2 text-sm text-sea-400 mb-4">
            <Link to="/" className="hover:text-sea-300">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/features" className="hover:text-sea-300">Solutions</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">IFRS 3 PPA</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IFRS 3 / IFRS 14</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Purchase Price
                <br /><span className="gradient-text">Allocation (PPA)</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Ready-to-use PPA engine for business combinations. Allocate purchase price to identifiable 
                assets, calculate goodwill, handle deferred tax, and manage the full business combination lifecycle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-sea-400" />PPA Features</h3>
              <div className="space-y-3">
                {['Identifiable Asset Recognition', 'Fair Value Measurement', 'Goodwill Calculation (IFRS 3)', 'Deferred Tax on PPA', 'Contingent Consideration', 'Excel Template Import/Export', 'WACC Calculation Engine', 'Intangible Asset Separation'].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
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
                <span className="text-sm font-medium text-red-400 uppercase tracking-wider">The Problem</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">PPA Is a Spreadsheet Nightmare</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Fair value adjustments across hundreds of assets require massive Excel workbooks</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Goodwill calculation with NCI and contingent consideration is extremely complex</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Deferred tax recognition on PPA adjustments is frequently missed</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Intangible asset identification (customer relationships, technology, etc.) requires specialized knowledge</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Structured PPA Workflow</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Guided PPA workflow following IFRS 3 step-by-step</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Excel template import for fair value data with auto-validation</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Automated goodwill with Full/Non-Full method selection</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Built-in WACC calculation engine for discount rates</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">PPA Workflow Steps</h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'Identify the Business Combination', desc: 'Record acquisition date, consider transferred assets, liabilities, and equity interests. System validates IFRS 3 criteria.' },
              { step: '2', title: 'Recognize Identifiable Assets & Liabilities', desc: 'All assets and liabilities measured at fair value. Built-in templates for intangible assets (customer relationships, technology, brand, contracts).' },
              { step: '3', title: 'Measure at Fair Value', desc: 'Fair value hierarchy (Level 1/2/3) support. Excel template import for market data, DCF valuations, and comparable analysis.' },
              { step: '4', title: 'Calculate Goodwill', desc: 'Goodwill = Consideration transferred + NCI - Net identifiable assets. Both Full Goodwill (IFRS 3.30) and Non-Full Goodwill methods supported.' },
              { step: '5', title: 'Recognize Deferred Tax', desc: 'Deferred tax on differences between fair values and tax bases of assets/liabilities per IAS 12. Automatic calculation and journal generation.' },
              { step: '6', title: 'Generate Journals & Reports', desc: 'Complete PPA journal entries, goodwill allocation schedules, and disclosure notes for financial statements.' },
            ].map((s, i) => (
              <AnimatedSection key={s.step} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-5">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">{s.step}</div>
                  <div>
                    <h4 className="text-base font-semibold text-white mb-1">{s.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Streamline Your PPA Process</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Built-in PPA engine ready out of the box. No configuration needed.</p>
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
