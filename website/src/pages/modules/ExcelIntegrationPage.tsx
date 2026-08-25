import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileSpreadsheet, ArrowRight, CheckCircle2, ChevronRight, Shield,
  Lock, Zap, Download, Upload, RefreshCw, Database, Globe,
  Clock, Key, Users, Settings, PlayCircle, Eye, Layers
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const addins = [
  { name: 'Office.js Excel Add-in', desc: 'Web-based task pane for IFRS 16 lease data. Insert schedules, run calculations, and validate data directly within Excel Online or Desktop.', icon: Globe, color: 'from-emerald-400 to-emerald-600' },
  { name: 'ExcelDNA .NET Add-in', desc: 'High-performance desktop add-in built on ExcelDNA. Includes models, services, and custom UI ribbon for deep integration with the lease engine.', icon: Settings, color: 'from-blue-400 to-blue-600' },
]

const sessionFeatures = [
  { title: 'Live Edit Sessions', desc: 'Create per-module sessions (data_input, journals, etc.) with Redis-backed state. Changes sync in real-time between Excel and the web app.', icon: PlayCircle },
  { title: 'Column-Level Control', desc: 'Lock or unlock individual columns. Set edit permissions per column so users can only modify authorized fields.', icon: Lock },
  { title: 'Real-Time Save', desc: 'Auto-save with validation on every edit. Auto-corrections applied instantly. No data loss between sessions.', icon: RefreshCw },
  { title: 'Session Tokens & TTL', desc: 'Time-limited session tokens with configurable TTL. Sessions expire automatically to prevent stale locks.', icon: Clock },
]

const moduleMetadata = [
  { name: 'Data Input', desc: 'Lease data entry with Excel-native feel. Import bulk payments, validate formulas, and push directly to the engine.', icon: Database },
  { name: 'Journals', desc: 'Create and edit journal entries in Excel. Template-based recurring entries with control group balancing.', icon: Layers },
]

const exportTypes = [
  { name: 'Formula-Based Export', desc: 'Excel export with live formulas referencing engine data. Values update when source data changes.', icon: FileSpreadsheet },
  { name: 'Value-Based Export', desc: 'Static snapshot export with calculated values. Ideal for archiving and audit submissions.', icon: Download },
  { name: 'Lease Payment Import', desc: 'Bulk import lease payment schedules from Excel. Automatic validation and error reporting on import.', icon: Upload },
]

const templates = [
  'IFRS 16 Lease Liability Schedule',
  'IFRS 16 Right-of-Use Asset Schedule',
  'IFRS 16 Expense Recognition',
  'IFRS 16 Discount Rate Analysis',
  'IFRS 16 Lease Classification',
  'IFRS 16 Modification & Reassessment',
  'IFRS 16 Disclosure Data',
  'Financial Statements Export',
  'Consolidated Statements Export',
  'Report Studio Export',
]

const securityFeatures = [
  { label: 'Session Tokens', value: 'JWT with TTL', status: 'complete' },
  { label: 'Column Locking', value: 'Per-Column Control', status: 'complete' },
  { label: 'Redis State', value: 'Encrypted at Rest', status: 'complete' },
  { label: 'Audit Trail', value: 'Full Edit History', status: 'complete' },
  { label: 'Data Validation', value: 'Server-Side Rules', status: 'complete' },
]

const faqItems = [
  { q: 'What is an Office.js Excel Add-in?', a: 'A web-based task pane that runs inside Excel Online or Desktop. It connects to the lease engine via API, allowing users to insert schedules, run calculations, and validate data without leaving Excel.' },
  { q: 'How does ExcelDNA differ from Office.js?', a: 'ExcelDNA is a .NET-based desktop add-in with higher performance, custom UI ribbons, and deeper OS integration. It runs natively in Excel Desktop with models, services, and UI components built into the solution.' },
  { q: 'How do Live Edit Sessions work?', a: 'Each module session is stored in Redis with a unique token. Changes are pushed to the server in real-time, validated, and saved. Column-level locking prevents unauthorized edits, and TTL ensures sessions expire cleanly.' },
  { q: 'Can I export formulas or just values?', a: 'Both. Formula-based exports create Excel files with live formulas referencing engine data. Value-based exports produce static snapshots with calculated results. Choose based on whether you need live updates or a fixed record.' },
  { q: 'Which modules support Excel integration?', a: 'Data Input and Journals modules have full Excel support for editing. Lease engine exports support IFRS 16 schedules, IAS 16 templates, financial statements, consolidated statements, and Report Studio output.' },
  { q: 'How are locked columns enforced?', a: 'Column locking is enforced server-side via session permissions. Even if a user bypasses the Excel UI restrictions, the API rejects changes to locked columns. All attempts are logged in the audit trail.' },
]

export default function ExcelIntegrationPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Excel Integration</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Excel
                <br />
                <span className="gradient-text">Integration</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Deep Excel integration with Office.js and ExcelDNA add-ins, live edit sessions backed
                by Redis, column-level locking, real-time validation, and comprehensive import/export
                for IFRS 16, IAS 16, financial statements, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-sea-400" />
                At a Glance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '2', label: 'Add-in Types' },
                  { val: '10+', label: 'Export Templates' },
                  { val: '7+', label: 'IAS 16 Templates' },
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

        {/* Overview */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Overview</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Native Excel Connectivity</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Connect your financial close process directly to Excel with add-ins built for both
                  web and desktop environments. The Office.js task pane brings IFRS 16 data into
                  Excel Online, while the ExcelDNA .NET add-in delivers high-performance desktop
                  integration with custom UI and models.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Live edit sessions enable real-time collaboration with Redis-backed state,
                  column-level permissions, and automatic validation. Export formula-based or
                  value-based workbooks, import lease payments, and access 7+ IAS 16 templates
                  — all from within Excel.
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Key Capabilities</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Built for Finance Teams</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Office.js task pane for web and desktop Excel',
                    'ExcelDNA .NET add-in with custom UI ribbon',
                    'Redis-backed live edit sessions with TTL',
                    'Column-level lock and editable permissions',
                    'Real-time save with server-side validation',
                    '10+ export templates across IFRS 16 and IAS 16',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Excel Add-ins */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Excel Add-ins</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Two add-in architectures for different environments — web-based Office.js and native ExcelDNA.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {addins.map((a, i) => (
              <AnimatedSection key={a.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 flex items-start gap-4 h-full">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${a.color} flex items-center justify-center flex-shrink-0`}>
                    <a.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{a.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{a.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Live Edit Sessions */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Live Edit Sessions</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Real-time editing with Redis-backed state, session tokens, and column-level permissions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {sessionFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{f.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Import/Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Import & Export</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Formula-based and value-based exports, plus bulk import for lease payments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {exportTypes.map((e, i) => (
              <AnimatedSection key={e.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center mx-auto mb-4">
                    <e.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{e.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{e.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Module Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Which modules support Excel editing and which templates are available for export.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-sea-400" />
                Editable Modules
              </h3>
              <div className="space-y-3">
                {moduleMetadata.map((m) => (
                  <div key={m.name} className="glass-light rounded-xl p-4 flex items-start gap-3">
                    <m.icon className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">{m.name}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Download className="w-5 h-5 text-sea-400" />
                Export Templates
              </h3>
              <div className="space-y-2">
                {templates.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Security */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Security</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Session & Column Security</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every live edit session is authenticated with time-limited JWT tokens. Column-level
                  permissions ensure users can only modify authorized fields. All state is stored in
                  Redis with encryption at rest, and every change is logged in the audit trail.
                </p>
                <ul className="space-y-2">
                  {['JWT session tokens with configurable TTL', 'Per-column lock and editable permissions', 'Server-side validation on every edit', 'Full audit trail with user attribution'].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {securityFeatures.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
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
                  <ChevronRight className={`w-4 h-4 text-sea-400 transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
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

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Connect Excel to Your Financial Close?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Integrate live edit sessions, column-level security, and comprehensive import/export
              with your lease engine — all from within Excel.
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
