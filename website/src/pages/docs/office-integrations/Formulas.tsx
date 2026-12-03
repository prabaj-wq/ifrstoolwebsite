import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Zap, RefreshCw, Brain, Calculator, Tag, Table } from 'lucide-react'
import DocLayout from '../../../components/DocLayout'

const formulaTypes = [
  { name: 'Inline Tag ({{tag}})', desc: 'Dynamic text inside shapes or paragraphs. Regex-parsed and replaced with live backend/Excel values.', source: 'PowerPoint, Word' },
  { name: 'Scalar Formula', desc: 'Single-value bindings such as dates, amounts, entity names, and KPIs. Auto-evaluates when source values change.', source: 'All Office apps' },
  { name: 'Table Formula', desc: 'Tabular data bindings to report tables, trial balances, IFRS 16 schedules, and financial statements.', source: 'Excel, PowerPoint, Word' },
  { name: 'Math Expression', desc: 'Excel-style math expressions evaluated locally with culture-aware parsing. Supports IF, SUM, and arithmetic.', source: 'PptEngine, WordEngine' },
  { name: 'UDF Formula (IFRSTOOL_GET)', desc: 'Excel user-defined functions that pull account balances, IFRS 16 values, and report data directly into cells.', source: 'Excel add-in' },
]

const autoUpdateSteps = [
  'Tag a shape, paragraph, or cell with a data binding (Ctrl+Shift+T or Object Manager).',
  'Choose a formula type: inline {{tag}}, scalar, table, or math expression.',
  'Link the tagged object to an Excel source or backend API.',
  'Save the formula; the engine stores it in AXES_METADATA / AXES_INLINE_FORMULAS.',
  'When Excel source values change, the engine auto-evaluates and refreshes the displayed value.',
  'Run "Update Slide / Update All Slides / Refresh All" to force a full refresh at any time.',
]

const aiFeatures = [
  'AI Task Pane available inside PowerPoint and Excel for contextual help while authoring formulas.',
  'Formula suggestions and natural-language prompts for report objects and tagged shapes.',
  'AI-assisted drilldown generation from formula cells to source transactions.',
  'Document-grounded analysis of uploaded trial balances and reports.',
  'Multi-provider support (Gemini, OpenRouter, NVIDIA) for flexible AI backends.',
]

const capabilities = [
  { name: 'Auto-Evaluate on Change', desc: 'Inline and scalar formulas re-evaluate automatically when linked Excel values change.', status: 'available' },
  { name: 'Formula Override Save', desc: 'Manual formula edits are persisted per object and survive slide/shape refresh cycles.', status: 'available' },
  { name: 'Drilldown from Formula Cells', desc: 'Double-click a formula cell to open source account, component, and transaction detail.', status: 'available' },
  { name: 'Format Snapshot Preservation', desc: 'Visual formatting is captured and restored across formula refreshes.', status: 'available' },
  { name: 'AI Assistance', desc: 'AI pane helps author, explain, and troubleshoot formula bindings.', status: 'available' },
]

export default function FormulasDocPage() {
  return (
    <DocLayout title="Formulas, Auto-Update & AI">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The Office add-ins use a unified formula and tagging engine. Tagged objects bind to
        Excel or backend data sources and auto-update as values change, while an integrated
        AI assistant helps author and explain formulas.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Formula Types</span>
        </h2>
        <div className="glass-card rounded-xl p-5 space-y-3">
          {formulaTypes.map((f) => (
            <div key={f.name} className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white">{f.name}</h4>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </div>
              <span className="text-xs text-orange-400 whitespace-nowrap ml-4">{f.source}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Auto-Update Workflow</span>
        </h2>
        <div className="glass-card rounded-xl p-5">
          <div className="space-y-3">
            {autoUpdateSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sea-400 font-mono text-xs font-bold">{i + 1}</span>
                </div>
                <span className="text-sm text-gray-300">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">Core Capabilities</span>
        </h2>
        <div className="space-y-4">
          {capabilities.map((cap) => (
            <div key={cap.name} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-sea-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{cap.name}</h3>
                  <span className="text-xs text-emerald-400">{cap.status}</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">{cap.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">
          <span className="gradient-text">AI Integration</span>
        </h2>
        <div className="glass-card rounded-xl p-5 space-y-2">
          {aiFeatures.map((f) => (
            <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to="/docs/office-integrations/excel" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Excel Integration</div>
              <div className="text-gray-500 text-sm">UDF formulas and live edit</div>
            </div>
          </Link>
          <Link to="/docs/office-integrations/powerpoint" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">PowerPoint Integration</div>
              <div className="text-gray-500 text-sm">Data-linked slides and tags</div>
            </div>
          </Link>
          <Link to="/docs/office-integrations/word" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Word Integration</div>
              <div className="text-gray-500 text-sm">Inline tags and report tables</div>
            </div>
          </Link>
          <Link to="/docs/office-integrations" className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3">
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">Office Overview</div>
              <div className="text-gray-500 text-sm">All Office integrations</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
