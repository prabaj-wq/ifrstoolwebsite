import { Link } from 'react-router-dom'
import {
  FileSpreadsheet, ArrowRight, CheckCircle2, Globe, Settings, RefreshCw,
  MousePointerClick, Download, Upload, Lock, Clock, Layers
} from 'lucide-react'
import DocLayout from '../../../components/DocLayout'

const addins = [
  {
    name: 'Office.js Excel Add-in',
    status: 'available',
    description: 'Web-based task pane for Excel Online and Desktop. Custom functions registered as UDFs, context selectors, formula builder, and report designer.',
    features: ['Custom UDF functions (IFRSTOOL.GET, IFRS16, etc.)', 'Works in Excel Online and Desktop', 'Task pane with login, context, formula builder', 'No installation required for web'],
  },
  {
    name: 'ExcelDNA .NET Add-in',
    status: 'available',
    description: 'High-performance desktop add-in with full Ribbon UI, 21 service files, 14+ WPF windows, keyboard shortcuts, and AI task pane.',
    features: ['Full custom Ribbon UI', 'Keyboard shortcuts (Ctrl+Shift+T)', 'AI task pane integrated', 'Batch processing with auto-recalc'],
  },
]

const udfFunctions = [
  { fn: '=IFRS16.GET()', desc: 'Pull IFRS 16 lease data — ROU asset, liability, depreciation, interest. 8 parameters.' },
  { fn: '=IFRSTOOL.GET()', desc: 'Pull any financial data — accounts, balances, periods, scenarios. 8 parameters.' },
  { fn: '=IFRSTOOL.GET.IC()', desc: 'Pull intercompany balances and eliminations.' },
  { fn: '=IFRSTOOL.GET.OTHER()', desc: 'Pull data from non-standard modules.' },
  { fn: '=IFRSTOOL.GET.HIERARCHY()', desc: 'Pull hierarchical report data.' },
  { fn: '=IFRSTOOL.REPORT.GET()', desc: 'Pull Report Studio output.' },
  { fn: '=IFRS.ENTITY()', desc: 'Returns currently selected entity.' },
  { fn: '=IFRS.PERIOD()', desc: 'Returns currently selected period.' },
  { fn: '=IFRS.YEAR()', desc: 'Returns currently selected fiscal year.' },
  { fn: '=IFRS.SCENARIO()', desc: 'Returns currently selected scenario.' },
]

const liveEditSteps = [
  'Create a session via POST /api/v1/excel-live/create-session',
  'Load data via GET /api/v1/excel-live/{session_id}/load',
  'Edit cells in Excel — changes are detected automatically',
  'Save via POST /api/v1/excel-live/{session_id}/save',
  'Validate via POST /api/v1/excel-live/{session_id}/validate',
  'Refresh via POST /api/v1/excel-live/{session_id}/refresh',
]

const templates = [
  'IFRS 16 Lease Liability Schedule', 'IFRS 16 Right-of-Use Asset Schedule',
  'IFRS 16 Expense Recognition', 'IFRS 16 Discount Rate Analysis',
  'IFRS 16 Lease Classification', 'IFRS 16 Modification & Reassessment',
  'IFRS 16 Disclosure Data', 'Financial Statements Export',
  'Consolidated Statements Export', 'Trial Balance Export',
  'Report Studio Export', 'Notes Export',
]

export default function ExcelDocPage() {
  return (
    <DocLayout title="Excel Integration">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        Two add-in architectures connect Excel directly to your IFRS Tool data.
        Pull live balances, edit data in real-time, drilldown into numbers, and generate
        IFRS 16 lease schedules — all from within Excel.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Add-in Types</span>
        </h2>
        <div className="space-y-4">
          {addins.map((a) => (
            <div key={a.name} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  {a.name.includes('Office') ? <Globe className="w-4.5 h-4.5 text-sea-400" /> : <Settings className="w-4.5 h-4.5 text-sea-400" />}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{a.name}</h3>
                  <span className="text-xs text-emerald-400">{a.status}</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm mb-3">{a.description}</p>
              <div className="space-y-1.5">
                {a.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 mt-0.5 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">UDF Functions</span>
        </h2>
        <p className="text-sm text-gray-400 mb-4">Type these formulas like any Excel function. They call the backend API, cache results, and auto-recalculate.</p>
        <div className="glass-card rounded-xl p-5 space-y-2">
          {udfFunctions.map((f) => (
            <div key={f.fn} className="flex items-start gap-3 text-sm">
              <code className="text-emerald-400 font-mono whitespace-nowrap mt-0.5">{f.fn}</code>
              <span className="text-gray-400">{f.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Live Edit Sessions</span>
        </h2>
        <p className="text-sm text-gray-400 mb-4">Redis-backed sessions with column-level locking and server-side validation.</p>
        <div className="glass-card rounded-xl p-5">
          <div className="space-y-3">
            {liveEditSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sea-400 font-mono text-xs font-bold">{i + 1}</span>
                </div>
                <code className="text-sm text-gray-300 font-mono">{step}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Export Templates</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {templates.map((t) => (
            <div key={t} className="flex items-center gap-2 text-sm text-gray-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
              {t}
            </div>
          ))}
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
          <Link to="/modules/excel-integration" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Excel Module</div>
              <div className="text-gray-500 text-sm">Module-level Excel documentation</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
