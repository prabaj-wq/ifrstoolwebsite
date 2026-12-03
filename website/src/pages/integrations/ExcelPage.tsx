import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileSpreadsheet, ArrowRight, CheckCircle2, ChevronRight, Shield,
  Lock, Zap, Download, Upload, RefreshCw, Globe, Settings,
  Clock, Layers, Database, PlayCircle, Eye, BarChart3, BookOpen,
  MousePointerClick, ArrowDownToLine, ArrowUpFromLine
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const addins = [
  {
    name: 'Office.js Excel Add-in',
    subtitle: 'Web + Desktop',
    desc: 'Task pane for Excel Online and Desktop. Custom functions (IFRSTOOL.GET, IFRS16, GET.IC, GET.HIERARCHY, REPORT.GET), context selectors, formula builder, and report designer.',
    icon: Globe,
    color: 'from-emerald-400 to-emerald-600',
    features: [
      'Custom Excel functions as UDFs',
      'Works in Excel Online and Desktop',
      'Task pane with login, context, formula builder',
      'No installation required for web',
    ],
  },
  {
    name: 'ExcelDNA .NET Add-in',
    subtitle: 'Desktop Only',
    desc: 'High-performance .NET add-in with full Ribbon UI, 21 service files, 14+ WPF windows, keyboard shortcuts, AI task pane, and deep OS integration.',
    icon: Settings,
    color: 'from-blue-400 to-blue-600',
    features: [
      'Full custom Ribbon UI with tabs',
      'Keyboard shortcuts (Ctrl+Shift+T)',
      'AI task pane integrated',
      'Batch processing with auto-recalc',
    ],
  },
]

const udfFunctions = [
  { fn: '=IFRS16.GET()', params: '8 parameters', desc: 'Pull IFRS 16 lease data — ROU asset, liability, depreciation, interest' },
  { fn: '=IFRSTOOL.GET()', params: '8 parameters', desc: 'Pull any financial data — accounts, balances, periods, scenarios' },
  { fn: '=IFRSTOOL.GET.IC()', params: 'IC account', desc: 'Pull intercompany balances and eliminations' },
  { fn: '=IFRSTOOL.GET.OTHER()', params: 'Module data', desc: 'Pull data from non-standard modules' },
  { fn: '=IFRSTOOL.GET.NOTES()', params: 'Account / entity', desc: 'Pull financial notes and disclosure data' },
  { fn: '=IFRSTOOL.GET.HIERARCHY()', params: 'Hierarchy', desc: 'Pull hierarchical report data' },
  { fn: '=IFRSTOOL.REPORT.GET()', params: 'Report ID', desc: 'Pull Report Studio output' },
  { fn: '=IFRS.ENTITY()', params: 'None', desc: 'Returns currently selected entity' },
  { fn: '=IFRS.PERIOD()', params: 'None', desc: 'Returns currently selected period' },
  { fn: '=IFRS.YEAR()', params: 'None', desc: 'Returns currently selected fiscal year' },
  { fn: '=IFRS.SCENARIO()', params: 'None', desc: 'Returns currently selected scenario' },
]

const liveEditFeatures = [
  { title: 'Session Creation', desc: 'Create per-module sessions with Redis-backed state. Each session gets a unique token and configurable TTL.', icon: PlayCircle },
  { title: 'Column-Level Control', desc: 'Lock or unlock individual columns. Users can only modify authorized fields — enforced server-side.', icon: Lock },
  { title: 'Real-Time Save', desc: 'Changes detected via cell monitoring, validated against server rules, and persisted instantly.', icon: RefreshCw },
  { title: 'Change Detection', desc: 'ExcelLiveChangeTracker monitors cell modifications. Ctrl+S triggers save with validation feedback.', icon: Eye },
  { title: 'Dropdown Validation', desc: 'Cells with defined values get dropdown validation. Prevents invalid data entry at the source.', icon: CheckCircle2 },
  { title: 'Region-Specific Formatting', desc: 'Number formats, date formats, and currency symbols respect regional settings.', icon: Globe },
]

const drilldownFeatures = [
  'Double-click any formula to see the underlying data',
  'Creates detailed drilldown sheet with context info',
  'Shows component accounts and transaction entries',
  'KPI drilldowns with calculated variances',
  'Sticky notes for collaborative annotations',
  'Full audit trail from formula to source',
]

const reportTemplates = [
  'IFRS 16 Lease Liability Schedule',
  'IFRS 16 Right-of-Use Asset Schedule',
  'IFRS 16 Expense Recognition',
  'IFRS 16 Discount Rate Analysis',
  'IFRS 16 Lease Classification',
  'IFRS 16 Modification & Reassessment',
  'IFRS 16 Disclosure Data',
  'Financial Statements Export',
  'Consolidated Statements Export',
  'Trial Balance Export',
  'Report Studio Export',
  'Notes Export',
]

const ribbonGroups = [
  {
    name: 'Login',
    items: ['Login', 'Logout', 'Config', 'Update Suite'],
  },
  {
    name: 'Context',
    items: ['Fiscal Year', 'Period', 'Scenario', 'Process', 'Entity'],
  },
  {
    name: 'Data',
    items: ['Refresh All', 'Refresh Sheet', 'Load Axes Entities', 'Load Axes Accounts', 'Data Input', 'Edit in Excel', 'Refresh Data', 'Save (Ctrl+S)'],
  },
  {
    name: 'Reports',
    items: ['Insert TB', 'Insert IFRS16 Schedule', 'Lease Schedule Inserter', 'Summary Inserter', 'Insert Notes', 'Reports Navigator', 'Custom Report', 'Save/Load Template', 'Hierarchy Report', 'Advanced Designer', 'Tag Builder', 'Sticky Note'],
  },
  {
    name: 'Language',
    items: ['Language Mode', 'Edit Cell', 'Bulk Name Adder', 'Parse Inline Tags'],
  },
  {
    name: 'Functions',
    items: ['Move Sheets', 'AI Assistant', 'Help'],
  },
]

const workflows = [
  {
    title: 'IFRS 16 Lease Schedule',
    steps: ['Select Entity, Period, Scenario', 'Click "Insert IFRS16 Schedule"', 'Choose lease from selector', 'Schedule populates with formulas', 'Double-click any cell to drilldown', 'Save workbook as template'],
  },
  {
    title: 'Monthly Reporting Pack',
    steps: ['Open Excel, log in via add-in', 'Set context (FY, Period, Entity)', 'Insert Trial Balance', 'Insert IFRS 16 schedules', 'Run Report Studio export', 'Save to server for team'],
  },
  {
    title: 'Live Data Analysis',
    steps: ['Create Live Edit session for Data Input', 'Column permissions set by admin', 'Pull IFRS 16 data via UDF formulas', 'Analyze in familiar Excel environment', 'Changes sync back on Ctrl+S', 'Audit trail captures all edits'],
  },
]

const securityFeatures = [
  { label: 'Authentication', value: 'Bearer JWT with DPAPI encryption', status: 'complete' },
  { label: 'Session Tokens', value: 'Time-limited with configurable TTL', status: 'complete' },
  { label: 'Column Locking', value: 'Per-column permissions enforced server-side', status: 'complete' },
  { label: 'Redis State', value: 'Encrypted at rest, auto-expiring sessions', status: 'complete' },
  { label: 'Audit Trail', value: 'Full edit history with user attribution', status: 'complete' },
  { label: 'Data Validation', value: 'Server-side rules on every save', status: 'complete' },
]

const faqItems = [
  { q: 'What is the difference between Office.js and ExcelDNA?', a: 'Office.js is a web-based task pane that works in both Excel Online and Desktop. ExcelDNA is a .NET-based native add-in with higher performance, custom Ribbon UI, and deeper OS integration. Office.js requires no installation for web; ExcelDNA requires desktop installation but offers more features.' },
  { q: 'How do UDF functions work?', a: 'Custom functions like =IFRSTOOL.GET() and =IFRS16.GET() are registered as Excel UDFs. You type them like any formula, they call the backend API, cache results, and auto-recalculate when context changes. Batch processing handles large datasets efficiently.' },
  { q: 'Can I edit data directly in Excel?', a: 'Yes, through Live Edit Sessions. Each session is Redis-backed with a unique token. Changes are detected in real-time, validated server-side, and persisted. Column-level locking ensures users can only modify authorized fields.' },
  { q: 'How does drilldown work?', a: 'Double-click any formula cell. The add-in parses the formula, calls the backend API for detailed data, and creates a new sheet with context info, component accounts, transaction entries, and KPI drilldowns.' },
  { q: 'Which templates are available?', a: '12 templates for IFRS 16 schedules, financial statements, consolidated statements, trial balance, Report Studio output, and notes. Templates can be saved and loaded for reuse across periods.' },
  { q: 'Is data encrypted?', a: 'Yes. Auth tokens are stored using DPAPI encryption. Redis state is encrypted at rest. All API calls use HTTPS with TLS 1.2. Column-level permissions are enforced server-side regardless of client state.' },
]

export default function ExcelPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero - Two Column */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Office Integrations</span>
                <ChevronRight className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-emerald-400 uppercase tracking-wider">Excel</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
                Excel{' '}
                <span className="gradient-text">Integration</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Pull live financial data into Excel with custom UDF formulas, edit data in real-time
                sessions backed by Redis, drilldown into any number, and generate IFRS 16 lease
                schedules — all from within Excel.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/docs/office-integrations/excel" className="btn-secondary flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Documentation
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-sea-400" />
                At a Glance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '11', label: 'UDF Functions' },
                  { val: '2', label: 'Add-in Types' },
                  { val: '12', label: 'Export Templates' },
                  { val: '21', label: 'Service Files' },
                  { val: '14+', label: 'Ribbon Controls' },
                  { val: '100%', label: 'Column Control' },
                ].map((s) => (
                  <div key={s.label} className="text-center glass-light rounded-xl p-3">
                    <div className="text-xl font-bold gradient-text">{s.val}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* UDF Functions - Side by Side */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Custom Functions</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">11 UDF Formulas</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Type these formulas like any Excel function. They call the backend API,
                  cache results, and auto-recalculate when context changes.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Batch processing handles large datasets. Region-specific formatting
                  respects your locale settings. No manual data copying required.
                </p>
              </div>
              <div className="space-y-2">
                {udfFunctions.map((f) => (
                  <div key={f.fn} className="glass-light rounded-lg p-3 flex items-start gap-3">
                    <code className="text-emerald-400 text-xs font-mono whitespace-nowrap mt-0.5">{f.fn}</code>
                    <div className="min-w-0">
                      <span className="text-xs text-gray-500">{f.params}</span>
                      <p className="text-xs text-gray-300 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Add-ins */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Two Add-in Architectures</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Choose based on your environment — web-based for zero-install, .NET for maximum performance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addins.map((a, i) => (
              <AnimatedSection key={a.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <div className="flex items-center gap-4 mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center flex-shrink-0`}>
                      <a.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{a.name}</h3>
                      <span className="text-xs text-sea-400">{a.subtitle}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5">{a.desc}</p>
                  <div className="space-y-2">
                    {a.features.map((f) => (
                      <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Live Edit - Two Column */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Live Editing</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Real-Time Sessions</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Create per-module editing sessions with Redis-backed state. Changes sync in real-time
                  between Excel and the web app. Column-level locking prevents unauthorized edits.
                </p>
                <div className="space-y-2">
                  {liveEditFeatures.map((f) => (
                    <div key={f.title} className="flex items-start gap-3">
                      <f.icon className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0" />
                      <div>
                        <span className="text-sm font-medium text-white">{f.title}</span>
                        <span className="text-sm text-gray-400 ml-1.5">— {f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white">Session Architecture</h4>
                <div className="glass-light rounded-xl p-5 font-mono text-xs text-gray-300 leading-loose">
                  <span className="text-sea-400">POST</span> /api/v1/excel-live/create-session<br />
                  <span className="text-sea-400">GET</span>  /api/v1/excel-live/{'{session_id}'}/load<br />
                  <span className="text-sea-400">POST</span> /api/v1/excel-live/{'{session_id}'}/save<br />
                  <span className="text-sea-400">POST</span> /api/v1/excel-live/{'{session_id}'}/validate<br />
                  <span className="text-sea-400">POST</span> /api/v1/excel-live/{'{session_id}'}/refresh<br />
                </div>
                <div className="glass-light rounded-xl p-5 space-y-3">
                  {securityFeatures.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{item.label}</span>
                      <span className="text-white font-medium text-xs">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Drilldown - Two Column */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Drilldown</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Double-Click Drilldown</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Double-click any formula cell to see the underlying data. The add-in parses the formula,
                  calls the backend, and creates a detailed drilldown sheet.
                </p>
                <div className="space-y-2">
                  {drilldownFeatures.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <MousePointerClick className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Drilldown Flow</h4>
                <div className="space-y-3">
                  {['User double-clicks formula cell', 'Add-in parses formula parameters', 'Backend API called with full context', 'Detailed data returned', 'New sheet created with drilldown data', 'Context info, accounts, transactions displayed'].map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sea-400 font-mono text-xs font-bold">{i + 1}</span>
                      </div>
                      <span className="text-sm text-gray-300">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Ribbon UI */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Ribbon UI</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Full custom Ribbon with Login, Context, Data, Reports, Language, and Functions groups.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ribbonGroups.map((group, i) => (
              <AnimatedSection key={group.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <h4 className="text-sm font-bold text-white mb-3">{group.name}</h4>
                  <div className="space-y-1.5">
                    {group.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-sea-400/50 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Workflows */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Common Workflows</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Real-world scenarios that demonstrate the value of Excel integration.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflows.map((wf, i) => (
              <AnimatedSection key={wf.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <h4 className="text-base font-bold text-white mb-4">{wf.title}</h4>
                  <div className="space-y-3">
                    {wf.steps.map((step, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-sea-400 font-mono text-xs">{j + 1}</span>
                        </div>
                        <span className="text-sm text-gray-300">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Templates */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Templates</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">12 Export Templates</h2>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Pre-built templates for IFRS 16 schedules, financial statements, consolidated statements,
                  trial balance, Report Studio output, and notes. Save your own templates for reuse.
                </p>
              </div>
              <div className="space-y-2">
                {reportTemplates.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((faq, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-sea-400 transition-transform flex-shrink-0 ${activeFaq === i ? 'rotate-90' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Unique Differentiators */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">What Other Excel Add-ins Don't Do</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Most tools pull numbers into a cell. This goes deeper into close, control and downstream output.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Edit server data in Excel', desc: 'Live-edit sessions push validated changes back to the ledger; nothing else in finance lets analysts fix source data in-cell with column locking.' },
              { title: 'One-click drilldown to source', desc: 'Double-click any figure to open component accounts, transactions, variances and notes — with sticky-note annotations.' },
              { title: 'Auto-fed consolidation context', desc: 'Entity, period, scenario, process and fiscal year set once drive every formula and refresh.' },
              { title: 'IFRS-native schedules', desc: 'Insert IFRS 16 lease, trial-balance, hierarchy and report-studio output without rebuilding formulas.' },
              { title: 'Multilingual reporting', desc: 'Language mode, inline tags, bulk name adding and parsing keep labels correct across languages.' },
              { title: 'Reusable designer & templates', desc: 'Advanced report designer, hierarchy reports, saved templates and tag builder scale to recurring packs.' },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Closed-Cycle Impact */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="text-center mb-8">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Closed-Cycle Reduction</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">Excel inside the close, not beside it.</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                Pull live data, correct source records, recalc, and hand the same workbook to Word and
                PowerPoint. One refresh propagates a correction across the reporting pack.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'No re-keying', desc: 'Live UDFs and refresh replace manual exports and paste.' },
                { title: 'Source correction', desc: 'Live-edit sessions write validated changes back; downstream recalcs.' },
                { title: 'Reusable templates', desc: 'Save once; refresh each period without rebuilding formulas.' },
                { title: 'No stale pack', desc: 'Same source feeds Excel, Word and PowerPoint outputs.' },
              ].map((item) => (
                <div key={item.title} className="glass-light rounded-xl p-4">
                  <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Connect Excel?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Install the add-in for your environment. Office.js for web — no installation needed.
              ExcelDNA for desktop — full Ribbon UI and maximum performance.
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
