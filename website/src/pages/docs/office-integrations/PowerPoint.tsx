import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, Table, BarChart3, Tag, RefreshCw,
  Save, FolderOpen, Zap, Wrench
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'

const PresentationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>
)

const capabilities = [
  {
    name: 'Insert Report Tables',
    description: 'Pull financial data from the backend and insert formatted tables into slides. Tables maintain data bindings for refresh.',
    status: 'available',
  },
  {
    name: 'Data-Linked Charts',
    description: 'Insert charts with backend data via OxyPlot rendering. Financial visualizations linked to live data sources.',
    status: 'available',
  },
  {
    name: 'Shape Tagging',
    description: 'Tag any shape with dynamic data bindings. Ctrl+Shift+T tags selected text. Metadata stored in shape properties.',
    status: 'available',
  },
  {
    name: 'Auto-Update Slides',
    description: 'Refresh all shapes on a slide, all slides, or the entire presentation from the data source.',
    status: 'available',
  },
  {
    name: 'Excel Source Linking',
    description: 'Each tagged object links to an Excel source. "Locate in Excel" finds the source cell for any shape.',
    status: 'available',
  },
  {
    name: 'Save to Server',
    description: 'Save .pptx files to backend server or SharePoint. Version control with full presentation history.',
    status: 'available',
  },
]

const objectTypes = [
  { name: 'Report Table', desc: 'Tabular data from any module', source: 'Backend API' },
  { name: 'Chart Object', desc: 'Data-linked charts', source: 'Backend + Excel' },
  { name: 'Cell Value', desc: 'Individual data points', source: 'Direct cell reference' },
  { name: 'Inline Tag', desc: 'Dynamic text within shapes', source: 'Regex-parsed {{tag}}' },
  { name: 'Custom Object', desc: 'User-defined named objects', source: 'User-defined binding' },
]

const workflowSteps = [
  'Open PowerPoint, load the IFRS add-in',
  'Insert tables, charts, or tag shapes',
  'Link objects to Excel sources',
  'Refresh all slides with one click',
  'Save to server for team access',
]

export default function PowerPointDocPage() {
  return (
    <DocLayout title="PowerPoint Integration">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The PowerPoint add-in enables data-linked presentations with tables, charts,
        and tagged shapes that auto-refresh from Excel sources.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Core Capabilities</span>
        </h2>
        <div className="space-y-4">
          {capabilities.map((cap) => (
            <div key={cap.name} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-orange-400/10 border border-orange-400/20 flex items-center justify-center">
                  <PresentationIcon className="w-4.5 h-4.5 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{cap.name}</h3>
                  <span className="text-xs text-emerald-400">{cap.status}</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Object Types</span>
        </h2>
        <div className="glass-card rounded-xl p-5 space-y-3">
          {objectTypes.map((obj) => (
            <div key={obj.name} className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">{obj.name}</h4>
                <p className="text-xs text-gray-400">{obj.desc}</p>
              </div>
              <span className="text-xs text-orange-400 whitespace-nowrap ml-4">{obj.source}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Workflow</span>
        </h2>
        <div className="glass-card rounded-xl p-5">
          <div className="space-y-3">
            {workflowSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-orange-400/10 border border-orange-400/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-400 font-mono text-xs font-bold">{i + 1}</span>
                </div>
                <span className="text-sm text-gray-300">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to="/docs/office-integrations" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Office Overview</div>
              <div className="text-gray-500 text-sm">All Office integrations</div>
            </div>
          </Link>
          <Link to="/docs/office-integrations/excel" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Excel Integration</div>
              <div className="text-gray-500 text-sm">Excel add-in documentation</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
