import { Link } from 'react-router-dom'
import {
  FileSpreadsheet, ArrowRight, CheckCircle2, ChevronRight, Zap,
  BarChart3, Database, Brain, Globe, Shield, Layers, FileText,
  Settings, RefreshCw, GitBranch, Bell, Server, PieChart, Building2,
  Table, Terminal, Workflow
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const excelFormulas = [
  { formula: '=IFRS.GET("lease_id", "field_name")', desc: 'Fetch any IFRS 16 lease parameter — liability, ROU asset, depreciation, interest, journal amount', params: 'lease_id: Unique lease identifier\nfield_name: 500+ available fields (e.g., "lease_liability", "rou_asset", "monthly_depreciation", "interest_expense")' },
  { formula: '=IFRSTOOL.GET("module", "entity", "account", "period")', desc: 'Fetch financial data from any module — trial balance, consolidated figures, segment data', params: 'module: Consolidation/IFRS9/IFRS17\nentity: Entity code\naccount: Account code\nperiod: Fiscal period' },
  { formula: '=IFRS16.GET("contract_id", "schedule_type")', desc: 'Fetch complete lease schedules — depreciation schedule, liability schedule, combined schedule', params: 'contract_id: Lease contract ID\nschedule_type: "depreciation"|"liability"|"combined"|"journal"' },
  { formula: '=IFRS16.JOURNAL("entry_type", "date")', desc: 'Fetch journal entries for a specific lease — initial recognition, monthly, modification', params: 'entry_type: "initial"|"monthly"|"modification"|"derecognition"\ndate: Journal date' },
  { formula: '=IFRS16.SENSITIVITY("rate_change")', desc: 'Run sensitivity analysis on discount rate changes — shows impact on liability and P&L', params: 'rate_change: Basis points change (e.g., 100 for 1%)' },
]

const biTools = [
  { name: 'Power BI', desc: 'Native connector with OData APIs, token authentication, metadata discovery, automatic dataset refresh, and pagination support.', features: ['Token-based authentication', 'Auto metadata discovery', 'Incremental refresh', 'Row-level security'] },
  { name: 'Qlik Sense / Qlik Cloud', desc: 'REST Connector v2 integration with auto-generated load scripts (.qvs), associative data model support, and data profiling.', features: ['Auto-generated QVS scripts', 'Associative model', 'Incremental loads', 'Data profiling'] },
  { name: 'Query Space (Built-in)', desc: 'Visual query builder, native SQL editor, 12+ chart types, dashboard creation — all without writing code.', features: ['Drag-and-drop queries', 'Native SQL editor', '12+ chart types', 'Multi-database'] },
  { name: 'ModuleCore (Frappe Insights)', desc: 'Enterprise BI ported from Frappe with notebooks, folders, and data source management.', features: ['Notebook interface', 'Folder organization', 'Team permissions', 'Data source mgmt'] },
]

const databases = [
  { name: 'PostgreSQL', desc: 'Primary database, full feature support' },
  { name: 'MariaDB / MySQL', desc: 'Full compatibility' },
  { name: 'SQLite', desc: 'Lightweight, embedded option' },
  { name: 'DuckDB', desc: 'Analytics-optimized OLAP' },
  { name: 'Google BigQuery', desc: 'Cloud data warehouse' },
  { name: 'ClickHouse', desc: 'Real-time analytics' },
  { name: 'REST API', desc: 'Any HTTP JSON endpoint' },
]

export default function Integrations() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Integrations</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Connects With
            <br /><span className="gradient-text">Everything You Use</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From Excel formulas to enterprise BI tools, from Office add-ins to REST APIs — 
            All in One Company integrates deeply with your existing workflow.
          </p>
        </AnimatedSection>

        {/* Excel Add-in */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                <FileSpreadsheet className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">IFRS Pro Excel Add-in</h2>
                <p className="text-gray-400">Built-in Excel-DNA add-in with custom UDF formulas</p>
              </div>
            </div>
            <p className="text-gray-400 mb-8 max-w-2xl">
              Write Excel formulas that pull live data from your EPM platform. No copy-paste, no exports — 
              your spreadsheets update in real-time as data changes. Built on Excel-DNA for native performance.
            </p>
            <div className="space-y-4">
              {excelFormulas.map((f) => (
                <div key={f.formula} className="glass-light rounded-xl p-5">
                  <code className="text-sm font-mono text-sea-400 block mb-2">{f.formula}</code>
                  <p className="text-sm text-gray-300 mb-2">{f.desc}</p>
                  <p className="text-xs text-gray-500 whitespace-pre-line">{f.params}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Settings, name: 'Ribbon UI', desc: 'Custom Excel ribbon with login, refresh, and settings' },
                { icon: Layers, name: 'WebView2 TaskPane', desc: 'Embedded web panel for live data and charts inside Excel' },
                { icon: RefreshCw, name: 'Auto-Refresh', desc: 'Formulas recalculate when backend data updates' },
              ].map((f) => (
                <div key={f.name} className="glass-light rounded-xl p-4 text-center">
                  <f.icon className="w-5 h-5 text-sea-400 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-white mb-1">{f.name}</h4>
                  <p className="text-xs text-gray-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Office Add-ins */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Office Suite Integration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Microsoft Excel', desc: 'IFRS Pro add-in with UDF formulas (=IFRS.GET, =IFRS16.GET, =IFRSTOOL.GET), custom ribbon, WebView2 taskpane, report builder', color: 'from-emerald-400 to-green-500' },
              { name: 'Microsoft Word', desc: 'Word add-in for narrative reporting, disclosure note generation, and document template management with live data binding', color: 'from-blue-400 to-cyan-500' },
              { name: 'Microsoft PowerPoint', desc: 'PPT add-in for automated presentation generation, financial summary slides, and board reporting with live data feeds', color: 'from-orange-400 to-amber-500' },
            ].map((tool) => (
              <AnimatedSection key={tool.name}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-5`}>
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{tool.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* BI Tools */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Business Intelligence Connectors</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            Push financial data directly to your BI tools. No ETL pipeline needed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {biTools.map((tool) => (
              <AnimatedSection key={tool.name}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{tool.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tool.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">{f}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Query Space */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center">
                <Terminal className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Query Space & SQL Console</h2>
                <p className="text-gray-400 text-sm">Built-in BI workspace with visual query builder and SQL editor</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-base font-bold text-white mb-3">Visual Query Builder</h4>
                <p className="text-sm text-gray-400 mb-4">Drag-and-drop interface for building complex queries without SQL knowledge.</p>
                <ul className="space-y-2">
                  {['Table relationships auto-inferred', 'Filter, sort, aggregate controls', 'Subquery and join support', 'Query variables for dynamic reports', 'Execution caching and logging', 'Export to Excel, CSV, PDF'].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-3">SQL Console</h4>
                <p className="text-sm text-gray-400 mb-4">Full SQL editor with syntax highlighting for power users.</p>
                <div className="glass-light rounded-xl p-4 font-mono text-xs text-gray-300 leading-relaxed">
                  <span className="text-sea-400">SELECT</span> e.entity_name,{'\n'}
                  &nbsp;&nbsp;<span className="text-blue-400">SUM</span>(jl.debit) <span className="text-sea-400">AS</span> total_debit{'\n'}
                  <span className="text-sea-400">FROM</span> journal_lines jl{'\n'}
                  <span className="text-sea-400">JOIN</span> entities e <span className="text-sea-400">ON</span> jl.entity_id = e.id{'\n'}
                  <span className="text-sea-400">WHERE</span> jl.period = <span className="text-amber-400">'2026-01'</span>{'\n'}
                  <span className="text-sea-400">GROUP BY</span> e.entity_name{'\n'}
                  <span className="text-sea-400">ORDER BY</span> total_debit <span className="text-sea-400">DESC</span>;
                </div>
                <p className="text-xs text-gray-500 mt-3">Supports PostgreSQL, MariaDB, SQLite, DuckDB, BigQuery, and ClickHouse syntax</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Multi-Database */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Multi-Database Connectivity</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {databases.map((db) => (
              <div key={db.name} className="glass-card rounded-xl p-4 text-center">
                <Database className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-white">{db.name}</h4>
                <p className="text-xs text-gray-400 mt-1">{db.desc}</p>
              </div>
            ))}
            <div className="glass-card rounded-xl p-4 text-center border-dashed border-sea-400/30">
              <Settings className="w-6 h-6 text-sea-400 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-white">Custom</h4>
              <p className="text-xs text-gray-400 mt-1">Add any JDBC/REST source</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Report Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Report Generation & Export</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: FileSpreadsheet, name: 'Excel (.xlsx)', desc: 'Full workbook export with multiple sheets, formatting, and formulas' },
              { icon: FileText, name: 'PDF', desc: 'Formatted reports with charts, tables, and headers/footers' },
              { icon: Table, name: 'CSV', desc: 'Raw data export for further processing' },
              { icon: Layers, name: 'ZIP Package', desc: 'Multi-file export with folder structure preservation' },
            ].map((f) => (
              <div key={f.name} className="glass-card rounded-xl p-5 text-center">
                <f.icon className="w-8 h-8 text-sea-400 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-white mb-1">{f.name}</h4>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* API */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">175+ REST API Endpoints</h2>
            <p className="text-gray-400 mb-6 max-w-xl">
              Every feature in the platform is exposed via REST APIs. Build custom integrations, 
              automate workflows, or connect to external systems.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {[
                'Journal Entries', 'Consolidation', 'IFRS 16 Leases', 'Trial Balance',
                'Chart of Accounts', 'Entities', 'Financial Statements', 'Users & Roles',
                'Audit Trail', 'Reports', 'Dashboards', 'Settings',
              ].map((ep) => (
                <div key={ep} className="glass-light rounded-lg px-3 py-2 text-xs text-center text-gray-300 font-medium">
                  {ep}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">Full OpenAPI/Swagger documentation auto-generated from backend routes</p>
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Integration?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Our API layer supports any integration. Talk to our team about your specific needs.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">Contact Us <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
