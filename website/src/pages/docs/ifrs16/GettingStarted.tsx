import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  CheckCircle,
  Settings,
  Database,
  CreditCard,
  FileSpreadsheet,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const steps = [
  {
    icon: Settings,
    title: 'Create a Calculation Folder',
    description: 'Navigate to the IFRS 16 module and create a new calculation folder. This folder groups related leases together — for example, by entity, region, or reporting period.',
  },
  {
    icon: Database,
    title: 'Configure Account Mappings',
    description: 'Map each lease line to the correct general ledger accounts: ROU asset, lease liability, interest expense, depreciation, and cash. These mappings are reused for every lease in the folder.',
  },
  {
    icon: CreditCard,
    title: 'Create Your First Lease',
    description: 'Add a new lease record inside the folder. Enter the commencement date, lease term, payment amounts, payment frequency, and discount rate. The system calculates the ROU asset and lease liability instantly.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Review the Amortisation Schedule',
    description: 'Open the generated schedule to verify period-by-period interest, depreciation, and carrying amounts. Adjust inputs if needed and the schedule recalculates in real time.',
  },
  {
    icon: CheckCircle,
    title: 'Generate Journals',
    description: 'Once satisfied, generate journal entries for the current period. The journals are posted to the trial balance automatically or exported to Excel for review.',
  },
]

const folderConfig = [
  { label: 'Folder Name', detail: 'A descriptive name such as "2026 Operating Leases — UK"' },
  { label: 'Entity', detail: 'The legal entity this folder belongs to in your group structure' },
  { label: 'Currency', detail: 'Functional currency for the leases in this folder' },
  { label: 'Account Mappings', detail: 'GL account codes for ROU asset, liability, interest, depreciation, and cash' },
  { label: 'Depreciation Method', detail: 'Straight-line or another method applied to ROU assets' },
  { label: 'Discount Rate Source', detail: 'Use implicit rate, IBR, or a manual rate per lease' },
]

export default function GettingStarted() {
  return (
    <DocLayout title="IFRS 16 — Getting Started">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          This guide walks you through the initial setup of the IFRS 16 module — from
          creating your first calculation folder to generating journals for your trial
          balance. The entire process takes only a few minutes.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sea-400" />
            Step-by-Step Setup
          </h2>
          <div className="space-y-4">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sea-400" />
                    </div>
                    {i < steps.length - 1 && <div className="w-px flex-1 bg-white/5 mt-2" />}
                  </div>
                  <div className="pb-6">
                    <h3 className="text-white font-semibold mb-1">
                      <span className="text-sea-400 mr-2">{i + 1}.</span>
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Settings className="w-6 h-6 text-sea-400" />
            Calculation Folder Configuration
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5">
            When you create a calculation folder, you provide the following configuration.
            These settings apply as defaults to every lease in the folder.
          </p>
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Setting</th>
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {folderConfig.map((item, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-white font-medium">{item.label}</td>
                    <td className="px-5 py-3 text-gray-400">{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Tips for First-Time Users</h2>
          <div className="space-y-3">
            {[
              'Start with a single lease to understand the workflow before importing a batch.',
              'Use the built-in discount rate (IBR) lookup if you do not have an implicit rate.',
              'You can always edit lease inputs later — the schedule recalculates automatically.',
              'Enable auto-journal generation to post entries without manual intervention.',
              'Use scenarios to test what-if changes before committing to the main schedule.',
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-sea-400 mt-0.5">▸</span>
                <span>{tip}</span>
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
              to="/docs/ifrs-16/measurement"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Measurement</div>
                <div className="text-gray-500 text-sm">Initial and subsequent measurement rules</div>
              </div>
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </DocLayout>
  )
}
