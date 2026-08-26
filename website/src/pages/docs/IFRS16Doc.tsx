import { Link } from 'react-router-dom'
import {
  BookOpen,
  PlusCircle,
  Calculator,
  Calendar,
  Zap,
  FileBarChart,
  FileSpreadsheet,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const setupSteps = [
  {
    icon: PlusCircle,
    title: 'Create a Lease',
    description:
      'Open the IFRS 16 application and create a new lease record. Enter the lease name, start date, end date, and payment frequency. Attach the underlying asset details and identify the lease term.',
  },
  {
    icon: Calculator,
    title: 'Enter Calculation Inputs',
    description:
      'Provide the lease payments (fixed and variable), the discount rate (incremental borrowing rate or implicit rate), and any initial direct costs. The system will calculate the present value and right-of-use asset automatically.',
  },
  {
    icon: Calendar,
    title: 'Define Payment Schedule',
    description:
      'Configure payment intervals — monthly, quarterly, semi-annual, or annual. Set escalation rates, rent-free periods, and residual value guarantees. The system generates the full amortisation schedule.',
  },
  {
    icon: Zap,
    title: 'Set Up Automation',
    description:
      'Enable automatic journal generation. Lease payments, interest accruals, and ROU asset depreciation posts to your trial balance on schedule. No manual journal entry required.',
  },
]

const events = [
  {
    title: 'Lease Modification',
    description:
      'Record changes to lease terms, payments, or scope. The system recalculates the ROU asset and lease liability and posts adjustment entries automatically.',
  },
  {
    title: 'Reassessment',
    description:
      'Trigger a reassessment when there is a change in lease term, payments, or discount rate. The system updates all affected balances and schedules.',
  },
  {
    title: 'Early Termination',
    description:
      'Close a lease before its end date. The system derecognises the ROU asset and lease liability, calculates any gain or loss, and posts the termination entry.',
  },
  {
    title: 'Impairment',
    description:
      'Flag a right-of-use asset for impairment. The system adjusts the ROU asset value and posts the impairment journal entry.',
  },
]

const reportingFeatures = [
  'Full amortisation schedule with period-by-period breakdown',
  'Right-of-use asset and lease liability balances over time',
  'Interest expense and depreciation summaries',
  'IFRS 16 financial statement impact analysis',
  'Drill-down from summary balances to individual leases',
  'Group-level lease reporting across all entities',
]

export default function IFRS16Doc() {
  return (
    <DocLayout title="IFRS 16 Lease Accounting">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS 16 module handles the complete lease lifecycle — from initial recognition
        through ongoing accounting to modification, reassessment, and termination. It automates
        the calculations required by IFRS 16 and posts journal entries directly to your trial balance.
      </p>

      {/* Lease Setup */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-sea-400" />
          Lease Setup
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

      {/* Events */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-sea-400" />
          Lease Events
        </h2>
        <p className="text-gray-400 mb-5 leading-relaxed">
          After initial recognition, you can process lease events that adjust the
          carrying amounts and post correction entries to the ledger.
        </p>
        <div className="space-y-3">
          {events.map((event, i) => (
            <div key={i} className="glass rounded-xl p-5">
              <h3 className="text-white font-semibold mb-1">{event.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reporting */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <FileBarChart className="w-6 h-6 text-sea-400" />
          Reporting
        </h2>
        <ul className="space-y-3">
          {reportingFeatures.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 mt-0.5">▸</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Excel Export */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <FileSpreadsheet className="w-6 h-6 text-sea-400" />
          Excel Export
        </h2>
        <p className="text-gray-400 leading-relaxed mb-5">
          Export any lease report to Excel for external analysis, auditing, or sharing with
          stakeholders. The export preserves formatting, formulas, and schedule detail so you
          can work with the data offline or combine it with other spreadsheets.
        </p>
        <Link
          to="/modules/excel-integration"
          className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group inline-flex items-start gap-3"
        >
          <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
          <div>
            <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
              Excel Integration
            </div>
            <div className="text-gray-500 text-sm">Import and export with Excel</div>
          </div>
        </Link>
      </section>
    </DocLayout>
  )
}
