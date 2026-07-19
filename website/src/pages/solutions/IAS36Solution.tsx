import { Link } from 'react-router-dom'
import {
  TrendingUp, ArrowRight, CheckCircle2, ChevronRight, AlertTriangle,
  Zap, Shield, Calculator, BarChart3, FileText, Building2, Target,
  RefreshCw, DollarSign, Layers
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

export default function IAS36Solution() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-2 text-sm text-sea-400 mb-4">
            <Link to="/" className="hover:text-sea-300">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/features" className="hover:text-sea-300">Solutions</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">IAS 36 Impairment</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IAS 36</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Asset Impairment
                <br /><span className="gradient-text">Testing & Reporting</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Automated impairment testing with recoverable amount calculations, CGU analysis, 
                goodwill allocation, and reversal tracking — all fully compliant with IAS 36.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-sea-400" />Key Capabilities</h3>
              <div className="space-y-3">
                {['Recoverable Amount Calculation', 'CGU Identification & Testing', 'Goodwill Impairment Allocation', 'Headroom Analysis', 'Impairment Reversal Tracking', 'DCF Value-in-Use Engine'].map((f) => (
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Impairment Testing Is Manual & Inconsistent</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Recoverable amount calculations require complex DCF models in spreadsheets</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />CGU allocation of goodwill is tedious across large asset portfolios</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Tracking impairment reversals across periods is error-prone</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Auditors demand detailed headroom analysis and sensitivity tables</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated, Consistent, Auditable</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Built-in DCF engine for value-in-use calculations</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Automated CGU grouping with goodwill allocation per IAS 36.104</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Period-over-period reversal tracking with full audit trail</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />One-click headroom and sensitivity analysis reports</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">How It Works</h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'Identify Assets & CGUs', desc: 'System identifies individual assets and cash-generating units. CGU grouping follows IAS 36.66 with lowest identifiable group generating independent cash flows.' },
              { step: '2', title: 'Calculate Carrying Amount', desc: 'Automated carrying amount calculation includes allocated goodwill, deferred tax, and working capital per IAS 36.104 requirements.' },
              { step: '3', title: 'Compute Recoverable Amount', desc: 'Recoverable amount is the higher of Fair Value Less Costs of Disposal (FVLCD) and Value in Use (VIU). Our DCF engine calculates VIU using entity-specific cash flow projections.' },
              { step: '4', title: 'Compare & Recognize Impairment', desc: 'If carrying amount exceeds recoverable amount, impairment loss is recognized. Allocation follows IAS 36.104: first goodwill, then pro-rata across other assets.' },
              { step: '5', title: 'Headroom & Sensitivity Analysis', desc: 'Generate headroom reports showing the buffer between carrying amount and recoverable amount. Sensitivity analysis shows impact of key assumptions.' },
              { step: '6', title: 'Reversal Testing', desc: 'Periodically test for impairment reversals per IAS 36.122. System tracks maximum reversal limits and excludes goodwill reversals per IAS 36.124.' },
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
            <h2 className="text-3xl font-bold text-white mb-4">Automate Your Impairment Testing</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Replace complex DCF spreadsheets with a built-in impairment engine.</p>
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
