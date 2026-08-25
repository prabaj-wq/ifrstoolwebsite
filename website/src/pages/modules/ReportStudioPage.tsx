import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart3, ArrowRight, CheckCircle2, FileText, Layers, Users,
  GitBranch, Calculator, Database, Shield, Lock, Eye, Download,
  Share2, Clock, History, Zap, Target, BookOpen, TrendingUp,
  PieChart, Briefcase, Settings, RefreshCw, ChevronDown, ChevronRight,
  FileSpreadsheet, Monitor, Cloud, Search, PlayCircle, Grid3X3,
  Layers3, Waypoints, PenTool, Presentation
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const reportTypes = [
  { name: 'Financial Statements', desc: 'Balance sheet, income statement, cash flow, equity — fully formatted with comparatives.', icon: FileText },
  { name: 'Management Reports', desc: 'Custom KPIs, dashboards, and operational metrics for internal decision-making.', icon: BarChart3 },
  { name: 'Custom Reports', desc: 'Build any report from scratch with drag-and-drop cells, formulas, and data bindings.', icon: PenTool },
]

const builderFeatures = [
  { title: 'Visual Cell Editor', desc: 'Drag-and-drop cells onto a canvas. Resize, merge, and format with spreadsheet-like precision. Nest headers, footers, and grouping rows.', icon: Grid3X3 },
  { title: 'Data Binding', desc: 'Connect any cell to a data source — trial balances, consolidation outputs, KPIs, or custom queries. Bindings auto-refresh on data updates.', icon: Database },
  { title: 'Layout Templates', desc: 'Start from pre-built IFRS templates or save your own. Apply consistent formatting across report packs with theme and style inheritance.', icon: Layers3 },
  { title: 'Drilldown', desc: 'Every number is clickable. Drill from a summary line to underlying transactions, journal entries, or entity-level detail.', icon: Search },
]

const formulaExamples = [
  { cell: 'B5', formula: '=SUM(B2:B4)', desc: 'Sum of revenue lines across entities' },
  { cell: 'C10', formula: '=B10 / B5 * 100', desc: 'Gross margin percentage calculation' },
  { cell: 'D15', formula: '=IF(D14 > 0, D14 * 0.25, 0)', desc: 'Deferred tax at 25% on temporary differences' },
  { cell: 'E20', formula: '=LOOKUP("EBITDA", KPI_Table)', desc: 'Dynamic KPI lookup from semantic layer' },
]

const semanticFeatures = [
  { title: 'Account Hierarchies', desc: 'Define unlimited account groupings — by nature, function, segment, or any custom dimension. Hierarchies drive both row and column structures.', icon: Layers },
  { title: 'KPI Framework', desc: 'Build a centralized KPI library with formulas, thresholds, and targets. Reference KPIs in any report and they auto-calculate across periods.', icon: Target },
  { title: 'Report Definitions', desc: 'Reusable report blueprints that define structure, data sources, and formatting. Apply a definition to generate reports for any entity or period.', icon: BookOpen },
  { title: 'Dimensional Analysis', desc: 'Slice reports by entity, segment, department, region, or any custom dimension. Pivot between views without rebuilding the report.', icon: PieChart },
]

const versionFeatures = [
  { title: 'Auto-Versioning', desc: 'Every save creates a versioned snapshot. Compare versions side-by-side, see who changed what, and revert to any point in history.', icon: History },
  { title: 'Preview Mode', desc: 'Preview reports with live data before publishing. See exactly how the output will look — formulas resolved, charts rendered, pages paginated.', icon: Eye },
  { title: 'Restore & Rollback', desc: 'Instantly restore any previous version. Rollback changes without losing work — the original version is always preserved in the timeline.', icon: RefreshCw },
  { title: 'Approval Workflow', desc: 'Route reports through review and approval chains. Track who approved, when, and what changes were made since the last approval.', icon: CheckCircle2 },
]

const collabFeatures = [
  { title: 'Real-Time Sync', desc: 'Multiple users edit the same report simultaneously. Cursor positions, selections, and changes are synced in real-time via WebSocket connections.', icon: Share2 },
  { title: 'Presence Indicators', desc: 'See who else is in the report right now. Colored cursors and avatars show each collaborator\'s location and active cell.', icon: Users },
  { title: 'Conflict Resolution', desc: 'Last-write-wins with field-level granularity. Changes from different users merge automatically without overwriting each other\'s work.', icon: Shield },
  { title: 'Edit History', desc: 'Complete audit trail of every edit — who changed what, when, and from where. Filter by user, cell, or time range.', icon: Clock },
]

const exportFormats = [
  { name: 'Excel (.xlsx)', desc: 'Native Excel with formulas, formatting, charts, and named ranges. Conditional formatting and pivot tables preserved.', icon: FileSpreadsheet, ext: 'xlsx' },
  { name: 'PowerPoint', desc: 'Auto-generated slides with charts, tables, and commentary. Each section maps to a slide with consistent branding.', icon: Presentation, ext: 'pptx' },
  { name: 'PDF', desc: 'Print-ready PDF with page breaks, headers, footers, watermarks, and digital signatures for audit compliance.', icon: FileText, ext: 'pdf' },
]

const integrations = [
  { module: 'Trial Balance', desc: 'Live data feeds from the trial balance engine. Bind cells to account balances that auto-update on journal posting.' },
  { module: 'Consolidation', desc: 'Pull consolidated group figures directly into reports. Elimination details and NCI breakdowns available as drilldown layers.' },
  { module: 'Journals', desc: 'Report on journal entries, posting status, and approval workflows. Embed journal summaries directly in financial reports.' },
  { module: 'Fiscal Management', desc: 'Period-aware reporting. Reports know the current fiscal period, lock dates, and close status for accurate period labeling.' },
  { module: 'AI Assistant', desc: 'Natural language report generation. Describe what you need — "Create a quarterly revenue trend report" — and get a draft instantly.' },
  { module: 'Rollforward', desc: 'Embed rollforward data in reports. Asset movements, liability schedules, and reconciliation details flow directly into cells.' },
]

const faqItems = [
  { q: 'How many cells can a single report handle?', a: 'Reports support up to 100,000 cells with live data bindings. Formula recalculation stays under 2 seconds for most report sizes.' },
  { q: 'Can I share reports externally?', a: 'Yes. Export to Excel, PowerPoint, or PDF for external sharing. You can also generate read-only links with expiry dates for secure external access.' },
  { q: 'Does the formula engine support array formulas?', a: 'Yes. Full array formula support including dynamic arrays, spilling, FILTER, SORT, UNIQUE, and lambda functions for custom calculations.' },
  { q: 'How does version control handle large reports?', a: 'Version snapshots use delta compression — only changes between versions are stored. A 500-page report with 20 versions typically uses less than 50MB.' },
  { q: 'Can reports pull data from multiple companies?', a: 'Yes. Multi-company reports aggregate data across entities. Consolidated figures, entity-level breakdowns, and intercompany details are all available.' },
]

export default function ReportStudioPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <BarChart3 className="w-4 h-4" />
              Report Studio Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Report{' '}
              <span className="gradient-text">Studio</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Build, version, collaborate on, and export financial reports with a powerful visual editor,
              formula engine, semantic layer, and real-time team collaboration — all company-scoped and audit-ready.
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">End-to-End Report Lifecycle</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Report Studio handles every stage of the reporting lifecycle — from data binding and formula
                  calculation through collaborative editing, version control, and multi-format export. Reports
                  connect directly to your financial data with zero manual data entry.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Visual drag-and-drop report builder', 'Live data bindings with auto-refresh', 'Real-time collaborative editing', 'Full version history with restore'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Finance Teams & Controllers</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Financial controllers preparing board packs and statutory reports',
                    'Management accountants building KPI dashboards',
                    'Audit teams needing version-tracked, drilldown-enabled reports',
                    'CFOs requiring multi-format output for different audiences',
                    'Organizations replacing Excel-based reporting with auditable tools'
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Report Builder</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            A visual editor that combines spreadsheet precision with report design flexibility. Build any report layout without writing code.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {builderFeatures.map((f, i) => (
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Formula Engine</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Dynamic report cells powered by a full-featured formula engine. Reference account balances, KPIs, other cells, or custom functions.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Capabilities</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />SUM, AVERAGE, COUNT, MIN, MAX with cell ranges</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />IF, SWITCH, LOOKUP, INDEX/MATCH conditionals</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Dynamic array formulas (FILTER, SORT, UNIQUE)</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Period-aware functions (CURRENT_PERIOD, PRIOR, YTD)</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Currency conversion functions (FX_RATE, CONVERT)</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />KPI reference functions (KPI_VALUE, KPI_VARIANCE)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Example Formulas</h3>
                <div className="space-y-3">
                  {formulaExamples.map((ex) => (
                    <div key={ex.cell} className="glass-light rounded-lg p-3">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs text-sea-400 font-mono bg-sea-400/10 px-2 py-0.5 rounded">{ex.cell}</span>
                        <code className="text-xs text-white font-mono">{ex.formula}</code>
                      </div>
                      <p className="text-xs text-gray-400">{ex.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white mb-3">Snapshot System</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Every report save creates a point-in-time snapshot with frozen data. Snapshots are immutable — you can always
                retrieve exactly what the report looked like at any past date, even if the underlying data has since changed.
                Snapshots integrate with the version control timeline and support diff comparisons between any two points.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Semantic Reporting</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            A semantic layer that abstracts raw data into meaningful business concepts. Reports reference business terms, not database tables.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {semanticFeatures.map((f, i) => (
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Version Control</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Every change is tracked. Every version is preserved. Preview, compare, and restore with full auditability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {versionFeatures.map((f, i) => (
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Collaborative Editing</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Real-time collaboration powered by WebSocket sync. Multiple team members work on the same report simultaneously with zero conflicts.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {collabFeatures.map((f, i) => (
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Export & Delivery</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Publish reports in any format your audience needs. Excel for analysts, PowerPoint for boards, PDF for auditors.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {exportFormats.map((f, i) => (
              <AnimatedSection key={f.name} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full text-center">
                  <f.icon className="w-8 h-8 text-sea-400 mx-auto mb-3" />
                  <h4 className="text-base font-bold text-white mb-2">{f.name}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                  <span className="inline-block mt-3 text-xs text-sea-400 bg-sea-400/10 px-3 py-1 rounded-full">.{f.ext}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Report Refresh</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Live Data Updates</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Reports connected to live data sources refresh automatically when underlying data changes.
                  Journal postings, consolidation runs, and trial balance updates flow through to reports in real-time.
                </p>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Event-driven refresh on data changes — no manual re-run needed',
                    'Selective refresh: update specific cells or the entire report',
                    'Refresh queue with priority ordering for large report packs',
                    'Stale data detection with visual indicators on outdated cells',
                    'Rollforward integration for asset and liability movement reports'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Company Scoping</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Data Isolation</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Every report is scoped to a company. Users only see data they're authorized for.
                  Multi-company reports aggregate across authorized entities with per-entity access controls.
                </p>
                <div className="space-y-3">
                  {[
                    { label: 'Data Isolation', value: 'Per-Company', status: 'complete' },
                    { label: 'Access Control', value: 'Role-Based', status: 'complete' },
                    { label: 'Cross-Company', value: 'Authorized Only', status: 'complete' },
                    { label: 'Audit Trail', value: 'Full History', status: 'complete' },
                    { label: 'Export Security', value: 'Watermarked', status: 'complete' },
                  ].map((item) => (
                    <div key={item.label} className="glass-light rounded-xl px-5 py-3 flex items-center justify-between">
                      <span className="text-sm text-gray-400">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{item.value}</span>
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Report Studio connects to every module in the platform, pulling live data and pushing formatted output.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((item, i) => (
              <AnimatedSection key={item.module} delay={i * 0.06}>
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Reporting?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Build audit-ready reports with live data bindings, collaborate in real-time, and export to
              Excel, PowerPoint, or PDF — all from a single, version-controlled platform.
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