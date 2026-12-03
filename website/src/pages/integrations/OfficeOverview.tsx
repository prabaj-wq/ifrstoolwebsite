import { Link } from 'react-router-dom'
import {
  FileSpreadsheet, FileText, Presentation, ArrowRight, Zap, RefreshCw,
  Shield, Clock, CheckCircle2, ArrowDownRight, Layers, BarChart3
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const officeApps = [
  {
    name: 'Excel',
    path: '/integrations/office/excel',
    icon: FileSpreadsheet,
    color: 'from-emerald-400 to-green-500',
    tagline: 'Financial analysis and live data workflows',
    description: 'Native add-ins for Excel Online and Desktop. UDF formulas, live edit sessions, drilldown, report templates, and bidirectional data sync.',
    capabilities: ['Custom UDF functions', 'Live edit sessions with column locking', 'Double-click drilldown', 'Advanced report designer', 'IFRS 16 lease schedules', 'Language & tag tooling'],
    addins: ['Office.js Task Pane', 'ExcelDNA .NET Ribbon'],
  },
  {
    name: 'Word',
    path: '/integrations/office/word',
    icon: FileText,
    color: 'from-blue-400 to-cyan-500',
    tagline: 'Document and report workflows',
    description: '.NET Word add-in with bookmark-based object management, inline tagging, Excel data linking, audit workflow, and server save/open for financial narrative reporting.',
    capabilities: ['Insert report tables & charts', 'Inline tag formulas', 'AutoMap & bulk tagging', 'Block library', 'Audit & collaboration', 'Server save & open'],
    addins: ['.NET COM Ribbon'],
  },
  {
    name: 'PowerPoint',
    path: '/integrations/office/powerpoint',
    icon: Presentation,
    color: 'from-orange-400 to-amber-500',
    tagline: 'Presentation and management reporting workflows',
    description: '.NET PowerPoint add-in for inserting data-linked tables, charts, and shapes. Auto-refresh slides from Excel sources, generate a table of contents, and save versioned decks.',
    capabilities: ['Insert report tables & charts', 'Shape & inline tagging', 'AutoMap & bulk tagging', 'Table of contents generator', 'Audit & collaboration', 'Versioned server save'],
    addins: ['.NET COM Ribbon'],
  },
]

const workflowSteps = [
  { icon: Layers, label: 'Application', sublabel: 'IFRS Tool data engine' },
  { icon: ArrowDownRight, label: 'Office Integrations', sublabel: 'Native add-ins connect' },
  { icon: Zap, label: 'Excel / Word / PPT', sublabel: 'Your familiar tools' },
  { icon: ArrowDownRight, label: 'User', sublabel: 'Review and refine' },
  { icon: BarChart3, label: 'Reports / Presentations', sublabel: 'Deliver to stakeholders' },
]

const benefits = [
  { icon: Clock, title: 'Less re-keying', description: 'Pull data directly into Office documents instead of manual copy/paste.' },
  { icon: RefreshCw, title: 'Consistent numbers', description: 'Same source of truth across Excel, Word, and PowerPoint.' },
  { icon: CheckCircle2, title: 'Fewer errors', description: 'Eliminate formula mistakes from manual data transfer.' },
  { icon: Shield, title: 'Auditability', description: 'Every data link is traceable back to the source module.' },
  { icon: Zap, title: 'Faster month-end', description: 'Refresh linked data instead of rebuilding reports each period.' },
  { icon: Layers, title: 'Reusable workflows', description: 'Templates and data links survive across reporting periods.' },
]

const comparisonData = [
  { capability: 'Custom UDF Functions', excel: true, word: false, powerpoint: false },
  { capability: 'Live Edit Sessions', excel: true, word: false, powerpoint: false },
  { capability: 'Drilldown on Double-Click', excel: true, word: false, powerpoint: false },
  { capability: 'Insert Report Tables', excel: true, word: true, powerpoint: true },
  { capability: 'Tag Text Inline', excel: false, word: true, powerpoint: true },
  { capability: 'Object Update from Source', excel: true, word: true, powerpoint: true },
  { capability: 'Save to Server', excel: true, word: true, powerpoint: true },
  { capability: 'AI Assistant', excel: true, word: true, powerpoint: true },
  { capability: 'Formula Auto-Update', excel: true, word: true, powerpoint: true },
  { capability: 'Template Save/Load', excel: true, word: true, powerpoint: true },
  { capability: 'Column-Level Locking', excel: true, word: false, powerpoint: false },
  { capability: 'Batch Data Loading', excel: true, word: false, powerpoint: false },
  { capability: 'Region-Specific Formatting', excel: true, word: false, powerpoint: false },
  { capability: 'SharePoint Integration', excel: false, word: true, powerpoint: true },
  { capability: 'Excel Source Linking', excel: false, word: true, powerpoint: true },
  { capability: 'Inline tag formulas (SUM/IF)', excel: false, word: true, powerpoint: true },
  { capability: 'AutoMap & Bulk Tagger', excel: false, word: true, powerpoint: true },
  { capability: 'Reusable block library', excel: false, word: true, powerpoint: true },
  { capability: 'Table of contents generator', excel: false, word: false, powerpoint: true },
  { capability: 'Audit & collaboration workflow', excel: false, word: true, powerpoint: true },
  { capability: 'Bulk table auto-fit & margins', excel: false, word: true, powerpoint: true },
  { capability: 'One-click Update Suite', excel: true, word: true, powerpoint: true },
]

export default function OfficeOverview() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Office Integrations</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Your Data, Where{' '}
            <span className="gradient-text">You Work</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Native add-ins for Excel, Word, and PowerPoint that connect your financial data
            directly to the tools your team already uses every day.
          </p>
        </AnimatedSection>

        {/* Three Office Cards */}
        <AnimatedSection className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officeApps.map((app, i) => (
              <AnimatedSection key={app.name} delay={i * 0.1}>
                <Link to={app.path} className="block glass-card rounded-2xl p-7 h-full group hover:border-sea-400/30 transition-all">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center mb-5`}>
                    <app.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-sea-400 transition-colors">{app.name}</h3>
                  <p className="text-sm text-sea-400 mb-3">{app.tagline}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5">{app.description}</p>
                  <div className="space-y-2 mb-5">
                    {app.capabilities.slice(0, 4).map((c) => (
                      <div key={c} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                        {c}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {app.addins.map((a) => (
                      <span key={a} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">
                        {a}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-sea-400 group-hover:text-[#0fa07e] transition-colors">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Workflow Flow */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">How It Works</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From data engine to delivered report in five steps.
          </p>
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {workflowSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 rounded-xl bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-sea-400" />
                    </div>
                    <span className="text-sm font-semibold text-white">{step.label}</span>
                    <span className="text-xs text-gray-500 text-center max-w-[120px]">{step.sublabel}</span>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-gray-600 flex-shrink-0 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Why It Matters */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Why It Matters</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Financial teams spend hours each month re-keying data between systems.
            Office integrations eliminate that entirely.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-6 h-full">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4">
                    <b.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{b.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{b.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Without vs With */}
        <AnimatedSection className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-8 border-red-500/20">
              <h3 className="text-lg font-bold text-red-400 mb-4">Without Office Integrations</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xs font-bold">1</span>
                  Export data from application
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xs font-bold">2</span>
                  Open Excel, paste data manually
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xs font-bold">3</span>
                  Format and apply formulas
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xs font-bold">4</span>
                  Copy into Word/PPT manually
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xs font-bold">5</span>
                  Repeat every period from scratch
                </div>
              </div>
              <p className="text-xs text-red-400/70 mt-4">Error-prone, time-consuming, no audit trail</p>
            </div>
            <div className="glass-card rounded-2xl p-8 border-emerald-500/20">
              <h3 className="text-lg font-bold text-emerald-400 mb-4">With Office Integrations</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold">1</span>
                  Open Excel/Word/PPT with add-in loaded
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold">2</span>
                  Click Refresh — data populates automatically
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold">3</span>
                  Review, annotate, and refine
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold">4</span>
                  Save to server for team access
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold">5</span>
                  Reuse templates next period — one click refresh
                </div>
              </div>
              <p className="text-xs text-emerald-400/70 mt-4">Consistent, auditable, reusable</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Comparison Table */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Capability Matrix</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            What each Office application supports across the IFRS Tool platform.
          </p>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left px-6 py-4 text-gray-400 font-medium">Capability</th>
                    <th className="text-center px-6 py-4 text-emerald-400 font-medium">Excel</th>
                    <th className="text-center px-6 py-4 text-blue-400 font-medium">Word</th>
                    <th className="text-center px-6 py-4 text-orange-400 font-medium">PowerPoint</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row) => (
                    <tr key={row.capability} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-3 text-gray-300">{row.capability}</td>
                      <td className="text-center px-6 py-3">
                        {row.excel ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <span className="text-gray-600">—</span>}
                      </td>
                      <td className="text-center px-6 py-3">
                        {row.word ? <CheckCircle2 className="w-4 h-4 text-blue-400 mx-auto" /> : <span className="text-gray-600">—</span>}
                      </td>
                      <td className="text-center px-6 py-3">
                        {row.powerpoint ? <CheckCircle2 className="w-4 h-4 text-orange-400 mx-auto" /> : <span className="text-gray-600">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        {/* Closed-Cycle Impact */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="text-center mb-8">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Closed-Cycle Reduction</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">The output layer of your shortened close</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                Every add-in reads the same consolidated source. When a number changes in the ledger,
                Excel recalculates, and Word and PowerPoint update in place — no second copy to maintain.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'No re-keying', desc: 'Numbers flow from the ledger into Office documents; nobody retypes totals.' },
                { title: 'One-click refresh', desc: 'Word pages, PowerPoint slides and Excel sheets update from the same source on demand.' },
                { title: 'No stale board pack', desc: 'Final figures are pulled after the last adjustment and sign-off, not before.' },
                { title: 'Auditable lineage', desc: 'Every Office object traces back to its source account, period and scenario.' },
              ].map((item) => (
                <div key={item.title} className="glass-light rounded-xl p-4">
                  <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Office MCP */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Agent Automation</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Office MCP — drive Office from AI agents</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  A secure Model Context Protocol server exposes Office automation to AI agents.
                  Tools launch apps, read and edit documents, and run controlled Python — so routine
                  pack-building can run unattended while a human reviews the result.
                </p>
                <ul className="space-y-2 text-sm text-gray-300">
                  {[
                    'Launch, focus, control and quit Office apps',
                    'Enumerate installed and running applications',
                    'Capture screenshots and download images',
                    'Run controlled Python over Office COM',
                    'Loopback-only daemon with per-start token; no CORS exposure',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {[
                  'Works with Claude Desktop, Cursor and other MCP clients',
                  'stdio transport plus optional loopback HTTP daemon',
                  'Combine with live data links so agents refresh real figures',
                  'Human-in-the-loop: agents propose, reviewers approve',
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Zap className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Connect Your Office Tools?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Start with Excel, Word, or PowerPoint — or deploy all three. Each add-in installs
              independently and works with your existing Office license.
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
