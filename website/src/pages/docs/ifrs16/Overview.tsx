import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Shield,
  FileBarChart,
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'
import AnimatedSection from '../../../components/AnimatedSection'

const benefits = [
  {
    icon: Zap,
    title: 'Automated Calculations',
    description: 'ROU asset, lease liability, interest, and depreciation calculated automatically from a single set of inputs.',
  },
  {
    icon: Shield,
    title: 'Full Compliance',
    description: 'Built-in logic for IFRS 16, ASC 842, and local GAAP variations ensures your reporting meets all standards.',
  },
  {
    icon: Users,
    title: 'Portfolio View',
    description: 'Manage hundreds or thousands of leases across entities with consolidated views and group-level reporting.',
  },
  {
    icon: FileBarChart,
    title: 'Audit Ready',
    description: 'Every calculation, journal entry, and event is versioned with a complete audit trail from day one.',
  },
]

const relatedPages = [
  { title: 'Getting Started', path: '/docs/ifrs-16/getting-started', description: 'Set up your first lease in minutes.' },
  { title: 'Lease Creation', path: '/docs/ifrs-16/lease-creation', description: 'All input fields explained in detail.' },
  { title: 'Measurement', path: '/docs/ifrs-16/measurement', description: 'Initial and subsequent measurement rules.' },
  { title: 'Events & Modifications', path: '/docs/ifrs-16/events', description: 'Handle modifications, terminations, and more.' },
  { title: 'Journals & Reporting', path: '/docs/ifrs-16/journals', description: 'Generate journals and financial reports.' },
  { title: 'Scenarios', path: '/docs/ifrs-16/scenarios', description: 'What-if analysis and simulation.' },
  { title: 'Lessor Accounting', path: '/docs/ifrs-16/lessor', description: 'Operating and finance lease classification for lessors.' },
]

export default function Overview() {
  return (
    <DocLayout title="IFRS 16 Leases — Overview">
      <AnimatedSection>
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          IFRS 16 is the international accounting standard governing how lessees recognise, measure,
          and disclose leases on the balance sheet. It eliminates the distinction between operating
          and finance leases for lessees, requiring nearly all leases to be capitalised as
          right-of-use (ROU) assets with corresponding lease liabilities.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sea-400" />
            What the Module Does
          </h2>
          <div className="glass rounded-xl p-6">
            <p className="text-gray-300 leading-relaxed mb-4">
              The IFRS 16 module handles the complete lease lifecycle — from initial recognition
              through ongoing measurement to modification, reassessment, and termination. It
              automates every calculation required by the standard and posts journal entries
              directly to your trial balance.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Whether you manage five leases or five thousand, the module scales to your portfolio.
              It supports multi-entity consolidation, scenario simulation, and full audit trail
              tracking so you can close your books with confidence.
            </p>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-sea-400" />
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((b, i) => {
              const Icon = b.icon
              return (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-sea-400" />
                    </div>
                    <h3 className="text-white font-semibold">{b.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{b.description}</p>
                </div>
              )
            })}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Who Uses This Module</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            The IFRS 16 module is designed for financial controllers, group accountants, auditors,
            and FP&A teams who need accurate, standards-compliant lease accounting across multiple
            entities and jurisdictions.
          </p>
          <p className="text-gray-400 leading-relaxed">
            It is particularly valuable for organisations with large lease portfolios — such as
            retail chains, manufacturing companies, and logistics providers — where manual
            spreadsheet tracking becomes error-prone and time-consuming.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-white mb-5">Related Pages</h2>
          <div className="space-y-3">
            {relatedPages.map((page, i) => (
              <Link
                key={i}
                to={page.path}
                className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
              >
                <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    {page.title}
                  </div>
                  <div className="text-gray-500 text-sm">{page.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <Link
          to="/modules/ifrs16"
          className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group inline-flex items-start gap-3"
        >
          <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
          <div>
            <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
              Open the IFRS 16 Module
            </div>
            <div className="text-gray-500 text-sm">Go to the application module page</div>
          </div>
        </Link>
      </AnimatedSection>
    </DocLayout>
  )
}
