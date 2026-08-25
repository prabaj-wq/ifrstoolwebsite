import { Link } from 'react-router-dom'
import {
  BarChart3,
  FunctionSquare,
  GitBranch,
  FileSpreadsheet,
  FileImage,
  Layers,
  PenTool,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const features = [
  {
    icon: PenTool,
    title: 'Report Studio',
    description:
      'A visual report builder that lets you design financial statements, disclosures, and custom reports. Drag and drop cells, headers, and data blocks into a structured canvas. Define row and column layouts with precision.',
  },
  {
    icon: FunctionSquare,
    title: 'Formula Engine',
    description:
      'Create dynamic cells using a formula engine that references your trial balance, journal data, and calculated fields. Support for conditional logic, aggregations, and cross-entity calculations. Formulas update automatically when source data changes.',
  },
  {
    icon: Layers,
    title: 'Semantic Reporting',
    description:
      'Map report cells to accounting concepts rather than raw data. When your chart of accounts changes, your reports adapt without manual rework. Semantic layers keep your reporting logic separate from data structure.',
  },
  {
    icon: GitBranch,
    title: 'Version Control',
    description:
      'Every report template is versioned. Review changes, revert to previous versions, and compare outputs across periods. Collaborate safely knowing you can always roll back.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Excel Export',
    description:
      'Export any report to a fully formatted Excel workbook. Formulas and formatting are preserved so your team can continue working in Excel if needed. Supports .xlsx format with cell-level styling.',
  },
  {
    icon: FileImage,
    title: 'PowerPoint Export',
    description:
      'Generate presentation-ready slides from your reports. Charts and tables are exported as editable objects, making it easy to prepare board packs and management presentations.',
  },
]

const capabilities = [
  'Multi-period comparative reporting',
  'Consolidated and entity-level views',
  'Currency translation adjustments in reports',
  'Drill-down from report cells to source transactions',
  'Template reuse across companies and periods',
  'Print-optimized layouts',
]

export default function ReportingDoc() {
  return (
    <DocLayout title="Reporting">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool includes a full-featured reporting suite designed for accountants and
        finance teams. Build reports visually, use formulas to automate calculations, and
        export to Excel or PowerPoint for sharing.
      </p>

      <div className="space-y-6 mb-14">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div key={feature.title} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5 text-sea-400" />
                </div>
                <h3 className="text-white font-semibold">{feature.title}</h3>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
            </div>
          )
        })}
      </div>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Report Capabilities</h2>
        <ul className="space-y-2">
          {capabilities.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/reporting/excel"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Excel Integration
              </div>
              <div className="text-gray-500 text-sm">Live edit sessions and import/export</div>
            </div>
          </Link>
          <Link
            to="/docs/reporting/dashboards"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Dashboards
              </div>
              <div className="text-gray-500 text-sm">Visual analytics and KPI tracking</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
