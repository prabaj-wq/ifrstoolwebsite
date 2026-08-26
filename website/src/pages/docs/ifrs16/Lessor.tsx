import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  Building2,
  FileText,
  BarChart3,
  ToggleLeft,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const classificationCriteria = [
  {
    title: 'Transfer of Ownership',
    description: 'If the lease transfers ownership of the underlying asset to the lessee by the end of the lease term, classify as a finance lease.',
  },
  {
    title: 'Purchase Option',
    description: 'If the lessee is reasonably certain to exercise a purchase option that the lessee will acquire ownership, classify as a finance lease.',
  },
  {
    title: 'Lease Term vs. Useful Life',
    description: 'If the lease term is for the major part of the remaining economic life of the underlying asset (typically 75% or more), classify as a finance lease.',
  },
  {
    title: 'Present Value Test',
    description: 'If the present value of lease payments equals or exceeds substantially all of the fair value of the underlying asset (typically 90% or more), classify as a finance lease.',
  },
  {
    title: 'Specialised Nature',
    description: 'If the underlying asset is of such a specialised nature that it is expected to have no alternative use to the lessor at the end of the lease term, classify as a finance lease.',
  },
]

const operatingVsFinance = [
  { aspect: 'Income Recognition', operating: 'Lease income recognised on a straight-line basis over the lease term', finance: 'Derecognise the underlying asset and recognise a net investment in the lease' },
  { aspect: 'Interest Revenue', operating: 'Not applicable', finance: 'Recognise interest income using the effective interest method' },
  { aspect: 'Asset Depreciation', operating: 'Lessor retains the asset and depreciates it', finance: 'Asset is derecognised from the lessor\'s balance sheet' },
  { aspect: 'Initial Direct Costs', operating: 'Deferred and allocated over the lease term', finance: 'Included in the initial measurement of the net investment' },
  { aspect: 'Lease Modifications', operating: 'Reassess classification, adjust income if needed', finance: 'Recalculate the net investment using a revised discount rate' },
]

export default function Lessor() {
  return (
    <DocLayout title="IFRS 16 — Lessor Accounting">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          While IFRS 16 changes the lessee accounting model significantly, lessor accounting
          remains largely unchanged from IAS 17. Lessors continue to classify leases as
          either operating or finance leases and recognise income accordingly.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-sea-400" />
            Lessor Module Overview
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            The lessor module handles the complete lifecycle of leases from the lessor
            perspective. It manages lease classification, income recognition, and
            reporting requirements for both operating and finance leases.
          </p>
          <p className="text-gray-400 leading-relaxed">
            The module integrates with the lessee module when both parties use the platform,
            enabling reconciled intercompany lease reporting during consolidation.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <ToggleLeft className="w-6 h-6 text-sea-400" />
            Lease Classification
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            A lease is classified as a finance lease if any of the following criteria are met.
            If none apply, the lease is classified as an operating lease.
          </p>
          <div className="space-y-3">
            {classificationCriteria.map((c, i) => (
              <div key={i} className="glass rounded-xl p-5">
                <h3 className="text-white font-semibold mb-1">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <FileText className="w-6 h-6 text-sea-400" />
            Operating vs. Finance Lease
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            The table below summarises the key differences between the two lease
            classifications from the lessor perspective.
          </p>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Aspect</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Operating Lease</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Finance Lease</th>
                </tr>
              </thead>
              <tbody>
                {operatingVsFinance.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-white font-medium whitespace-nowrap">{row.aspect}</td>
                    <td className="px-5 py-3 text-gray-400">{row.operating}</td>
                    <td className="px-5 py-3 text-gray-400">{row.finance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sea-400" />
            Lessor Journals
          </h2>
          <div className="space-y-4">
            <div className="glass rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">Operating Lease — Income Recognition</h3>
              <div className="bg-sea-400/5 border border-sea-400/20 rounded-lg px-4 py-2 mb-2">
                <code className="text-sea-400 text-sm font-mono">Debit Lease Receivable, Credit Lease Income</code>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Lease income is recognised on a straight-line basis over the lease term,
                unless another systematic basis is more representative of the pattern in
                which benefit is derived from the underlying asset.
              </p>
            </div>
            <div className="glass rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">Finance Lease — Interest Recognition</h3>
              <div className="bg-sea-400/5 border border-sea-400/20 rounded-lg px-4 py-2 mb-2">
                <code className="text-sea-400 text-sm font-mono">Debit Lease Receivable, Credit Interest Income</code>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Interest income is recognised using the effective interest method applied to
                the net investment in the lease. The net investment is the gross investment
                discounted at the rate implicit in the lease.
              </p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sea-400" />
            Lessor Reports
          </h2>
          <div className="space-y-3">
            {[
              'Lease receivable summary by classification and entity.',
              'Interest income and lease income breakdown by period.',
              'Maturity analysis of lease receivables for finance leases.',
              'Operating lease income recognised on a straight-line basis.',
              'Exposure to residual value risk for operating leases.',
              'Disclosure schedules required by IFRS 16 for lessors.',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-sea-400 mt-0.5">▸</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.35}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Related Pages</h2>
          <div className="space-y-3">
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
