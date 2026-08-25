import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, ArrowRight, CheckCircle2, BarChart3, PieChart,
  TrendingUp, Activity, Building2, Layers, Globe, Users, Zap,
  Settings, ChevronRight, ChevronDown, Eye, Database, RefreshCw,
  LineChart, Monitor, Clock, Target, DollarSign, Briefcase,
  Shield, Search, FileText, Plus, PlayCircle
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const dashboardTypes = [
  { title: 'Financial Summary', desc: 'Revenue, expenses, profit margins, and cash flow across entities with period comparisons and trend analysis.', icon: DollarSign },
  { title: 'Consolidation Status', desc: 'Real-time dirty queue tracking, node execution progress, IC matching status, and validation results.', icon: Layers },
  { title: 'Company Overview', desc: 'High-level KPIs across the group: entity count, currency exposure, ownership percentages, and reporting deadlines.', icon: Building2 },
]

const keyMetrics = [
  { name: 'Revenue by Entity', icon: BarChart3 },
  { name: 'Expense Breakdown', icon: PieChart },
  { name: 'Cash Flow Trends', icon: TrendingUp },
  { name: 'Intercompany Balances', icon: RefreshCw },
  { name: 'FX Exposure', icon: Globe },
  { name: 'Consolidation Progress', icon: Activity },
  { name: 'Budget vs Actual', icon: Target },
  { name: 'NCI Impact', icon: Users },
]

const dashboardComponents = [
  { label: 'Consolidation Progress', value: '78%', status: 'running' },
  { label: 'Dirty Queue Items', value: '5 entities', status: 'warning' },
  { label: 'IC Pairs Matched', value: '847 / 850', status: 'warning' },
  { label: 'Total Revenue', value: '$12.4M', status: 'complete' },
  { label: 'Net Income', value: '$3.2M', status: 'complete' },
  { label: 'Currencies Active', value: '4', status: 'complete' },
]

const faqItems = [
  { q: 'Can I create custom dashboards?', a: 'Yes. Drag-and-drop widget builder with 50+ chart types. Save templates, share with teams, and schedule automated snapshots.' },
  { q: 'Are dashboards real-time?', a: 'Dashboards update automatically when underlying data changes. Consolidation dashboards reflect live run progress with sub-second refresh.' },
  { q: 'Can I drill down from charts?', a: 'Every chart supports click-through drilldown. From a revenue bar chart, click to see entity detail, then to trial balance, then to source journal entries.' },
  { q: 'What chart libraries are used?', a: 'Chart.js for standard charts, Recharts for React-native visualizations, and D3.js for advanced custom analytics and custom SVG rendering.' },
  { q: 'Can I export dashboard data?', a: 'Export any widget or entire dashboard to Excel, PDF, or PNG. Scheduled exports can be emailed to stakeholders automatically.' },
]

const integrations = [
  { module: 'Consolidation', desc: 'Live consolidation status, run history, dirty queue alerts, and elimination drilldowns displayed in real time.' },
  { module: 'Trial Balance', desc: 'Entity-level financial data feeds charts. Filter by entity, account, period, or currency for instant visual analysis.' },
  { module: 'Journals', desc: 'Journal entry volumes, pending approvals, and posting activity visualized on operational dashboards.' },
  { module: 'Fiscal Period', desc: 'Period status indicators, close deadlines, and fiscal calendar events integrated into overview dashboards.' },
]

export default function DashboardsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="mb-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-sea-400">
              <LayoutDashboard className="w-4 h-4" />
              Visual Analytics Module
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Financial{' '}
              <span className="gradient-text">Dashboards</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Real-time visual analytics with Chart.js, Recharts, and D3.js. Monitor consolidation progress,
              financial KPIs, and entity-level insights from a single pane of glass.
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
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Unified Financial Visualization</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Dashboards aggregate data from consolidation, trial balance, and journal modules into interactive visual
                  summaries. Track financial health across entities, monitor consolidation runs in real time, and build
                  custom views for every stakeholder.
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  {['Real-time consolidation status monitoring', 'Click-through drilldown to source transactions', '50+ chart types with drag-and-drop builder', 'Scheduled snapshots and automated email delivery'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Who It's For</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">CFOs, Controllers & Analysts</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Finance leaders needing real-time consolidated group views',
                    'Consolidation teams monitoring run progress and queues',
                    'Analysts building custom financial visualizations',
                    'Auditors requiring visual drilldown into elimination details',
                    'Management wanting scheduled KPI snapshots and alerts'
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
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Dashboard Types</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Pre-built dashboard templates for every financial use case, fully customizable to your reporting needs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {dashboardTypes.map((d, i) => (
              <AnimatedSection key={d.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <d.icon className="w-7 h-7 text-sea-400 mb-3" />
                  <h4 className="text-base font-bold text-white mb-2">{d.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{d.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Key Metrics</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Track the metrics that matter — from entity-level financials to group-wide consolidation status.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {keyMetrics.map((m) => (
                <div key={m.name} className="glass-light rounded-xl p-4 text-center hover:bg-sea-400/15 transition-colors">
                  <m.icon className="w-5 h-5 text-sea-400 mx-auto mb-2" />
                  <div className="text-xs font-semibold text-white">{m.name}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Consolidation Dashboard</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Real-time status monitoring for every consolidation run with dirty queue tracking and drilldown capabilities.
          </p>
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Live Monitoring</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-4">Run Progress & Queue Tracking</h3>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    'Dirty queue: entities needing reprocessing after data changes',
                    'Visual DAG progress with node status indicators',
                    'Drilldown from consolidated line to source transaction',
                    'Validation report warnings before final posting',
                    'Automated alerts on run completion or failure'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                {dashboardComponents.map((item) => (
                  <div key={item.label} className="glass-light rounded-xl px-5 py-3 flex items-center justify-between">
                    <span className="text-sm text-gray-400">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{item.value}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'complete' ? 'bg-emerald-400' :
                        item.status === 'running' ? 'bg-blue-400' : 'bg-amber-400'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Customization</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Build exactly the views your team needs with drag-and-drop widgets, custom filters, and saved templates.
          </p>
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'Drag & Drop Builder', desc: 'Assemble dashboards from 50+ widget types. Resize, reorder, and group visualizations intuitively.', icon: Plus },
                { title: 'Smart Filters', desc: 'Filter by entity, currency, period, account type, or custom tags. Filters persist across sessions.', icon: Search },
                { title: 'Scheduled Snapshots', desc: 'Auto-capture dashboard state daily, weekly, or monthly. Email PDF snapshots to stakeholders.', icon: Clock },
              ].map((f, i) => (
                <AnimatedSection key={f.title} delay={i * 0.08}>
                  <div className="glass-card rounded-2xl p-6 h-full">
                    <f.icon className="w-6 h-6 text-sea-400 mb-3" />
                    <h4 className="text-base font-bold text-white mb-2">{f.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Dashboards pull live data from every module, creating a unified view of your financial operations.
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Visualize Your Financials?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Build real-time dashboards from consolidation, trial balance, and journal data.
              Track KPIs, monitor runs, and share insights with your team.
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
