import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  Calendar,
  Calculator,
  DollarSign,
  FileSpreadsheet,
  ToggleLeft,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const inputFields = [
  { field: 'Commencement Date', type: 'Date', required: true, description: 'The date the lease begins and the ROU asset is recognised.' },
  { field: 'Lease Term', type: 'Months / Years', required: true, description: 'The non-cancellable period including any extension options you are reasonably certain to exercise.' },
  { field: 'Discount Rate', type: 'Percentage', required: true, description: 'The rate used to discount lease payments. Use the implicit rate if determinable, otherwise the incremental borrowing rate.' },
  { field: 'Payment Frequency', type: 'Select', required: true, description: 'Monthly, quarterly, semi-annual, or annual. Determines how many payments per year are generated.' },
  { field: 'Payment Timing', type: 'Select', required: true, description: 'Payments in advance (annuity due) or payments in arrears (ordinary annuity).' },
  { field: 'Payment Amount', type: 'Currency', required: true, description: 'The fixed payment amount per period. Variable payments are entered separately.' },
  { field: 'Residual Value', type: 'Currency', required: false, description: 'The estimated value of the underlying asset at the end of the lease term.' },
  { field: 'Purchase Option', type: 'Toggle + Value', required: false, description: 'Whether a purchase option exists and if it is reasonably certain to be exercised. Enter the exercise price if applicable.' },
  { field: 'Termination Option', type: 'Toggle + Date', required: false, description: 'Whether an early termination option exists and the date it can be exercised.' },
  { field: 'Escalation Rate', type: 'Percentage', required: false, description: 'Annual rent escalation applied to fixed payments each year.' },
  { field: 'Initial Direct Costs', type: 'Currency', required: false, description: 'Incremental costs directly attributable to obtaining the lease.' },
  { field: 'Incentives Received', type: 'Currency', required: false, description: 'Lease incentives received from the lessor, deducted from the ROU asset.' },
]

const batchFields = [
  'Lease Name',
  'Commencement Date',
  'Lease Term (months)',
  'Payment Amount',
  'Payment Frequency',
  'Discount Rate (%)',
  'Residual Value',
  'Purchase Option (Y/N)',
  'Purchase Option Price',
  'Termination Option (Y/N)',
  'Termination Date',
]

export default function LeaseCreation() {
  return (
    <DocLayout title="IFRS 16 — Lease Creation">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Lease creation is the entry point for all IFRS 16 accounting. Each lease record
          captures the economic terms and triggers the automatic calculation of the
          right-of-use asset, lease liability, and full amortisation schedule.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-sea-400" />
            Lease Input Fields
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            Below are all the fields available when creating a new lease. Required fields are
            marked and must be completed before the system can generate the amortisation schedule.
          </p>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Field</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Type</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {inputFields.map((item, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-white font-medium whitespace-nowrap">
                      {item.required && <span className="text-sea-400 mr-1">*</span>}
                      {item.field}
                    </td>
                    <td className="px-5 py-3 text-gray-400 whitespace-nowrap">{item.type}</td>
                    <td className="px-5 py-3 text-gray-400">{item.description}</td>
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
            <Calculator className="w-6 h-6 text-sea-400" />
            Calculation Folders
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Every lease belongs to a calculation folder. Folders group leases by entity,
            region, or reporting period and store shared settings such as account mappings
            and default discount rate source.
          </p>
          <p className="text-gray-400 leading-relaxed">
            When you create a lease, it inherits the folder defaults. You can override any
            default at the individual lease level — for example, using a different discount
            rate for a specific lease while keeping the folder default for the rest.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-sea-400" />
            Batch Import from Excel
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            For large portfolios, you can import leases in bulk from an Excel spreadsheet.
            Download the template, fill in the fields below, and upload the file. The system
            validates each row and creates all leases in one action.
          </p>
          <div className="glass rounded-xl p-5">
            <h3 className="text-white font-semibold mb-3">Excel Template Columns</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {batchFields.map((col, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-sea-400">▸</span>
                  <span>{col}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-sea-400" />
            After Creation
          </h2>
          <div className="space-y-3">
            {[
              'The system immediately calculates the ROU asset and lease liability using NPV discounting.',
              'A full amortisation schedule is generated showing interest, depreciation, and carrying amounts per period.',
              'Journal entries are prepared and can be posted to the trial balance or exported to Excel.',
              'You can create events at any time to modify, reassess, or terminate the lease.',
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
          <h2 className="text-2xl font-bold text-white mb-5">Related Pages</h2>
          <div className="space-y-3">
            <Link
              to="/docs/ifrs-16/measurement"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Measurement</div>
                <div className="text-gray-500 text-sm">Initial and subsequent measurement rules</div>
              </div>
            </Link>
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
          </div>
        </section>
      </AnimatedSection>
    </DocLayout>
  )
}
