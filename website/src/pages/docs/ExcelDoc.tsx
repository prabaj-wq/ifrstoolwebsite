import { Link } from 'react-router-dom'
import {
  Plug,
  FileSpreadsheet,
  ArrowDownToLine,
  ArrowUpFromLine,
  RefreshCw,
  Layers,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const features = [
  {
    icon: Plug,
    title: 'Excel Add-ins',
    description:
      'A dedicated add-in connects Excel directly to your IFRS Tool data. Pull live account balances, trial balance data, and report results into your spreadsheets without copy-pasting.',
  },
  {
    icon: RefreshCw,
    title: 'Live Edit Sessions',
    description:
      'Open a workbook in live edit mode and collaborate with your team in real time. Changes sync back to the platform automatically. Ideal for ad-hoc analysis and shared reconciliations.',
  },
  {
    icon: ArrowDownToLine,
    title: 'Import from Excel',
    description:
      'Upload trial balance data, journal entries, or asset registers from Excel templates. The import engine validates data against your chart of accounts and flags errors before posting.',
  },
  {
    icon: ArrowUpFromLine,
    title: 'Export to Excel',
    description:
      'Export any module output to a formatted .xlsx file. Reports preserve formulas, formatting, and structure so you can continue working outside the platform.',
  },
  {
    icon: Layers,
    title: 'Module Integration',
    description:
      'Every module — journals, IFRS 16, IAS 16, consolidation, asset register — supports Excel import and export. Use Excel as a bridge between your existing systems and the IFRS Tool.',
  },
]

const workflow = [
  { step: '1', label: 'Export data from the IFRS Tool to Excel' },
  { step: '2', label: 'Perform analysis or adjustments in your spreadsheet' },
  { step: '3', label: 'Re-import the updated data back into the platform' },
  { step: '4', label: 'Changes are validated and posted automatically' },
]

export default function ExcelDoc() {
  return (
    <DocLayout title="Excel Integration">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool integrates with Microsoft Excel to streamline data exchange between your
        spreadsheets and the platform. Use Excel for the tasks you already know while keeping
        your source of truth in the system.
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
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Typical Workflow</span>
        </h2>
        <div className="glass-card rounded-xl p-6">
          <div className="space-y-4">
            {workflow.map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sea-400 font-mono text-sm font-bold">{item.step}</span>
                </div>
                <p className="text-gray-300 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Supported File Formats</h2>
        <ul className="space-y-2">
          <li className="flex items-start gap-3 text-gray-300 text-sm">
            <span className="text-sea-400 font-mono mt-0.5">▸</span>
            <span><strong className="text-white">.xlsx</strong> — Full support with formatting and formulas</span>
          </li>
          <li className="flex items-start gap-3 text-gray-300 text-sm">
            <span className="text-sea-400 font-mono mt-0.5">▸</span>
            <span><strong className="text-white">.csv</strong> — Data-only imports (no formatting)</span>
          </li>
          <li className="flex items-start gap-3 text-gray-300 text-sm">
            <span className="text-sea-400 font-mono mt-0.5">▸</span>
            <span><strong className="text-white">.xls</strong> — Legacy format support for import</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/reporting/report-studio"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Report Studio
              </div>
              <div className="text-gray-500 text-sm">Build and export reports</div>
            </div>
          </Link>
          <Link
            to="/docs/modules/journals"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Journals
              </div>
              <div className="text-gray-500 text-sm">Import journal entries from Excel</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
