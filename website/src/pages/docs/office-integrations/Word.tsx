import { Link } from 'react-router-dom'
import {
  FileText, ArrowRight, CheckCircle2, Table, Tag, RefreshCw,
  FolderOpen, Save, Zap, Wrench
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'

const capabilities = [
  {
    name: 'Insert Report Tables',
    description: 'Pull financial data from the backend and insert formatted tables into Word documents. Tables maintain data bindings for later refresh.',
    status: 'available',
  },
  {
    name: 'Tag Text Inline',
    description: 'Select any text and press Ctrl+Shift+T to tag it as a dynamic data binding. Uses {{tag}} syntax parsed by the engine.',
    status: 'available',
  },
  {
    name: 'Object Update from Excel',
    description: 'All Word objects can be linked to Excel workbook sources. Click "Update" to pull latest data from Excel into Word.',
    status: 'available',
  },
  {
    name: 'Bookmark Management',
    description: 'Each inserted object gets a bookmark (IFRS_OBJ_*) with metadata stored in document variables.',
    status: 'available',
  },
  {
    name: 'Template Engine',
    description: 'Save document templates with data placeholders. Reuse across periods — refresh data without rebuilding structure.',
    status: 'available',
  },
  {
    name: 'Save to Server',
    description: 'Save .docx files to backend server or SharePoint. Version control with full document history.',
    status: 'available',
  },
]

const objectTypes = [
  { name: 'Report Table', desc: 'Tabular data from any module', binding: 'Backend API + Excel source' },
  { name: 'Cell Value', desc: 'Individual data points — KPIs, balances', binding: 'Direct cell reference' },
  { name: 'Inline Tag', desc: 'Dynamic text within paragraphs', binding: 'Regex-parsed {{tag}} syntax' },
  { name: 'Math Formula', desc: 'Calculated values within Word', binding: 'Computed from tagged data' },
]

const workflowSteps = [
  'Open Word, load the IFRS Word add-in',
  'Select data source and insert table or tag',
  'Write narrative around the data',
  'Refresh data from Excel source',
  'Save to server for team access',
]

export default function WordDocPage() {
  return (
    <DocLayout title="Word Integration">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The Word add-in connects directly to your financial data for building narrative
        reports with data-linked tables, inline tags, and Excel-sourced objects.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Core Capabilities</span>
        </h2>
        <div className="space-y-4">
          {capabilities.map((cap) => (
            <div key={cap.name} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-blue-400/10 border border-blue-400/20 flex items-center justify-center">
                  <FileText className="w-4.5 h-4.5 text-blue-400" />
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
              <span className="text-xs text-sea-400 whitespace-nowrap ml-4">{obj.binding}</span>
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
                <div className="w-7 h-7 rounded-full bg-blue-400/10 border border-blue-400/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-400 font-mono text-xs font-bold">{i + 1}</span>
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
