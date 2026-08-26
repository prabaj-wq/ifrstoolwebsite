import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  FileText,
  FileSpreadsheet,
  Filter,
  Eye,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const journalTypes = [
  {
    title: 'Initial Recognition',
    trigger: 'Lease creation',
    entries: 'Debit ROU Asset, Credit Lease Liability',
    description: 'Posted on the commencement date when the lease is first recognised in the system.',
  },
  {
    title: 'Interest Accrual',
    trigger: 'Period-end',
    entries: 'Debit Interest Expense, Credit Lease Liability',
    description: 'Accrues interest on the outstanding lease liability using the effective interest method.',
  },
  {
    title: 'Lease Payment',
    trigger: 'Payment date',
    entries: 'Debit Lease Liability, Credit Cash / Bank',
    description: 'Records the cash payment and reduces the lease liability balance.',
  },
  {
    title: 'ROU Depreciation',
    trigger: 'Period-end',
    entries: 'Debit Depreciation Expense, Credit ROU Asset Accum. Dep.',
    description: 'Depreciates the right-of-use asset over the lease term or useful life.',
  },
  {
    title: 'Event Adjustment',
    trigger: 'Any event',
    entries: 'Various — depends on event type',
    description: 'Adjustment entries generated when a modification, termination, or reassessment event is processed.',
  },
]

const reportTypes = [
  {
    title: 'Amortisation Schedule',
    description: 'Period-by-period breakdown of interest, depreciation, payments, and carrying amounts for each lease.',
  },
  {
    title: 'Lease Liability Summary',
    description: 'Opening and closing balances for all lease liabilities with net movement analysis.',
  },
  {
    title: 'ROU Asset Summary',
    description: 'Opening balance, additions, depreciation, impairment, and closing balance for right-of-use assets.',
  },
  {
    title: 'Income Statement Impact',
    description: 'Total interest expense and depreciation expense by period, broken down by entity or group.',
  },
  {
    title: 'Balance Sheet Impact',
    description: 'ROU asset and lease liability balances as of any reporting date, suitable for financial statement disclosure.',
  },
  {
    title: 'Maturity Analysis',
    description: 'Future lease payment commitments due within 1 year, 1–5 years, and beyond 5 years.',
  },
]

export default function Journals() {
  return (
    <DocLayout title="IFRS 16 — Journals & Reporting">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          The IFRS 16 module generates journal entries automatically from lease data and events.
          Reports provide full visibility into balances, schedules, and financial statement
          impact at any level of detail.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <FileText className="w-6 h-6 text-sea-400" />
            Journal Generation
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            Journals are generated from lease calculations and can be posted directly to the
            trial balance or exported for review. Each journal line includes the account code,
            debit/credit amount, description, and a reference to the source lease and event.
          </p>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Journal Type</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Trigger</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Entry</th>
                </tr>
              </thead>
              <tbody>
                {journalTypes.map((j, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-white font-medium">{j.title}</td>
                    <td className="px-5 py-3 text-gray-400 whitespace-nowrap">{j.trigger}</td>
                    <td className="px-5 py-3 text-gray-400 font-mono text-xs">{j.entries}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Eye className="w-6 h-6 text-sea-400" />
            Drilldown
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Every summary figure can be drilled down to its source. Click any balance on a
            report to see the individual leases that compose it. Click any lease to view its
            full amortisation schedule and event history.
          </p>
          <p className="text-gray-400 leading-relaxed">
            This drilldown capability means you can start at the group-level balance sheet
            impact and trace any number back to a single lease payment — a capability that
            auditors find invaluable during year-end reviews.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Filter className="w-6 h-6 text-sea-400" />
            Report Types
          </h2>
          <div className="space-y-3">
            {reportTypes.map((report, i) => (
              <div key={i} className="glass rounded-xl p-5">
                <h3 className="text-white font-semibold mb-1">{report.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{report.description}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-sea-400" />
            Excel Export
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Export any report to Excel with preserved formatting, formulas, and schedule
            detail. The export includes all columns visible on screen plus hidden detail
            columns that support offline analysis.
          </p>
          <div className="space-y-3">
            {[
              'Export the full amortisation schedule for external audit review.',
              'Download the maturity analysis for debt covenant reporting.',
              'Extract journal entries for import into your ERP or GL system.',
              'Generate a custom report by selecting specific columns and filters before export.',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-sea-400 mt-0.5">▸</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sea-400" />
            Audit Trail
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Every journal entry, report generation, and data export is logged with a timestamp
            and user identifier. The audit trail is immutable and can be exported for
            compliance documentation. Auditors can verify the complete chain from lease input
            to journal entry to trial balance posting.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.35}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Related Pages</h2>
          <div className="space-y-3">
            <Link
              to="/docs/ifrs-16/events"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Events & Modifications</div>
                <div className="text-gray-500 text-sm">Handle modifications, terminations, and more</div>
              </div>
            </Link>
            <Link
              to="/docs/ifrs-16/scenarios"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Scenarios & Simulation</div>
                <div className="text-gray-500 text-sm">What-if analysis and simulation</div>
              </div>
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </DocLayout>
  )
}
