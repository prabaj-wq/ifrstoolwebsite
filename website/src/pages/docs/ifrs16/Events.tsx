import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  AlertTriangle,
  GitBranch,
  Clock,
  History,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const eventTypes = [
  { name: 'Lease Modification', description: 'Changes to payment amounts, lease term, or scope that do not result in a separate lease.' },
  { name: 'Full Re-Restatement', description: 'A modification that changes the scope so substantially that a new lease is accounted for separately.' },
  { name: 'Early Termination', description: 'Closing a lease before its contractual end date. Derecognise ROU asset and liability, recognise gain or loss.' },
  { name: 'Rate Change', description: 'Update the discount rate when required by a reassessment of the lessee\'s incremental borrowing rate.' },
  { name: 'COVID Concession', description: 'Record rent holidays, deferrals, or COVID-related temporary concessions granted by the lessor.' },
  { name: 'Buyback / Purchase Option', description: 'Exercise a purchase option to acquire the underlying asset. Derecognise the lease and recognise the asset.' },
  { name: 'Residual Value Change', description: 'Update the estimated residual value guarantee amount when expectations change.' },
  { name: 'Index / Rate Change', description: 'Adjust payments for changes in a market index or reference rate (CPI, LIBOR transition, etc.).' },
  { name: 'Extension Option Exercise', description: 'Exercise a contractual extension option, extending the lease term and recalculating all balances.' },
  { name: 'Termination Option Exercise', description: 'Exercise a contractual termination option, ending the lease early without an early termination event.' },
  { name: 'Impairment', description: 'Recognise impairment of the ROU asset when the carrying amount exceeds its recoverable amount.' },
  { name: 'Sublease Classification', description: 'Classify a sublease when the head lease and sublease terms differ significantly.' },
  { name: 'Currency Remeasurement', description: 'Remeasure the lease liability when the functional currency changes or FX rates shift materially.' },
  { name: 'Transfer to Lessor', description: 'Record a transfer of the right-of-use asset when the lessee transfers control to the lessor.' },
  { name: 'Initial Direct Costs Adjustment', description: 'Adjust the ROU asset for subsequent initial direct costs incurred during the lease term.' },
]

export default function Events() {
  return (
    <DocLayout title="IFRS 16 — Events & Modifications">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          After initial recognition, leases may be affected by modifications, reassessments,
          and other events throughout their lifecycle. Each event type triggers specific
          recalculation logic and generates adjustment journal entries.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-sea-400" />
            Supported Event Types
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            The module supports over 15 distinct event types. Select the appropriate event
            from the lease screen and enter the event details. The system recalculates all
            affected balances and generates the required journal entries.
          </p>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Event</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {eventTypes.map((event, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-white font-medium whitespace-nowrap">{event.name}</td>
                    <td className="px-5 py-3 text-gray-400">{event.description}</td>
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
            <History className="w-6 h-6 text-sea-400" />
            Event History
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Every event is recorded in the lease\'s event history with a timestamp, the user
            who created it, and a snapshot of the balances before and after the event. This
            provides a complete audit trail for internal and external auditors.
          </p>
          <p className="text-gray-400 leading-relaxed">
            You can view the event history from any lease record. Each entry shows the event
            date, event type, inputs provided, and the resulting changes to the ROU asset,
            lease liability, and amortisation schedule.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-sea-400" />
            Version Control
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            The system maintains full version control across all lease data and events. Every
            change — whether to lease inputs, event details, or account mappings — creates a
            new version that can be reviewed, compared, or reverted.
          </p>
          <div className="space-y-3">
            {[
              'Compare any two versions side-by-side to see exactly what changed.',
              'Revert a lease to a previous version if an event was entered in error.',
              'View the complete version timeline for any lease record.',
              'Export version history for audit documentation.',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-sea-400 mt-0.5">▸</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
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
              to="/docs/ifrs-16/journals"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Journals & Reporting</div>
                <div className="text-gray-500 text-sm">Generate journals and financial reports</div>
              </div>
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </DocLayout>
  )
}
