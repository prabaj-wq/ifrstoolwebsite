import { Check, X, ArrowRight, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const competitors = [
  { name: 'IFRS Tool', highlight: true },
  { name: 'SAP BPC' },
  { name: 'Oracle HFM' },
  { name: 'CCH Tagetik' },
  { name: 'OneStream' },
  { name: 'Workiva' },
]

const categories = [
  {
    name: 'IFRS Compliance',
    features: [
      { name: 'IFRS 16 Lease Accounting', values: [true, false, false, true, false, false] },
      { name: 'IFRS 17 Insurance Contracts', values: [true, false, false, true, false, false] },
      { name: 'IFRS 9 Financial Instruments', values: [true, false, false, true, false, false] },
      { name: 'IFRS 18 Presentation & Disclosure', values: [true, false, false, false, false, false] },
      { name: 'IAS 16 PP&E Management', values: [true, false, false, false, false, false] },
      { name: 'IAS 36 Impairment Testing', values: [true, false, false, false, false, false] },
      { name: 'IAS 38 Intangible Assets', values: [true, false, false, false, false, false] },
    ],
  },
  {
    name: 'Consolidation',
    features: [
      { name: 'Multi-Entity Consolidation', values: [true, true, true, true, true, false] },
      { name: 'Ownership Structure Register', values: [true, false, false, true, false, false] },
      { name: 'Full Goodwill (IFRS 3)', values: [true, true, true, true, true, false] },
      { name: 'Non-Full Goodwill', values: [true, false, false, true, false, false] },
      { name: 'IC Eliminations (Auto)', values: [true, true, true, true, true, false] },
      { name: 'NCI Calculations', values: [true, true, true, true, true, false] },
      { name: 'Currency Translation (150+)', values: [true, true, true, true, true, false] },
      { name: 'Consolidation Area Mgmt', values: [true, false, false, true, false, false] },
      { name: 'Sign-off, e-signature & period lock', values: [true, false, false, true, true, false] },
      { name: 'Disclosure checklist & certification', values: [true, false, false, true, false, true] },
      { name: 'Deferred tax (IAS 12) provisioning', values: [true, true, true, true, true, false] },
      { name: 'EPS (IAS 33) & segment reporting (IFRS 8)', values: [true, false, false, true, true, false] },
      { name: 'Hyperinflation restatement (IAS 29)', values: [true, false, false, false, false, false] },
      { name: 'Cash flow statement (IAS 7) automation', values: [true, true, true, true, true, true] },
      { name: 'Working capital & ratio analytics', values: [true, false, false, true, true, false] },
    ],
  },
  {
    name: 'Business Intelligence',
    features: [
      { name: 'Built-in Visual Query Builder', values: [true, false, false, false, false, false] },
      { name: 'Native SQL Editor', values: [true, false, false, false, false, false] },
      { name: '12+ Chart Types', values: [true, false, false, false, false, true] },
      { name: 'Multi-Database Connectivity', values: [true, false, false, false, false, false] },
      { name: 'Dashboard Builder', values: [true, false, false, false, true, true] },
      { name: 'Team Sharing & Permissions', values: [true, false, false, false, false, true] },
    ],
  },
  {
    name: 'AI & Intelligence',
    features: [
      { name: 'AI Agent System', values: [true, false, false, false, false, false] },
      { name: 'Contract AI Analyzer', values: [true, false, false, false, false, false] },
      { name: 'Lease Intelligence', values: [true, false, false, false, false, false] },
      { name: 'Smart Data Selector', values: [true, false, false, false, false, false] },
    ],
  },
  {
    name: 'Integration & Connectivity',
    features: [
      { name: 'Power BI Connector', values: [true, false, false, false, true, true] },
      { name: 'Qlik Sense Connector', values: [true, false, false, false, true, false] },
      { name: 'Excel Add-in (UDF)', values: [true, false, false, false, false, true] },
      { name: 'Word/PowerPoint Add-ins', values: [true, false, false, false, false, false] },
      { name: 'Live Excel edit with column locking', values: [true, false, false, false, false, false] },
      { name: 'Office MCP agent automation', values: [true, false, false, false, false, false] },
      { name: 'OData Protocol Support', values: [true, true, true, true, true, false] },
      { name: 'REST API (175+ endpoints)', values: [true, false, true, true, true, true] },
    ],
  },
  {
    name: 'Security & Administration',
    features: [
      { name: 'Two-Factor Auth (TOTP)', values: [true, false, false, false, false, false] },
      { name: 'Passkey / WebAuthn', values: [true, false, false, false, false, false] },
      { name: 'SSO (SAML/OAuth)', values: [true, false, true, true, true, true] },
      { name: 'Audit Trail', values: [true, true, true, true, true, true] },
      { name: 'Database-per-Tenant Isolation', values: [true, false, false, false, false, false] },
    ],
  },
  {
    name: 'Platform',
    features: [
      { name: 'Built-in Process Builder', values: [true, false, false, false, false, false] },
      { name: 'Visual Workflow Designer', values: [true, false, false, false, false, false] },
      { name: 'ETL Pipeline Management', values: [true, false, false, false, false, false] },
      { name: 'App Builder Framework', values: [true, false, false, false, false, false] },
      { name: 'Multi-Tenant Architecture', values: [true, false, false, false, false, false] },
      { name: 'Docker Deployment', values: [true, false, false, false, false, false] },
    ],
  },
  {
    name: 'Closed-Cycle & Reporting',
    features: [
      { name: 'Single source of truth from TB to board deck', values: [true, false, false, true, false, false] },
      { name: 'One-click refresh in Word & PowerPoint', values: [true, false, false, false, false, false] },
      { name: 'Close calendar with task dependencies', values: [true, true, true, true, true, false] },
      { name: 'Full audit trail from statement line to journal', values: [true, true, true, true, true, true] },
      { name: 'Typical close cycle reduction', values: [true, false, false, false, false, false] },
    ],
  },
  {
    name: 'Pricing',
    features: [
      { name: 'Transparent published pricing', values: [true, false, false, false, false, false] },
      { name: 'Free 14-Day Trial', values: [true, false, false, false, false, false] },
      { name: 'No Per-Entity Hidden Fees', values: [true, false, false, false, false, true] },
      { name: 'Entry plan from $898/mo (10% off $998)', values: [true, false, false, false, false, false] },
    ],
  },
]

const switchReasons = [
  {
    from: 'SAP BPC',
    headline: 'Escape the implementation project',
    body: 'BPC delivers consolidation inside a large SAP estate. Finance teams often wait quarters for model changes and depend on consultants for routine updates. IFRS Tool gives controllers a configurable engine, published pricing and a working trial in days — without an SAP programme.',
  },
  {
    from: 'Oracle HFM',
    headline: 'Modern close without the legacy stack',
    body: 'HFM is proven but heavy: separate BI, separate planning, specialist administration and long upgrade cycles. IFRS Tool combines consolidation, close, disclosure and Office reporting in one cloud platform with a modern API and self-serve administration.',
  },
  {
    from: 'CCH Tagetik',
    headline: 'Deeper IFRS, not just consolidation',
    body: 'Tagetik is strong on statutory consolidation and disclosure. IFRS Tool adds native IFRS 16, IFRS 17, IFRS 9, IAS 36, IAS 29, IAS 33 and IFRS 8 engines — plus live Excel, Word and PowerPoint add-ins that Tagetik does not provide.',
  },
  {
    from: 'OneStream',
    headline: 'Lower total cost, faster time to value',
    body: 'OneStream is a capable CPM platform, but it is priced and scoped for large enterprises and typically needs a partner-led build. IFRS Tool ships opinionated IFRS logic out of the box, with transparent plans and a 14-day self-serve trial.',
  },
  {
    from: 'Workiva',
    headline: 'One connected cycle, not a document layer',
    body: 'Workiva excels at connected reporting and disclosure documents. IFRS Tool owns the whole cycle — trial balance, eliminations, NCI, goodwill, tax, statements and board pack — so the numbers in the document are the numbers in the ledger, refreshed in place.',
  },
]

const closedCycleSteps = [
  { stage: 'Capture', before: 'Entity packs emailed as spreadsheets', after: 'Trial balances and journals land in one governed ledger' },
  { stage: 'Consolidate', before: 'Manual IC matching and elimination files', after: 'Automated matching, eliminations, NCI, goodwill and FX in one run' },
  { stage: 'Adjust', before: 'Adjustments tracked in side workbooks', after: 'Adjustment journals with approval, audit trail and period lock' },
  { stage: 'Report', before: 'Copy numbers into Word and PowerPoint by hand', after: 'Word and PowerPoint objects refresh from the same source' },
  { stage: 'Review', before: 'Version confusion across email attachments', after: 'Versioned server save, sign-off and disclosure checklist' },
]

const closedCycleStats = [
  { value: '1', label: 'Source of truth from trial balance to board deck' },
  { value: '0', label: 'Manual re-keying between Office documents and the ledger' },
  { value: '5', label: 'Connected stages: capture, consolidate, adjust, report, review' },
  { value: '100%', label: 'Traceable from statement line back to journal' },
]

export default function Comparison() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Why Choose Us</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            How We <span className="gradient-text">Compare</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See how IFRS Tool stacks up against legacy EPM platforms.
            We offer more features, better pricing, and a modern architecture.
          </p>
        </AnimatedSection>

        {/* Comparison Table */}
        <AnimatedSection>
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-5 text-sm font-semibold text-gray-300 w-64">Feature</th>
                    {competitors.map((c) => (
                      <th
                        key={c.name}
                        className={`p-5 text-center text-sm font-semibold ${
                          c.highlight ? 'text-sea-400 bg-sea-400/5' : 'text-gray-300'
                        }`}
                      >
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <>
                      <tr key={`cat-${category.name}`}>
                        <td colSpan={7} className="px-5 pt-6 pb-2">
                          <span className="text-xs font-bold text-sea-400 uppercase tracking-widest">{category.name}</span>
                        </td>
                      </tr>
                      {category.features.map((feature) => (
                        <tr key={feature.name} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                          <td className="px-5 py-3 text-sm text-gray-300">{feature.name}</td>
                          {feature.values.map((val, vi) => (
                            <td key={vi} className="px-5 py-3 text-center">
                              {val ? (
                                <Check className={`w-5 h-5 mx-auto ${vi === 0 ? 'text-sea-400' : 'text-emerald-400'}`} />
                              ) : (
                                <X className="w-5 h-5 mx-auto text-gray-700" />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        {/* Closed-Cycle Value */}
        <AnimatedSection className="mt-20">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">The Closed Cycle</span>
            <h2 className="text-3xl font-bold text-white mt-2 mb-3">Shorten the distance between numbers and decisions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Legacy tools optimise one slice of the cycle. IFRS Tool connects every stage, so a change in a
              subsidiary trial balance flows through consolidation and into the board pack without a rebuild.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {closedCycleStats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <p className="text-xs text-gray-400 leading-relaxed">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {closedCycleSteps.map((step, i) => (
                <div key={step.stage} className="relative">
                  <div className="glass-light rounded-xl p-4 h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full bg-sea-400/10 border border-sea-400/20 text-sea-400 text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <h4 className="text-sm font-bold text-white">{step.stage}</h4>
                    </div>
                    <p className="text-[11px] text-red-400/80 mb-2 line-through decoration-red-400/40">{step.before}</p>
                    <p className="text-xs text-gray-300 leading-relaxed">{step.after}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Why Teams Switch */}
        <AnimatedSection className="mt-20">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Why Finance Teams Switch</span>
            <h2 className="text-3xl font-bold text-white mt-2 mb-3">Built for the work legacy EPM leaves behind</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The comparison is not about feature counts. It is about how much of the close your team still
              runs by hand after the software is installed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {switchReasons.map((reason, i) => (
              <AnimatedSection key={reason.from} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                    Switching from {reason.from}
                  </span>
                  <h4 className="text-base font-bold text-white mt-4 mb-2">{reason.headline}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{reason.body}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Key Differentiators */}
        <AnimatedSection className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Key Differentiators</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: '7 IFRS Standards, One Platform',
                description: 'Legacy EPM tools cover basic consolidation. We cover IFRS 9, 16, 17, 18, IAS 16, 36, 38 — all built-in, not bolted on.',
              },
              {
                title: 'Built-in BI (No Extra License)',
                description: 'SAP, Oracle, and CCH Tagetik require separate BI tools. Our visual query builder and dashboards are included.',
              },
              {
                title: 'AI-Powered Finance Tools',
                description: 'No competitor offers AI contract analysis, lease intelligence, or agentic AI for finance workflows.',
              },
              {
                title: 'Transparent Pricing',
                description: 'Enterprise EPM vendors hide costs behind "contact sales." Our published plans start at $898/mo after the 10% launch discount — no surprises.',
              },
              {
                title: 'Modern Tech Stack',
                description: 'Built on React, TypeScript, FastAPI, and PostgreSQL — not legacy Java/.NET stacks from the 2000s.',
              },
              {
                title: '14-Day Free Trial',
                description: 'No other enterprise EPM vendor offers a self-serve free trial. Try everything before you commit.',
              },
            ].map((diff, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.12)">
                  <h4 className="text-base font-bold text-white mb-2">{diff.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{diff.description}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="mt-16 text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">See the Difference Yourself</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Start a free 14-day trial or book a personalized demo to see how we compare.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">
                View Pricing
              </Link>
            </div>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
