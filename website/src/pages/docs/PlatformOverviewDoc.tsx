import { Link } from 'react-router-dom'
import {
  Layers,
  Server,
  Database,
  Shield,
  Globe,
  Cpu,
  Cloud,
  Monitor,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const layers = [
  {
    icon: Globe,
    title: 'Client Layer',
    description:
      'React-based single-page application delivering a desktop-like experience in your browser. Includes the OS Desktop interface, application windows, dock, taskbar, and Spotlight search.',
  },
  {
    icon: Server,
    title: 'API Layer',
    description:
      'RESTful API with authentication, authorization, and company-scoped data isolation. Handles all CRUD operations, validation, and business logic routing.',
  },
  {
    icon: Database,
    title: 'Data Layer',
    description:
      'PostgreSQL database with row-level security and full audit trails. Each company\'s data is fully isolated at the database level.',
  },
  {
    icon: Cpu,
    title: 'Services Layer',
    description:
      'Background services for IFRS 16 lease calculations, consolidation processing, FX revaluation, goodwill impairment testing, and automated journal generation.',
  },
  {
    icon: Shield,
    title: 'Security Layer',
    description:
      'Authentication via email/password, SSO (Google, Microsoft), 2FA (TOTP), and passkeys (WebAuthn). Role-based access control with granular permissions per module.',
  },
]

const deploymentOptions = [
  {
    icon: Cloud,
    title: 'SaaS (Cloud)',
    description:
      'Fully managed cloud deployment. Zero infrastructure maintenance, automatic updates, and instant access. Best for most organizations.',
  },
  {
    icon: Server,
    title: 'Self-Hosted',
    description:
      'Deploy on your own infrastructure. Full control over data residency, network configuration, and compliance requirements. Docker and Kubernetes support.',
  },
]

const connectionPoints = [
  { from: 'IFRS 16', to: 'Journals', note: 'Automatic journal entries for lease payments and amortisation' },
  { from: 'IAS 16', to: 'Journals', note: 'Depreciation and impairment journal entries' },
  { from: 'Consolidation', to: 'All Modules', note: 'Aggregates trial balance data from all entities' },
  { from: 'IC Cockpit', to: 'Consolidation', note: 'Eliminates intercompany balances before consolidation' },
  { from: 'FX Module', to: 'Consolidation', note: 'Translates foreign currency financial statements' },
  { from: 'Goodwill', to: 'Consolidation', note: 'Calculates and allocates goodwill on acquisition' },
]

export default function PlatformOverviewDoc() {
  return (
    <DocLayout title="Platform Overview">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool is a comprehensive cloud platform for IFRS compliance, group consolidation,
        and financial reporting. It provides a familiar desktop-like experience in your browser,
        with modular architecture that scales from single-entity reporting to multi-entity groups.
      </p>

      {/* Architecture Layers */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Layers className="w-6 h-6 text-sea-400" />
          Architecture Layers
        </h2>
        <div className="space-y-4">
          {layers.map((layer, i) => {
            const Icon = layer.icon
            return (
              <div key={i} className="glass rounded-xl p-5 flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{layer.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{layer.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Module Connections */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5">How Modules Connect</h2>
        <p className="text-gray-400 mb-5 leading-relaxed">
          Modules share data through a unified ledger and common entity structures.
          Journal entries created in one module flow automatically into the trial balance
          used by all downstream processes.
        </p>
        <div className="space-y-3">
          {connectionPoints.map((cp, i) => (
            <div key={i} className="glass rounded-xl p-4 flex items-center gap-3">
              <span className="text-sea-400 font-medium text-sm">{cp.from}</span>
              <ArrowRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <span className="text-white font-medium text-sm">{cp.to}</span>
              <span className="text-gray-500 text-xs ml-auto hidden sm:block">{cp.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Deployment */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Cloud className="w-6 h-6 text-sea-400" />
          Deployment Options
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {deploymentOptions.map((opt, i) => {
            const Icon = opt.icon
            return (
              <div key={i} className="glass rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-5 h-5 text-sea-400" />
                  <h3 className="text-white font-semibold">{opt.title}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{opt.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-5">Explore Further</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/modules"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Modules
              </div>
              <div className="text-gray-500 text-sm">See all available modules</div>
            </div>
          </Link>
          <Link
            to="/docs/security"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Security
              </div>
              <div className="text-gray-500 text-sm">Authentication and access control</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
