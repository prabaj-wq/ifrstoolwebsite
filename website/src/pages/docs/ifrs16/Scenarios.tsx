import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  GitBranch,
  Eye,
  BarChart3,
  Layers,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const scenarioUseCases = [
  {
    title: 'What-If Analysis',
    description: 'Change any lease input — term, payments, discount rate — and instantly see the impact on ROU asset, lease liability, and expense without modifying the actual lease data.',
  },
  {
    title: 'Renewal vs. Termination',
    description: 'Compare the financial impact of renewing a lease at current terms versus terminating early and leasing a replacement asset.',
  },
  {
    title: 'Rate Sensitivity',
    description: 'Model how changes in the incremental borrowing rate affect the lease liability and interest expense across the portfolio.',
  },
  {
    title: 'New Portfolio Additions',
    description: 'Preview the balance sheet impact of adding 50 new leases before committing the data to the live schedule.',
  },
  {
    title: 'COVID or Concession Modelling',
    description: 'Simulate the impact of rent concessions, deferrals, or waivers across the portfolio before recording them as events.',
  },
]

const workflowSteps = [
  { step: '1', title: 'Create a Scenario', description: 'Name your scenario and select the leases or folders to include. Choose which inputs to override.' },
  { step: '2', title: 'Adjust Inputs', description: 'Modify payment amounts, lease terms, discount rates, or any other field. The system tracks all changes from the baseline.' },
  { step: '3', title: 'Run Simulation', description: 'The system recalculates the full amortisation schedule for all affected leases in the scenario.' },
  { step: '4', title: 'Compare Results', description: 'View a side-by-side comparison of the scenario versus the baseline — balances, expenses, and financial statement impact.' },
  { step: '5', title: 'Apply or Discard', description: 'If the scenario results are favourable, apply the changes to the live schedule. Otherwise, discard the scenario.' },
]

export default function Scenarios() {
  return (
    <DocLayout title="IFRS 16 — Scenarios & Simulation">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Scenarios let you model what-if changes to your lease portfolio without affecting
          the live schedule. Compare alternatives, preview balance sheet impact, and make
          informed decisions backed by numbers.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-sea-400" />
            Use Cases
          </h2>
          <div className="space-y-4">
            {scenarioUseCases.map((uc, i) => (
              <div key={i} className="glass rounded-xl p-5">
                <h3 className="text-white font-semibold mb-1">{uc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{uc.description}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Layers className="w-6 h-6 text-sea-400" />
            Simulation Workflow
          </h2>
          <div className="space-y-4">
            {workflowSteps.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center text-sea-400 font-bold text-sm">
                    {item.step}
                  </div>
                  {i < workflowSteps.length - 1 && <div className="w-px flex-1 bg-white/5 mt-2" />}
                </div>
                <div className="pb-4">
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <Eye className="w-6 h-6 text-sea-400" />
            Impact Preview
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Before applying any scenario, the impact preview shows you exactly what will
            change. You see the delta between the baseline and the scenario for every key
            metric — ROU asset, lease liability, interest expense, depreciation, and net
            income impact.
          </p>
          <p className="text-gray-400 leading-relaxed">
            The preview is generated in real time as you adjust inputs, so you can iterate
            quickly and find the optimal approach before committing changes.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sea-400" />
            Scenario Comparison
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Create multiple scenarios and compare them side by side. The comparison view
            shows balances and expenses for each scenario, making it easy to evaluate
            trade-offs between alternatives.
          </p>
          <div className="space-y-3">
            {[
              'Compare up to 10 scenarios simultaneously.',
              'View difference columns that highlight the impact of each scenario.',
              'Export scenario comparisons to Excel for board or committee presentations.',
              'Save scenarios for future reference or reuse as templates.',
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
