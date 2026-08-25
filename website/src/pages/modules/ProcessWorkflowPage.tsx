import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Workflow, ArrowRight, CheckCircle2, GitBranch, Users, Zap, Shield,
  FileText, Settings, PlayCircle, PauseCircle, RotateCcw, Eye,
  ChevronRight, ChevronDown, Database, Server, Lock, Monitor, Cloud,
  Search, Play, AlertTriangle, Clock, Target, BarChart3, Layers,
  ArrowLeftRight, RefreshCw, Cpu, GitMerge, SplitSquareHorizontal
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const processCategories = [
  {
    name: 'Core Accounting',
    items: [
      { key: 'profit_loss', label: 'Profit & Loss', desc: 'P&L attribution and allocation across entities', icon: BarChart3 },
      { key: 'nci_handling', label: 'NCI Handling', desc: 'Non-controlling interest calculation and tracking', icon: Users },
      { key: 'retained_earnings', label: 'Retained Earnings', desc: 'RE roll-forward and period-to-period movements', icon: Layers },
      { key: 'statement_equity', label: 'Statement of Equity', desc: 'Complete equity movement tracking per IAS 1', icon: FileText },
      { key: 'oci_items', label: 'OCI Items', desc: 'Other comprehensive income classification and display', icon: SplitSquareHorizontal },
      { key: 'minority_accounting', label: 'Minority Accounting', desc: 'Detailed minority interest allocations', icon: Users },
    ]
  },
  {
    name: 'Eliminations & Translation',
    items: [
      { key: 'fx_translation', label: 'FX Translation', desc: 'Multi-currency translation per IAS 21', icon: ArrowLeftRight },
      { key: 'ic_eliminations', label: 'IC Eliminations', desc: 'Intercompany transaction matching and elimination', icon: GitMerge },
      { key: 'opening_balances', label: 'Opening Balances', desc: 'Period opening balance carry-forward and validation', icon: RotateCcw },
    ]
  },
  {
    name: 'Valuation & Impairment',
    items: [
      { key: 'goodwill_fair_value', label: 'Goodwill & Fair Value', desc: 'IFRS 3 goodwill and fair value calculations', icon: Target },
      { key: 'deferred_taxes', label: 'Deferred Taxes', desc: 'Temporary difference tracking and DTL/DTA computation', icon: Shield },
      { key: 'valuation_impairment', label: 'Valuation & Impairment', desc: 'IAS 36 impairment testing and write-downs', icon: AlertTriangle },
    ]
  },
  {
    name: 'Analysis & Simulation',
    items: [
      { key: 'eps_calculation', label: 'EPS Calculation', desc: 'Basic and diluted earnings per share per IAS 33', icon: BarChart3 },
      { key: 'what_if_simulation', label: 'What-If Simulation', desc: 'Scenario modeling with parameter variation', icon: Eye },
      { key: 'scenario_version_control', label: 'Scenario Version Control', desc: 'Version tracking and comparison across scenarios', icon: GitBranch },
    ]
  },
  {
    name: 'Governance & Monitoring',
    items: [
      { key: 'alerts_exceptions', label: 'Alerts & Exceptions', desc: 'Automated threshold monitoring and exception alerts', icon: AlertTriangle },
      { key: 'entity_structure', label: 'Entity Structure', desc: 'Entity hierarchy management and ownership mapping', icon: Layers },
      { key: 'prior_period_errors', label: 'Prior Period Errors', desc: 'IAS 8 correction of prior period misstatements', icon: RotateCcw },
    ]
  },
  {
    name: 'Automation & Custom',
    items: [
      { key: 'custom_calculation', label: 'Custom Calculation', desc: 'User-defined formulas and business logic', icon: Settings },
    ]
  },
]

const statusFlow = [
  { key: 'draft', label: 'Draft', color: 'bg-gray-400', desc: 'Initial state — editable configuration' },
  { key: 'in_progress', label: 'In Progress', color: 'bg-blue-400', desc: 'Execution started — nodes processing' },
  { key: 'simulation', label: 'Simulation', color: 'bg-purple-400', desc: 'Dry-run mode — results previewed only' },
  { key: 'ready_for_approval', label: 'Ready for Approval', color: 'bg-amber-400', desc: 'Complete — pending reviewer sign-off' },
  { key: 'approved', label: 'Approved', color: 'bg-emerald-400', desc: 'Reviewed and approved by authorized user' },
  { key: 'completed', label: 'Completed', color: 'bg-sea-400', desc: 'Finalized — results posted and locked' },
  { key: 'archived', label: 'Archived', color: 'bg-gray-500', desc: 'Historical record — read-only reference' },
]

const workflowNodes = [
  { id: 1, name: 'Input Validation', color: 'from-red-500/20 to-red-600/10' },
  { id: 2, name: 'Data Enrichment', color: 'from-orange-500/20 to-orange-600/10' },
  { id: 3, name: 'Calculation Engine', color: 'from-yellow-500/20 to-yellow-600/10' },
  { id: 4, name: 'Consolidation', color: 'from-amber-500/20 to-amber-600/10' },
  { id: 5, name: 'Elimination Pass', color: 'from-sea-500/20 to-sea-600/10' },
  { id: 6, name: 'Translation', color: 'from-emerald-500/20 to-emerald-600/10' },
  { id: 7, name: 'Validation Gate', color: 'from-teal-500/20 to-teal-600/10' },
  { id: 8, name: 'Result Aggregation', color: 'from-cyan-500/20 to-cyan-600/10' },
  { id: 9, name: 'Output Generation', color: 'from-blue-500/20 to-blue-600/10' },
  { id: 10, name: 'Audit Trail', color: 'from-indigo-500/20 to-indigo-600/10' },
  { id: 11, name: 'Approval Gateway', color: 'from-violet-500/20 to-violet-600/10' },
  { id: 12, name: 'Post & Lock', color: 'from-purple-500/20 to-purple-600/10' },
]

const templateFeatures = [
  { title: 'Reusable Templates', desc: 'Save completed process instances as templates. Clone, modify, and deploy across periods without rebuilding from scratch.', icon: Copy },
  { title: 'Context Mappings', desc: 'Map templates to specific entities, periods, and currencies. Each mapping carries its own configuration overrides.', icon: Target },
  { title: 'Instance Tracking', desc: 'Track every process instance from creation to archival. Full audit trail with timestamps, users, and result snapshots.', icon: Eye },
  { title: 'Node Execution Logs', desc: 'Per-node execution history with input/output snapshots, error logs, and performance metrics for every run.', icon: Server },
]

const integrations = [
  { module: 'Consolidation Engine', desc: 'Processes flow directly into the consolidation DAG. Process outputs feed elimination, NCI, and goodwill nodes.' },
  { module: 'Trial Balance', desc: 'Process calculations consume trial balance data. Validation nodes cross-check against source records.' },
  { module: 'Journals Module', desc: 'Approved process results post as journal entries. Full double-entry with audit references.' },
  { module: 'Report Studio', desc: 'Process outputs populate report templates. Custom calculations feed directly into financial statements.' },
]

const faqItems = [
  { q: 'How many process types are supported?', a: 'The engine supports 26 built-in process types across core accounting, eliminations, valuation, simulation, and governance categories. Custom calculation nodes extend this to unlimited.' },
  { q: 'Can I build custom workflows without code?', a: 'Yes. The visual workflow builder uses a drag-and-drop canvas. Connect nodes, configure parameters, and define execution order without writing code.' },
  { q: 'What is the simulation mode?', a: 'Simulation runs the full workflow in a preview sandbox. Results are visible but not posted. It lets you validate calculations before committing.' },
  { q: 'How does version control work for scenarios?', a: 'Every scenario run creates a version snapshot. You can compare versions side-by-side, diff parameter changes, and roll back to any previous version.' },
  { q: 'Can processes be assigned to specific users or roles?', a: 'Yes. Each workflow assignment supports role-based access control. Assign approval gates to specific users or groups with configurable thresholds.' },
]

function Copy(props: React.SVGProps<SVGSVGElement>) {
  return <FileText {...props} />
}

export default function ProcessWorkflowPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <Workflow className="w-4 h-4" />
              Process & Workflow Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Process Builder &{' '}
              <span className="gradient-text">Workflow Engine</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              26 process types, a visual DAG builder, simulation mode, and full version control —
              design, execute, and audit every financial process from a single engine.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">What It Does</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Automated Process Orchestration</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  The workflow engine takes financial processes from draft to completion through a configurable
                  DAG-based pipeline. Each node performs a specific calculation or validation, with automatic
                  dependency resolution, simulation, and full audit trail.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['26 built-in process types', 'Visual DAG workflow builder', 'Simulation mode for dry-runs', 'Complete version control and rollback'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Finance Teams & Process Owners</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Financial controllers managing complex close processes',
                    'Consolidation teams automating multi-entity workflows',
                    'Process owners designing reusable calculation templates',
                    'Auditors requiring traceable process execution logs',
                    'CFOs needing real-time visibility into process status'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">26 Process Types</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Grouped by function — from core P&L attribution to custom calculations and governance alerts.
          </p>
          <div className="space-y-8">
            {processCategories.map((cat, ci) => (
              <AnimatedSection key={cat.name} delay={ci * 0.06}>
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-sea-400" />
                    {cat.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {cat.items.map((item) => (
                      <div key={item.key} className="glass-light rounded-xl px-4 py-3 flex items-start gap-3">
                        <item.icon className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-white">{item.label}</div>
                          <div className="text-xs text-gray-400 leading-relaxed">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Workflow Builder</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Canvas-based visual DAG builder — drag nodes, connect dependencies, configure parameters, and run.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
              {workflowNodes.map((node) => (
                <div key={node.id} className={`rounded-xl p-3 text-center bg-gradient-to-br ${node.color} border border-white/5`}>
                  <div className="text-[10px] text-gray-500 mb-1">Node {node.id}</div>
                  <div className="text-xs font-semibold text-white">{node.name}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-4">Builder Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'Visual Canvas', desc: 'Drag-and-drop node placement with zoom, pan, and snap-to-grid. Connect nodes with dependency arrows.', icon: GitBranch },
                  { name: 'Simulation Mode', desc: 'Run the full workflow in preview. Results visible but not posted. Validate before committing.', icon: Eye },
                  { name: 'Execution Engine', desc: 'Parallel processing of independent nodes. Automatic dependency resolution and error recovery.', icon: Cpu },
                ].map((cap) => (
                  <div key={cap.name} className="glass-light rounded-xl p-5">
                    <cap.icon className="w-5 h-5 text-sea-400 mb-2" />
                    <h4 className="text-sm font-bold text-white mb-1">{cap.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{cap.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Process Status Flow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every process instance moves through a defined status lifecycle — from draft to archived.
          </p>
          <div className="glass-card rounded-3xl p-8 overflow-x-auto">
            <div className="flex items-center gap-3 min-w-max pb-2">
              {statusFlow.map((s, i) => (
                <div key={s.key} className="flex items-center">
                  <div className="glass-light rounded-xl px-5 py-3 text-center min-w-[130px]">
                    <div className={`w-3 h-3 rounded-full ${s.color} mx-auto mb-2`} />
                    <div className="text-xs font-bold text-white">{s.label}</div>
                    <div className="text-[10px] text-gray-500 mt-1 leading-snug max-w-[120px]">{s.desc}</div>
                  </div>
                  {i < statusFlow.length - 1 && <ChevronRight className="w-4 h-4 text-sea-400 mx-1 flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Templates & Assignments</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Reusable process templates mapped to specific contexts — entities, periods, and currencies.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {templateFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <f.icon className="w-7 h-7 text-sea-400 mb-3" />
                  <h4 className="text-base font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            The workflow engine connects across the platform — consuming data and producing auditable outputs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((item, i) => (
              <AnimatedSection key={item.module} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                    <Database className="w-4 h-4 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{item.module}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-semibold text-white pr-4">{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-sea-400 transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-400 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card rounded-3xl p-10 glow-border text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Automated Workflows?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Design visual DAGs, simulate before committing, and version-control every process run —
              from journal entries to full consolidation pipelines.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </div>
  )
}
