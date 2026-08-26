import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  Calculator,
  TrendingDown,
  Clock,
  Landmark,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const initialMeasurement = [
  {
    title: 'Right-of-Use Asset',
    formula: 'ROU Asset = Lease Liability + Initial Direct Costs − Lease Incentives + Prepaid Lease Payments',
    description: 'The ROU asset is measured at cost on the commencement date. It includes the lease liability, any initial direct costs, less incentives received, plus any payments made before or at commencement.',
  },
  {
    title: 'Lease Liability',
    formula: 'Lease Liability = PV of unpaid lease payments at the commencement date',
    description: 'Discount all remaining lease payments using the discount rate at commencement. Payments include fixed amounts, variable payments linked to an index or rate, and amounts expected under residual value guarantees.',
  },
]

const subsequentMeasurement = [
  {
    icon: TrendingDown,
    title: 'Lease Liability — Effective Interest Method',
    description: 'After initial recognition, the lease liability is measured at amortised cost. Each period, interest accrues on the outstanding liability using the effective interest method, and payments reduce the liability balance.',
  },
  {
    icon: Clock,
    title: 'ROU Asset — Depreciation',
    description: 'The ROU asset is depreciated on a straight-line basis over the shorter of the lease term and the asset\'s useful life. If ownership transfers or a purchase option is reasonably certain, depreciate over the useful life.',
  },
  {
    icon: Calculator,
    title: 'Reassessment',
    description: 'When there is a change in lease term, payments, or discount rate, the lease liability is remeasured. The ROU asset is adjusted proportionally, and the difference is recognised in profit or loss.',
  },
  {
    icon: Landmark,
    title: 'Deferred Tax',
    description: 'Temporary differences between the carrying amount and tax base of the ROU asset and lease liability give rise to deferred tax assets and liabilities. The system calculates these automatically based on your configured tax rate.',
  },
]

const effectiveInterestSteps = [
  'Opening lease liability balance',
  'Multiply by the effective interest rate to get interest expense',
  'Subtract the cash payment made in the period',
  'Closing lease liability = Opening + Interest − Payment',
]

export default function Measurement() {
  return (
    <DocLayout title="IFRS 16 — Initial & Subsequent Measurement">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          IFRS 16 requires lessees to measure the right-of-use asset and lease liability
          both at initial recognition and on an ongoing basis. The system automates all
          calculations and period-end adjustments.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Calculator className="w-6 h-6 text-sea-400" />
            Initial Measurement
          </h2>
          <div className="space-y-4">
            {initialMeasurement.map((item, i) => (
              <div key={i} className="glass rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <div className="bg-sea-400/5 border border-sea-400/20 rounded-lg px-4 py-2 mb-3">
                  <code className="text-sea-400 text-sm font-mono">{item.formula}</code>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sea-400" />
            NPV Discounting
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            The net present value calculation uses the discount rate specified at lease
            commencement. This is typically the incremental borrowing rate (IBR) for the
            lessee, unless the implicit rate in the lease is readily determinable.
          </p>
          <p className="text-gray-400 leading-relaxed">
            The system supports both single discount rates per folder and per-lease override
            rates. Variable payments linked to an index or rate are projected at the rate
            existing at the commencement date, then discounted.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Clock className="w-6 h-6 text-sea-400" />
            Subsequent Measurement
          </h2>
          <div className="space-y-4">
            {subsequentMeasurement.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sea-400" />
                    </div>
                  </div>
                  <div className="pb-4">
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <TrendingDown className="w-6 h-6 text-sea-400" />
            Effective Interest Method
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            Each reporting period, the lease liability is updated using the effective
            interest method. The process follows these steps:
          </p>
          <div className="glass rounded-xl p-5">
            <div className="space-y-3">
              {effectiveInterestSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center text-sea-400 text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-gray-300 text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Related Pages</h2>
          <div className="space-y-3">
            <Link
              to="/docs/ifrs-16/lease-creation"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Lease Creation</div>
                <div className="text-gray-500 text-sm">All input fields explained in detail</div>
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
