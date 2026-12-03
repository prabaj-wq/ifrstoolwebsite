import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText, ArrowRight, CheckCircle2, ChevronRight, Shield,
  Zap, RefreshCw, Globe, Settings, Clock, Layers, BookOpen,
  Table, Type, Save, FolderOpen, Tag, ArrowDownRight, Wrench
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const capabilities = [
  {
    name: 'Insert Report Tables',
    desc: 'Pull financial data from the backend and insert formatted tables directly into Word documents. Tables maintain data bindings for later refresh.',
    icon: Table,
    status: 'available',
  },
  {
    name: 'Tag Text Inline',
    desc: 'Select any text in Word and tag it as a dynamic data binding. Ctrl+Shift+T opens the tag inserter. Data updates when source changes.',
    icon: Tag,
    status: 'available',
  },
  {
    name: 'Object Update from Excel',
    desc: 'All Word objects can be linked to Excel workbook sources. Click "Update" to pull latest data from the Excel file into Word tables and tags.',
    icon: RefreshCw,
    status: 'available',
  },
  {
    name: 'Bookmark Management',
    desc: 'Each inserted object gets a bookmark (IFRS_OBJ_*) with metadata stored in document variables. Full traceability from Word to source data.',
    icon: FolderOpen,
    status: 'available',
  },
  {
    name: 'Template Engine',
    desc: 'Save document templates with data placeholders. Reuse across periods — refresh data without rebuilding the document structure.',
    icon: Wrench,
    status: 'available',
  },
  {
    name: 'Save to Server',
    desc: 'Save .docx files to the backend server or SharePoint. Version control with full document history and collaborative access.',
    icon: Save,
    status: 'available',
  },
  {
    name: 'Open from Server',
    desc: 'Browse and open documents stored on the server. Access saved reports, templates, and versioned documents.',
    icon: FolderOpen,
    status: 'available',
  },
  {
    name: 'Formula Auto-Update',
    desc: 'Inline tags and math formulas auto-evaluate when linked Excel source values change.',
    icon: RefreshCw,
    status: 'available',
  },
  {
    name: 'AI Assistant',
    desc: 'AI task pane integrated into Word for contextual help. Ask questions about your financial data while writing reports.',
    icon: Zap,
    status: 'available',
  },
]

const workflowSteps = [
  { step: '1', label: 'Open Word, load the IFRS Word add-in', sublabel: 'Ribbon appears with all controls' },
  { step: '2', label: 'Select data source and insert table/tag', sublabel: 'Choose module, entity, period' },
  { step: '3', label: 'Write narrative around the data', sublabel: 'Commentary, analysis, disclosures' },
  { step: '4', label: 'Refresh data from Excel source', sublabel: 'Click Update — numbers update in place' },
  { step: '5', label: 'Save to server for team access', sublabel: 'Version controlled, audit trail' },
]

const objectTypes = [
  { name: 'Report Table', desc: 'Tabular data from any module — trial balance, IFRS 16 schedules, financial statements', binding: 'Excel range / server data' },
  { name: 'Cell Value', desc: 'Individual data points — key metrics, KPIs, single account balances', binding: 'Direct cell reference' },
  { name: 'Inline Tag', desc: 'Dynamic text within paragraphs — dates, amounts, entity names', binding: '{{tag}} syntax' },
  { name: 'Math Formula', desc: 'Calculated values within Word — sums, variances, ratios', binding: 'SUM / IF over tagged data' },
  { name: 'Chart', desc: 'Data-linked charts inserted from an Excel or server source', binding: 'Linked chart object' },
  { name: 'Reusable Block', desc: 'Saved content blocks reused across documents and periods', binding: 'Block library' },
]

const ribbonGroups = [
  {
    name: 'General',
    items: ['Login', 'Logout', 'Servers', 'AI Assistant', 'Settings', 'Update Suite'],
  },
  {
    name: 'Insert',
    items: ['Objects in Excel', 'Insert Cell', 'Create Object', 'Insert Pages', 'Tag Inline Text', 'Convert to Object', 'Insert Chart', 'Save Block', 'Insert Block'],
  },
  {
    name: 'Objects',
    items: ['Link to Excel', 'Object Slider', 'AutoMap', 'Bulk Tagger', 'Object Manager', 'Source Manager', 'Locate in Excel', 'Template Editor', 'Tag Header'],
  },
  {
    name: 'Update',
    items: ['Update', 'Current Page', 'All Pages', 'Auto Adjust', 'Apply Margins'],
  },
  {
    name: 'Audit',
    items: ['Tag Pending', 'Remind Me', 'Export Audit'],
  },
  {
    name: 'Collaboration',
    items: ['Save to Server', 'Open Reports'],
  },
]

const securityFeatures = [
  { label: 'Authentication', value: 'Bearer token via API client' },
  { label: 'Object Metadata', value: 'Stored in document variables' },
  { label: 'Source Tracing', value: 'Bookmark-based with metadata' },
  { label: 'Server Storage', value: 'Version-controlled with history' },
  { label: 'SharePoint', value: 'Optional integration' },
  { label: 'Audit Trail', value: 'Document-level change log' },
]

const faqItems = [
  { q: 'How does Word connect to the backend?', a: 'The Word add-in uses a .NET COM Ribbon with an API client that communicates with the backend via HTTP. It authenticates with Bearer tokens and can read data from both the backend directly and from Excel workbook sources via COM automation.' },
  { q: 'Can I link Word tables to Excel data?', a: 'Yes. Each Word object can be linked to an Excel workbook source. When you click "Update", the add-in reads the latest data from Excel and refreshes the Word table. This works with OneDrive and SharePoint paths as well.' },
  { q: 'What is inline tagging?', a: 'Select any text in Word and press Ctrl+Shift+T to tag it as a dynamic data binding. The tag syntax uses {{tag}} format. The add-in parses these tags and replaces them with live data from the backend or Excel source.' },
  { q: 'How does save to server work?', a: 'Click "Save to Server" in the Ribbon. The document is uploaded to the backend storage with version control. Each save creates a new version. Team members can browse and open saved documents from the server.' },
  { q: 'Can I create document templates?', a: 'Yes. Save a document with data placeholders and object bindings as a template. Next period, open the template, refresh data, and the entire document updates. Templates preserve formatting, structure, and data links.' },
]

export default function WordPage() {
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
                <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">Word</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
                Word{' '}
                <span className="gradient-text">Integration</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Build financial narrative reports with data-linked tables, inline tags, and
                Excel-sourced objects. Save to server, refresh data in place, and maintain
                version control across your reporting team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/docs/office-integrations/word" className="btn-secondary flex items-center gap-2">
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
                  { val: '9', label: 'Core Capabilities' },
                  { val: '6', label: 'Data Binding Types' },
                  { val: '6', label: 'Ribbon Groups' },
                  { val: '1-click', label: 'Refresh All Pages' },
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

        {/* Capabilities Grid */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Core Capabilities</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Everything you need for data-driven financial narrative reporting in Word.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((cap, i) => (
              <AnimatedSection key={cap.name} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mb-4">
                    <cap.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{cap.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{cap.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Object Types - Side by Side */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Object Types</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Six Data Binding Types</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Each object type serves a different reporting need. Tables for structured data,
                  cells for individual values, tags for inline text, and formulas for calculations.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  All objects are bookmark-managed with metadata stored in document variables.
                  Full traceability from Word to source data via the backend or Excel.
                </p>
              </div>
              <div className="space-y-3">
                {objectTypes.map((obj) => (
                  <div key={obj.name} className="glass-light rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-white">{obj.name}</h4>
                      <span className="text-xs text-sea-400">{obj.binding}</span>
                    </div>
                    <p className="text-xs text-gray-400">{obj.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Workflow */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Reporting Workflow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From data to delivered report in five steps.
          </p>
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="space-y-4">
              {workflowSteps.map((item) => (
                <div key={item.step} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sea-400 font-mono text-sm font-bold">{item.step}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.sublabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Ribbon UI */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Ribbon UI</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Full custom Ribbon with General, Insert, Objects, Update, Audit, and Collaboration groups.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ribbonGroups.map((group, i) => (
              <AnimatedSection key={group.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <h4 className="text-sm font-bold text-white mb-3">{group.name}</h4>
                  <div className="space-y-1.5">
                    {group.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400/50 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Security */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Security</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Data Protection</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every document is authenticated with Bearer tokens. Object metadata is stored
                  in document variables — not in plain text. Server storage uses version control
                  with full audit trail.
                </p>
              </div>
              <div className="glass-light rounded-2xl p-6 space-y-3">
                {securityFeatures.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{item.label}</span>
                    <span className="text-sm font-semibold text-white">{item.value}</span>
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

        {/* Closed-Cycle Impact */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="text-center mb-8">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Closed-Cycle Reduction</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">Write narrative once. Refresh numbers forever.</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                Tagged tables, cells and formulas update in place after each adjustment. Reusable templates
                and audit workflow mean a note written last period is reused and recertified — not rebuilt.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'No re-keying', desc: 'Disclosure figures pull from the same source as the statements.' },
                { title: 'Auto-resized tables', desc: 'Tables grow or shrink to match the source range; margins re-apply on every update.' },
                { title: 'Reusable notes', desc: 'Save blocks and templates; refresh data without rewriting structure.' },
                { title: 'Review trail', desc: 'Tag pending, reminders and audit export keep reviewers in the loop.' },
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Connect Word?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Install the Word add-in and start building data-linked financial reports.
              Bookmark-managed objects, server save, and version control included.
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
