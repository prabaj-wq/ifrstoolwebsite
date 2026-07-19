import { Link } from 'react-router-dom'
import {
  FileText, ArrowRight, CheckCircle2, ChevronRight, Calculator, Globe,
  TrendingUp, BarChart3, FileSpreadsheet, Upload, Download, Brain,
  MapPin, AlertTriangle, Layers, Zap, Shield, Building2, BookOpen,
  PieChart, DollarSign, Calendar, Settings, Eye, GitBranch, Database,
  Lock, Clock, Landmark, FileCheck
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const leaseParameters = [
  'Lease Name & Contract ID', 'Commencement Date', 'Lease Term (months)',
  'Payment Frequency', 'Initial Direct Costs', 'Lease Incentives Received',
  'Residual Value Guarantee', 'Variable Lease Payments', 'Discount Rate (IBR)',
  'Extension Options', 'Termination Options', 'Asset Category',
  'Lease Location (Google Maps)', 'Landlord Details', 'Currency',
  'Entity Assignment', 'Book Assignment', 'Concession Period',
  'Renewal Assumptions', 'Escalation Rates'
]

const calculationSteps = [
  { step: '1', title: 'Identify the Lease', desc: 'Contract assessment determines if arrangement contains a lease per IFRS 16 para 9. AI-powered Lease Assessment Modal checks 5 criteria automatically.' },
  { step: '2', title: 'Measure Lease Liabilities', desc: 'Present value of future lease payments using the incremental borrowing rate. NPV engine calculates across entire lease term with configurable payment frequencies.' },
  { step: '3', title: 'Measure ROU Assets', desc: 'Right-of-Use asset = Initial lease liability + Prepaid lease payments + Initial direct costs - Lease incentives received + Estimated restoration costs.' },
  { step: '4', title: 'Generate Schedules', desc: 'Automated depreciation schedule for ROU assets (straight-line or other methods) and interest accrual schedule for lease liabilities, period by period.' },
  { step: '5', title: 'Handle Modifications', desc: 'Remeasurement engine handles lease modifications: scope changes, reassessment of variable payments, discount rate changes, and term adjustments.' },
  { step: '6', title: 'FX Translation', desc: 'Multi-currency translation across lease schedules using closing rate, average rate, or historical rate methods. FX gains/losses tracked separately.' },
  { step: '7', title: 'Impairment Testing', desc: 'IAS 36 impairment indicators monitored for ROU assets. Recoverable amount comparison against carrying value with automated alerts.' },
  { step: '8', title: 'Journal Generation', desc: 'Automated journal entries for: initial recognition, monthly depreciation, interest accrual, modification adjustments, and derecognition.' },
  { step: '9', title: 'Invoice Reconciliation', desc: 'Match actual invoices against calculated lease payments. Variance analysis identifies discrepancies for investigation.' },
  { step: '10', title: 'Reporting & Disclosure', desc: 'Generate IFRS 16 disclosure notes, maturity analysis, sensitivity analysis, and customizable reports for statutory filing.' },
]

const simulationTemplates = [
  { name: 'Rent +10%', desc: 'Model 10% rent increase impact on liabilities and P&L' },
  { name: 'Rent -5%', desc: 'Evaluate 5% rent reduction scenario' },
  { name: 'Extend 2 Years', desc: 'Assess impact of 24-month lease extension' },
  { name: 'Rate +1%', desc: 'Sensitivity analysis for 1% rate increase' },
  { name: 'Early Termination', desc: 'Model early termination penalty impact' },
  { name: 'Short-Term Exemption', desc: 'Test short-term lease exemption eligibility' },
  { name: 'Low-Value Exemption', desc: 'Assess low-value asset exemption' },
  { name: 'Rent +20%', desc: 'Stress test with 20% rent increase' },
]

export default function IFRS16Solution() {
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
            <span className="text-gray-400">IFRS 16 Lease Accounting</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">IFRS 16</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Lease Accounting
                <br />
                <span className="gradient-text">Made Effortless</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                The most comprehensive IFRS 16 lease accounting engine available. Manage 500+ parameters 
                per lease, generate automated schedules, handle modifications, perform scenario modeling, 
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
                Key Numbers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '500+', label: 'Parameters per Lease' },
                  { val: '2B+', label: 'Schedule Rows Supported' },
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

        {/* The Problem */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-red-400 uppercase tracking-wider">The Problem</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">IFRS 16 Is Overwhelmingly Complex</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Excel spreadsheets break under the weight of 500+ parameters per lease</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Manual schedule generation is error-prone and takes days during month-end close</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Lease modifications require complete recalculation across entire portfolios</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Multi-currency leases with FX translation create reconciliation nightmares</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Audit requests for lease documentation take hours to compile manually</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">One Engine, Complete Compliance</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Automated NPV calculations across entire lease portfolio in seconds</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Instant schedule regeneration when any parameter changes</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />AI-powered PDF lease document analysis — upload and auto-extract fields</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Built-in scenario modeling with 10+ pre-built templates</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />One-click audit package generation with full traceability</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* How It Works */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">How IFRS 16 Calculations Work</h2>
          <div className="space-y-4">
            {calculationSteps.map((s, i) => (
              <AnimatedSection key={s.step} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-5 group hover:border-sea-400/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white mb-1">{s.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Parameters */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">500+ Parameters, One Form</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            Every lease captures comprehensive data for full IFRS 16 compliance. Here are the key parameters:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {leaseParameters.map((p) => (
              <div key={p} className="glass-light rounded-lg px-4 py-3 text-sm text-gray-300 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                {p}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">+ 480+ additional parameters including custom fields, journal config, FX settings, and reporting preferences</p>
        </AnimatedSection>

        {/* Scenario Modeling */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Built-In Scenario Modeling</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            What-if analysis at your fingertips. Test scenarios before making real decisions.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {simulationTemplates.map((t) => (
              <div key={t.name} className="glass-card rounded-xl p-4 text-center group hover:bg-sea-400/10 transition-colors cursor-pointer">
                <div className="text-base font-bold text-white group-hover:text-sea-400 transition-colors mb-2">{t.name}</div>
                <div className="text-xs text-gray-400">{t.desc}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Lessee vs Lessor */}
        <AnimatedSection className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Lessee Accounting</h3>
              <p className="text-sm text-gray-400 mb-4">Full single-model approach per IFRS 16.5.3.</p>
              <ul className="space-y-2">
                {['ROU asset recognition & depreciation', 'Lease liability measurement at PV', 'Variable payment handling', 'Modification & remeasurement', 'Sublease accounting'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center mb-5">
                <Landmark className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Lessor Accounting</h3>
              <p className="text-sm text-gray-400 mb-4">Finance lease and operating lease classification.</p>
              <ul className="space-y-2">
                {['Finance lease classification tests', 'Net investment in lease calculation', 'Operating lease income recognition', 'Manufacturer/dealer profit recognition', 'Lessor-specific reports'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* Reports */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Comprehensive Reporting</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: BarChart3, name: 'Lease Dashboard', desc: 'Visual analytics with 17 configurable chart types, portfolio composition, geographic heatmap' },
              { icon: FileText, name: 'Maturity Analysis', desc: 'IFRS 16 required maturity analysis with undiscounted and discounted lease payments' },
              { icon: PieChart, name: 'Sensitivity Analysis', desc: 'Impact of discount rate and payment changes on lease liabilities' },
              { icon: FileSpreadsheet, name: 'Schedule Reports', desc: 'Complete depreciation and interest schedules exported to Excel or PDF' },
              { icon: BookOpen, name: 'Disclosure Notes', desc: 'Auto-generated IFRS 16 disclosure notes ready for financial statements' },
              { icon: FileCheck, name: 'Audit Package', desc: 'Full audit trail with source documents, calculations, and approval history' },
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

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Simplify IFRS 16?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Join hundreds of finance teams who replaced their IFRS 16 spreadsheets with our automated engine.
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
