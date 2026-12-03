import { Link } from 'react-router-dom'
import { FileSpreadsheet, FileText, ArrowRight, CheckCircle2 } from 'lucide-react'
import DocLayout from '../../../components/DocLayout'

const PresentationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>
)

const apps = [
  {
    name: 'Excel',
    path: '/docs/office-integrations/excel',
    icon: FileSpreadsheet,
    color: 'text-emerald-400',
    description: 'Custom UDF functions, live edit sessions, drilldown, report templates, import/export.',
  },
  {
    name: 'Word',
    path: '/docs/office-integrations/word',
    icon: FileText,
    color: 'text-blue-400',
    description: 'Report tables, inline tagging, object update from Excel, template engine, server save.',
  },
  {
    name: 'PowerPoint',
    path: '/docs/office-integrations/powerpoint',
    icon: PresentationIcon,
    color: 'text-orange-400',
    description: 'Data-linked tables, charts, shape tagging, auto-update slides, server save.',
  },
  {
    name: 'Formulas & Auto-Update',
    path: '/docs/office-integrations/formulas',
    icon: FileSpreadsheet,
    color: 'text-sea-400',
    description: 'Formula types, inline tags, auto-evaluate, drilldown, and AI assistance.',
  },
]

const overview = [
  'All three add-ins authenticate via Bearer JWT tokens',
  'Each add-in works independently — install what you need',
  'Objects link to backend API and/or Excel workbook sources',
  'Save documents to backend server or SharePoint',
  'AI assistant available in all three applications',
  'Version control for all saved documents',
]

export default function OfficeIntegrationsOverview() {
  return (
    <DocLayout title="Office Integrations">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool provides native add-ins for Microsoft Excel, Word, and PowerPoint.
        Each add-in connects directly to your financial data, eliminating manual copy/paste
        and ensuring consistent numbers across all your documents.
      </p>

      <div className="space-y-4 mb-14">
        {overview.map((item) => (
          <div key={item} className="flex items-start gap-3 text-gray-300 text-sm">
            <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Add-in Documentation</span>
        </h2>
        <div className="space-y-3">
          {apps.map((app) => (
            <Link
              key={app.name}
              to={app.path}
              className="glass rounded-xl p-5 hover:border-sea-400/30 transition-all group flex items-start gap-4"
            >
              <app.icon className={`w-5 h-5 ${app.color} mt-1 flex-shrink-0`} />
              <div className="flex-1">
                <div className="text-white font-semibold group-hover:text-sea-400 transition-colors">
                  {app.name} Integration
                </div>
                <div className="text-gray-500 text-sm mt-1">{app.description}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-sea-400 mt-1 flex-shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/excel"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Excel Module Docs</div>
              <div className="text-gray-500 text-sm">Module-level Excel documentation</div>
            </div>
          </Link>
          <Link
            to="/modules/excel-integration"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Excel Integration Module</div>
              <div className="text-gray-500 text-sm">Live edit sessions, templates, security</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
