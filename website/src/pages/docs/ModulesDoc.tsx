import { Link } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  FileSpreadsheet,
  Building2,
  BarChart3,
  BookMarked,
  Layers,
  Network,
  Users,
  Percent,
  Calculator,
  Banknote,
  LayoutDashboard,
  FileBarChart,
  FileDown,
  Workflow,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const modules = [
  {
    icon: BookOpen,
    name: 'IFRS 16',
    path: '/docs/ifrs-16',
    description: 'Full lease lifecycle management — setup, calculations, events, and IFRS 16 financial statement impact.',
  },
  {
    icon: Building2,
    name: 'IAS 16',
    path: '/docs/ias-16',
    description: 'Property, plant, and equipment tracking with depreciation methods, revaluations, and impairment.',
  },
  {
    icon: Layers,
    name: 'Asset Register',
    path: '/docs/asset-register',
    description: 'Centralised asset register combining fixed assets, right-of-use assets, and supporting details.',
  },
  {
    icon: BookMarked,
    name: 'Journals',
    path: '/docs/journals',
    description: 'Manual and automated journal entries with approval workflows and posting to the trial balance.',
  },
  {
    icon: Network,
    name: 'Consolidation',
    path: '/docs/consolidation',
    description: 'Multi-entity group consolidation with elimination entries, currency translation, and full financial statements.',
  },
  {
    icon: Users,
    name: 'IC Cockpit',
    path: '/docs/ic-cockpit',
    description: 'Intercompany matching, netting, and elimination before consolidation.',
  },
  {
    icon: Percent,
    name: 'Ownership / OSR',
    path: '/docs/ownership',
    description: 'Define and maintain ownership structures, step acquisitions, and ownership share registers.',
  },
  {
    icon: Users,
    name: 'NCI',
    path: '/docs/nci',
    description: 'Non-controlling interest calculations for group entities with partial ownership.',
  },
  {
    icon: Calculator,
    name: 'Goodwill',
    path: '/docs/goodwill',
    description: 'Goodwill calculation on acquisition, annual impairment testing, and allocation by CGU.',
  },
  {
    icon: Banknote,
    name: 'FX / Currency',
    path: '/docs/fx-currency',
    description: 'Foreign currency rates, retranslation, and FX gain/loss tracking across entities.',
  },
  {
    icon: LayoutDashboard,
    name: 'Dashboards',
    path: '/docs/dashboards',
    description: 'Visual KPI dashboards with drill-down, widgets, and real-time data from all modules.',
  },
  {
    icon: FileBarChart,
    name: 'Report Studio',
    path: '/docs/report-studio',
    description: 'Visual report builder with formula engine, dynamic cells, and template management.',
  },
  {
    icon: FileDown,
    name: 'Excel Integration',
    path: '/docs/integrations/excel',
    description: 'Import from and export to Excel with live edit sessions for real-time collaboration.',
  },
  {
    icon: Workflow,
    name: 'Process / Workflow',
    path: '/docs/process-workflow',
    description: 'Configure approval workflows, task assignments, and automated process triggers.',
  },
]

export default function ModulesDoc() {
  return (
    <DocLayout title="Modules">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool is built as a collection of focused modules that share a common data model.
        Each module handles a specific accounting or reporting function. You can use them independently
        or together as a fully integrated platform.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-5">Module Reference</h2>
        <div className="space-y-3">
          {modules.map((mod) => {
            const Icon = mod.icon
            return (
              <Link
                key={mod.name}
                to={mod.path}
                className="glass rounded-xl p-5 hover:border-sea-400/30 transition-all group flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-semibold group-hover:text-sea-400 transition-colors">
                      {mod.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-sea-400 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mt-1">{mod.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-5">How Modules Interact</h2>
        <p className="text-gray-400 leading-relaxed mb-5">
          All modules write journal entries to a shared ledger. The consolidation engine
          aggregates these entries across entities, applies eliminations, translates foreign
          currencies, and produces group financial statements. Report Studio and Dashboards
          consume data from all modules for reporting and visualisation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/consolidation"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Consolidation
              </div>
              <div className="text-gray-500 text-sm">Group reporting deep dive</div>
            </div>
          </Link>
          <Link
            to="/docs/getting-started"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Getting Started
              </div>
              <div className="text-gray-500 text-sm">Step-by-step setup guide</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
