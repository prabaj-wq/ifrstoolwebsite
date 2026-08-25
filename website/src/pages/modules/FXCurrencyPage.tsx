import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Globe, ArrowRight, CheckCircle2, DollarSign, TrendingUp, BarChart3,
  FileText, Settings, Calculator, ChevronDown, Layers, RefreshCw,
  Shield, Database, BookOpen, PieChart, Zap, Target, AlertTriangle,
  ArrowLeftRight, Briefcase, FileSpreadsheet
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const rateTypes = [
  { type: 'Closing Rate', use: 'Monetary assets & liabilities at period end', standard: 'IAS 21.23' },
  { type: 'Average Rate', use: 'Income & expenses for the period', standard: 'IAS 21.22' },
  { type: 'Historical Rate', use: 'Non-monetary items at historical cost', standard: 'IAS 21.21' },
  { type: 'Equity Rate', use: 'Share capital & reserves at transaction date', standard: 'IAS 21.39' },
]

const scenarios = [
  { name: 'Actual / Closing', desc: 'Period-end spot rates for balance sheet translation' },
  { name: 'Budget', desc: 'Budgeted rates for planning and variance analysis' },
  { name: 'Forecast', desc: 'Rolling forecast rates updated each period' },
  { name: 'What-If', desc: 'Ad-hoc scenario modeling with rate overrides' },
]

const translationMethods = [
  { icon: TrendingUp, title: 'Closing Rate Method', desc: 'Monetary items translated at closing rate. Non-monetary items at historical rate. Exchange differences recognized in OCI.' },
  { icon: Calculator, title: 'Average Rate Method', desc: 'Income statement translated at weighted average rate for the period. Approximation when daily rates fluctuate.' },
  { icon: Target, title: 'Historical Rate Method', desc: 'Items translated at rates from transaction date. Used for non-monetary items measured at historical cost.' },
  { icon: ArrowLeftRight, title: 'Temporal Method', desc: 'Used in hyperinflationary economies per IAS 29. Remeasurement gains/losses go to P&L, not OCI.' },
]

const consolidationIntegration = [
  { title: 'Automatic Rate Selection', desc: 'Engine applies the correct rate type per account classification — closing for monetary, average for P&L, historical for equity.' },
  { title: 'Cumulative Translation Adjustment', desc: 'CTA tracked in OCI within equity. Reconciled each period with full movement history and disclosure support.' },
  { title: 'FX Gain/Loss on IC Balances', desc: 'Intercompany balances translated at closing rate. FX differences eliminated alongside IC transaction differences.' },
  { title: 'Multi-Currency Trial Balance', desc: 'Entity trial balances maintained in functional currency. Consolidation translates to group currency automatically.' },
]

const leaseFxFeatures = [
  { title: 'Lease Liability Translation', desc: 'ROU assets and lease liabilities translated using closing rate for balance sheet. Interest at average rate.' },
  { title: 'Currency Pair Tracking', desc: '150+ currencies supported with ISO 4217 codes. Cross-rate validation ensures consistency across all pairs.' },
  { title: 'FX Impact on Depreciation', desc: 'ROU asset depreciation translated at average rate. FX differences on lease liability go to OCI or P&L per classification.' },
  { title: 'Multi-Entity Lease FX', desc: 'Consolidated lease portfolios with per-entity functional currency. Group currency translation for reporting.' },
]

const reportingCapabilities = [
  { icon: BarChart3, name: 'FX Translation Schedule', desc: 'Period-by-period rate application with opening, movement, and closing CTA reconciliation.' },
  { icon: PieChart, name: 'Currency Exposure Report', desc: 'Net exposure by currency with sensitivity to rate movements. Risk management dashboard.' },
  { icon: FileText, name: 'FX Gain/Loss Statement', desc: 'Realized and unrealized FX gains/losses by category, entity, and currency pair.' },
  { icon: FileSpreadsheet, name: 'Multi-Currency TB', desc: 'Trial balance in functional and group currencies with translation variance columns.' },
  { icon: Briefcase, name: 'CTA Rollforward', desc: 'Opening CTA + current period movement + OCI allocation. Disclosure-ready format.' },
  { icon: BookOpen, name: 'IAS 21 Disclosure Notes', desc: 'Auto-generated notes on foreign operations, CTA movements, and significant FX exposures.' },
]

const faqItems = [
  { q: 'How many currencies are supported?', a: 'Over 150 currencies with ISO 4217 codes. Custom currencies can be added for special accounting needs. Cross-rates are validated automatically.' },
  { q: 'How does hyperinflationary economy translation work?', a: 'IAS 29 restatement is applied first to bring financials to current purchasing power. Then IAS 21 translation is applied using the restated amounts.' },
  { q: 'Can I override rates for specific entities?', a: 'Yes. Rate overrides are supported at entity, account, or transaction level. Overrides are logged with user attribution for audit.' },
  { q: 'How are FX differences on IC balances handled?', a: 'IC balances are translated at closing rate. FX differences are eliminated alongside IC transaction differences during consolidation.' },
  { q: 'Does the system handle both realized and unrealized FX?', a: 'Yes. Realized gains/losses are recognized on settled transactions. Unrealized gains/losses are recognized on open positions at period end.' },
  { q: 'How does FX integrate with the consolidation engine?', a: 'FX translation runs as a dedicated node in the consolidation DAG. It uses output from trial balance loading and feeds into the consolidated trial balance.' },
]

export default function FXCurrencyPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">FX & Currency Management</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Foreign Currency
                <br />
                <span className="gradient-text">Translation</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                IAS 21 compliant FX engine with 150+ currencies, closing/average/historical rate methods,
                cumulative translation adjustments, and full consolidation integration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-sea-400" />At a Glance</h3>
              <div className="grid grid-cols-2 gap-4">
                {[{ val: '150+', label: 'Currencies' }, { val: '4', label: 'Rate Types' }, { val: 'IAS 21', label: 'Standard' }, { val: '100%', label: 'Audit Trail' }].map((s) => (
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Currency Translation Engine</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Foreign currency translation converts subsidiary financial statements from functional currency
                  to group reporting currency per IAS 21. The engine automatically classifies accounts as monetary
                  or non-monetary, applies the correct rate type, and accumulates translation differences in OCI.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Full IAS 21 compliance', '150+ ISO 4217 currencies', 'Automatic monetary/non-monetary classification', 'CTA tracking in OCI'].map((item) => (
                    <li key={item} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Multi-Currency Finance Teams</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {['Group controllers managing foreign subsidiaries', 'Treasury teams tracking FX exposure', 'Consolidation teams replacing Excel-based translation', 'Auditors requiring traceable FX calculations', 'Organizations with 10+ functional currencies'].map((item) => (
                    <li key={item} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Exchange Rate Management</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Rate types, scenarios, and CRUD operations for closing, average, and historical rates.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Rate Types</h3>
              <div className="space-y-3">
                {rateTypes.map((r) => (
                  <div key={r.type} className="glass-light rounded-xl p-4 flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{r.type}</h4>
                      <p className="text-xs text-gray-400 mt-1">{r.use}</p>
                    </div>
                    <span className="text-[10px] text-sea-400 bg-sea-400/10 px-2 py-1 rounded-full whitespace-nowrap">{r.standard}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Rate Scenarios</h3>
              <div className="space-y-3">
                {scenarios.map((s) => (
                  <div key={s.name} className="glass-light rounded-xl p-4">
                    <h4 className="text-sm font-bold text-white">{s.name}</h4>
                    <p className="text-xs text-gray-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 glass-light rounded-xl p-4">
                <h4 className="text-sm font-bold text-white mb-2">CRUD Operations</h4>
                <ul className="space-y-1.5 text-xs text-gray-400">
                  {['Create rates per currency pair, period, and scenario', 'Update with version history and audit trail', 'Bulk import via Excel with validation', 'Delete with dependency check'].map((item) => (
                    <li key={item} className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-sea-400 flex-shrink-0" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Translation Methods</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">IAS 21 compliant rate application with automatic account classification.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {translationMethods.map((m, i) => (
              <AnimatedSection key={m.title} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0">
                    <m.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{m.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Consolidation FX Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">How FX translation plugs into the consolidation engine as a dedicated processing node.</p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {consolidationIntegration.map((item, i) => (
                <div key={item.title} className="glass-light rounded-xl p-5">
                  <h4 className="text-sm font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-3">FX Processing Flow</h3>
              <div className="flex flex-wrap gap-3">
                {['Load Entity TB', 'Classify Accounts', 'Select Rates', 'Translate Amounts', 'Calculate CTA', 'Post to Consolidated TB'].map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <div className="glass-light rounded-lg px-4 py-2 text-xs font-semibold text-white">{step}</div>
                    {i < 5 && <ArrowRight className="w-4 h-4 text-sea-400" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Lease FX Translation</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Currency handling for IFRS 16 lease portfolios across entities and group reporting.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {leaseFxFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-4 h-full">
                  <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-4 h-4 text-sea-400" />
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

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Reporting</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reportingCapabilities.map((r) => (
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

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((faq, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full px-6 py-4 flex items-center justify-between text-left">
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-sea-400 transition-transform flex-shrink-0 ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 glow-border text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Automate FX Translation?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Replace manual currency translation with an IAS 21 compliant engine that handles 150+ currencies and integrates directly with consolidation.</p>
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
