import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Presentation, ArrowRight, CheckCircle2, ChevronRight,
  Zap, RefreshCw, Globe, Layers, BookOpen, Table,
  BarChart3, Shapes, Save, FolderOpen, Tag, Wrench, Eye
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const PresentationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>
)

const capabilities = [
  {
    name: 'Insert Report Tables',
    desc: 'Pull financial data from the backend and insert formatted tables directly into slides. Tables maintain data bindings for refresh.',
    icon: Table,
  },
  {
    name: 'Data-Linked Charts',
    desc: 'Insert charts that pull data from Excel sources. OxyPlot rendering with backend data for financial visualizations.',
    icon: BarChart3,
  },
  {
    name: 'Shape Tagging',
    desc: 'Tag any shape with dynamic data bindings. Ctrl+Shift+T tags selected text. Metadata stored in shape properties.',
    icon: Tag,
  },
  {
    name: 'Auto-Update Slides',
    desc: 'Refresh all shapes on a slide, all slides, or the entire presentation from the data source. One-click update.',
    icon: RefreshCw,
  },
  {
    name: 'Excel Source Linking',
    desc: 'Each tagged object links to an Excel source. Locate PowerPoint shapes in the source Excel workbook for traceability.',
    icon: Globe,
  },
  {
    name: 'Template Editor',
    desc: 'Edit text shape templates for recurring presentations. Reuse slide structures across reporting periods.',
    icon: Wrench,
  },
  {
    name: 'Save to Server',
    desc: 'Save .pptx files to the backend server or SharePoint. Version control with full presentation history.',
    icon: Save,
  },
  {
    name: 'Formula Auto-Update',
    desc: 'Inline formula tags auto-evaluate when Excel source values change. One-click refresh for all slides.',
    icon: RefreshCw,
  },
  {
    name: 'AI Assistant',
    desc: 'AI task pane integrated for contextual help. Ask about your data while building presentations.',
    icon: Zap,
  },
]

const workflowSteps = [
  { step: '1', label: 'Open PowerPoint, load the IFRS add-in', sublabel: 'Ribbon appears with all controls' },
  { step: '2', label: 'Insert tables, charts, or tag shapes', sublabel: 'Choose module, entity, period' },
  { step: '3', label: 'Link objects to Excel sources', sublabel: 'Data flows from backend → Excel → PPT' },
  { step: '4', label: 'Refresh all slides with one click', sublabel: 'Auto-update from latest data' },
  { step: '5', label: 'Save to server for team access', sublabel: 'Version controlled, audit trail' },
]

const objectTypes = [
  { name: 'Report Table', desc: 'Tabular data from any module — trial balance, IFRS 16 schedules, financial statements', source: 'Backend API' },
  { name: 'Chart Object', desc: 'Data-linked charts — financial visualizations with OxyPlot rendering', source: 'Backend + Excel' },
  { name: 'Cell Value', desc: 'Individual data points — key metrics, KPIs inserted as text boxes', source: 'Direct cell reference' },
  { name: 'Inline Tag', desc: 'Dynamic text within shapes — dates, amounts, entity names', source: 'Regex-parsed {{tag}}' },
  { name: 'Custom Object', desc: 'Named objects linked to specific data sources with update capabilities', source: 'User-defined binding' },
]

const ribbonGroups = [
  {
    name: 'General',
    items: ['Login', 'Logout', 'Servers', 'AI Assistant', 'Settings', 'Update Suite', 'Help'],
  },
  {
    name: 'Insert',
    items: ['Objects in Excel', 'Insert Cell', 'Create Object', 'Insert Pages', 'Tag Inline Text', 'Convert to Object', 'Insert Chart', 'Save Block', 'Insert Block'],
  },
  {
    name: 'Objects',
    items: ['Link to Excel', 'Object Slider', 'AutoMap', 'Bulk Tagger', 'Object Manager', 'Source Manager', 'Locate in Excel', 'Template Editor', 'Tag Header', 'Generate ToC'],
  },
  {
    name: 'Update',
    items: ['Update', 'Current Slide', 'All Slides'],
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

const engineFeatures = [
  'PptEngine — 7,400+ lines of shape management',
  'AXES_METADATA tagging for all objects',
  'AXES_EXCEL_SOURCE for Excel linkage',
  'AXES_CUSTOM_OBJECT for named objects',
  'AXES_INLINE_TAGS for text tagging',
  'Format snapshots for preservation',
  'Copy-paste normalization',
  'OneDrive/SharePoint path resolution',
  'Bulk source changes across all tagged objects',
]

const advancedTools = [
  'Block Library — reusable slide blocks',
  'Table of Contents Generator',
  'Auto-Map — automatic object mapping',
  'Bulk Tagger — tag many shapes at once',
  'Bulk Source Changer — repoint data sources',
  'Object Slider — adjust object properties',
  'Tag Header — header/footer tagging',
  'Insert Pages — add templated pages',
  'Chart Generator — data-linked charts',
  'Data Visualization window',
  'Template Editor — reusable templates',
  'Report Navigator — browse saved reports',
  'Remind Me — task reminders',
  'Export Audit — audit export to Excel/PDF',
  'Locate in Excel — find source cells',
  'Convert to Object — promote shapes',
  'Floating link/connect buttons',
  'Inline tag float window',
]

const faqItems = [
  { q: 'How does PowerPoint connect to data?', a: 'The PowerPoint add-in communicates with the backend via API and can also read data from Excel workbook sources via COM automation. Objects are tagged with metadata and linked to specific data sources for refresh.' },
  { q: 'Can I refresh all slides at once?', a: 'Yes. Click "Update All Slides" in the Ribbon. Every tagged object across all slides refreshes from its data source. You can also update a single slide or selected objects only.' },
  { q: 'What is shape tagging?', a: 'Select any shape and press Ctrl+Shift+T to tag it with a data binding. The shape gets AXES_METADATA properties storing the data source, entity, period, and other context. This enables automatic refresh.' },
  { q: 'Can I link PPT objects to Excel?', a: 'Yes. Each tagged object can reference an Excel workbook as its data source. The add-in reads from Excel via COM and updates the PowerPoint shape. "Locate in Excel" finds the source cell for any shape.' },
  { q: 'How does save to server work?', a: 'Click "Save to Server" in the Ribbon. The presentation is uploaded to backend storage with version control. Each save creates a new version. Team members can browse and open saved presentations.' },
]

export default function PowerPointPage() {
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
                <span className="text-sm font-medium text-orange-400 uppercase tracking-wider">PowerPoint</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
                PowerPoint{' '}
                <span className="gradient-text">Integration</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Build board-ready presentations with data-linked tables, charts, and tagged shapes.
                Auto-refresh all slides from Excel sources. Save to server with version control.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/docs/office-integrations/powerpoint" className="btn-secondary flex items-center gap-2">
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
                  { val: '5', label: 'Object Types' },
                  { val: '6', label: 'Ribbon Groups' },
                  { val: '1-click', label: 'All-Slides Refresh' },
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
            Everything you need for data-driven management presentations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((cap, i) => (
              <AnimatedSection key={cap.name} delay={i * 0.06}>
                <div className="glass-card rounded-xl p-5 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center mb-4">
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Five Data Binding Types</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Each object type serves a different presentation need. Tables for structured data,
                  charts for visualizations, cells for individual values, tags for inline text,
                  and custom objects for user-defined bindings.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  All objects are tagged with AXES metadata for full traceability.
                  Format snapshots preserve visual styling across refreshes.
                </p>
              </div>
              <div className="space-y-3">
                {objectTypes.map((obj) => (
                  <div key={obj.name} className="glass-light rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-white">{obj.name}</h4>
                      <span className="text-xs text-orange-400">{obj.source}</span>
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
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Presentation Workflow</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            From data to board-ready presentation in five steps.
          </p>
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="space-y-4">
              {workflowSteps.map((item) => (
                <div key={item.step} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-400/10 border border-orange-400/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400 font-mono text-sm font-bold">{item.step}</span>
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

        {/* PptEngine */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Engine</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">PptEngine Core</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  The PowerPoint engine is a 7,400+ line C# service that manages all shape operations:
                  tagging, insertion, update, format snapshots, and Excel source linking.
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Supports OneDrive and SharePoint path resolution, copy-paste normalization,
                  and bulk source changes across all tagged objects.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Key Capabilities</h4>
                <div className="space-y-2">
                  {engineFeatures.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      {f}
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
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400/50 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Advanced Tools */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Advanced Tools</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Additional ribbon tools for productivity, auditing, and template reuse.
          </p>
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {advancedTools.map((tool) => (
                <div key={tool} className="flex items-start gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                  {tool}
                </div>
              ))}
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
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">Board decks that can never be stale.</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm">
                Every chart, table and KPI is tagged to its source. Pull the final numbers after sign-off,
                refresh all slides once, and a versioned deck is ready — no manual screenshot updates.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'No re-keying', desc: 'Figures update in place; commentary stays untouched.' },
                { title: 'All-slides refresh', desc: 'One click refreshes every tagged object across the deck.' },
                { title: 'Format preserved', desc: 'Styling snapshots survive refreshes; tables re-fit automatically.' },
                { title: 'Review & audit', desc: 'Tag pending, reminders, audit export and versioned server save.' },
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Connect PowerPoint?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Install the PowerPoint add-in and start building data-linked presentations.
              Auto-refresh, template editor, and server save included.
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
