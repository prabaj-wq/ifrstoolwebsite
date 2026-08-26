import { Link } from 'react-router-dom'
import {
  Network,
  Building2,
  GitBranch,
  XCircle,
  Users,
  Calculator,
  Banknote,
  FileBarChart,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const setupSteps = [
  {
    icon: Building2,
    title: 'Entity Setup',
    description:
      'Create entities for each legal entity in your group. Assign a reporting currency and link to the relevant trial balance. Entities can be shared across consolidation groups.',
  },
  {
    icon: GitBranch,
    title: 'Ownership Structure',
    description:
      'Define parent-subsidiary relationships and ownership percentages. The OSR (Ownership Share Register) tracks step acquisitions, disposals, and changes in ownership over time.',
  },
  {
    icon: XCircle,
    title: 'IC Elimination',
    description:
      'Use the IC Cockpit to match and eliminate intercompany balances — receivables, payables, revenue, expenses, and unrealised profits — before consolidation.',
  },
  {
    icon: Users,
    title: 'NCI Calculation',
    description:
      'Non-controlling interest is calculated automatically based on ownership structures. Allocate net income and equity between controlling and non-controlling shareholders.',
  },
  {
    icon: Calculator,
    title: 'Goodwill & Impairment',
    description:
      'Goodwill is calculated on acquisition as the excess of consideration over net identifiable assets. Annual impairment testing allocates goodwill by CGU.',
  },
  {
    icon: Banknote,
    title: 'FX Translation',
    description:
      'Foreign currency financial statements are translated to the group reporting currency using the closing rate method. Exchange differences are recognised in OCI.',
  },
]

const financialStatements = [
  'Consolidated Statement of Financial Position',
  'Consolidated Statement of Profit or Loss',
  'Consolidated Statement of Comprehensive Income',
  'Consolidated Statement of Changes in Equity',
  'Consolidated Statement of Cash Flows',
  'Notes and disclosures',
]

const consolidationFeatures = [
  'Multi-level consolidation hierarchies (sub-groups)',
  'Currency translation with opening rate, closing rate, and average rate methods',
  'Partial goodwill and full goodwill options',
  'Step-by-step elimination with audit trail',
  'Automated journal generation from consolidation entries',
  'Comparison across reporting periods',
]

export default function ConsolidationDoc() {
  return (
    <DocLayout title="Consolidation">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The Consolidation module produces group-level financial statements by aggregating
        data from all entities in your group. It handles intercompany eliminations, currency
        translation, non-controlling interest, and goodwill — fully automated from your trial
        balance data.
      </p>

      {/* Setup Steps */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Network className="w-6 h-6 text-sea-400" />
          Consolidation Setup
        </h2>
        <div className="space-y-4">
          {setupSteps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sea-400" />
                  </div>
                  {i < setupSteps.length - 1 && <div className="w-px flex-1 bg-white/5 mt-2" />}
                </div>
                <div className="pb-6">
                  <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Consolidation Features */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5">Key Features</h2>
        <ul className="space-y-3">
          {consolidationFeatures.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 mt-0.5">▸</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Financial Statements */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <FileBarChart className="w-6 h-6 text-sea-400" />
          Financial Statements
        </h2>
        <p className="text-gray-400 mb-5 leading-relaxed">
          Consolidation produces a full set of IFRS-compliant financial statements at the group level.
          All statements are linked and update automatically as source data changes.
        </p>
        <div className="space-y-2">
          {financialStatements.map((statement, i) => (
            <div key={i} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="text-sea-400 font-mono text-sm">{i + 1}.</span>
              <span className="text-gray-300 text-sm">{statement}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Modules */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-5">Related Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/modules/ic-cockpit"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                IC Cockpit
              </div>
              <div className="text-gray-500 text-sm">Intercompany elimination</div>
            </div>
          </Link>
          <Link
            to="/modules/fx-currency"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                FX / Currency
              </div>
              <div className="text-gray-500 text-sm">Currency translation rates</div>
            </div>
          </Link>
          <Link
            to="/modules/nci"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                NCI
              </div>
              <div className="text-gray-500 text-sm">Non-controlling interest</div>
            </div>
          </Link>
          <Link
            to="/modules/goodwill"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Goodwill
              </div>
              <div className="text-gray-500 text-sm">Acquisition accounting and impairment</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
