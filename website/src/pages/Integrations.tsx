import { Link } from 'react-router-dom'
import {
  FileSpreadsheet, FileText, Database, Zap, Globe, Plug,
  ArrowRight, Brain, Shield, Server, Workflow, Bot,
  Terminal, Share2, BarChart3, PieChart, Cpu
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const Presentation = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>
)

const officeIntegrations = [
  {
    name: 'Excel Integration',
    icon: FileSpreadsheet,
    color: 'from-emerald-400 to-green-500',
    description: 'Office.js add-in and ExcelDNA .NET add-in for deep spreadsheet integration.',
    features: [
      { label: 'Live Edit Sessions', desc: 'Real-time data sync between Excel and backend' },
      { label: 'Import/Export', desc: 'Full workbook import with formatting preservation' },
      { label: 'Formula-based Export', desc: 'Custom UDF formulas for pulling live data' },
    ],
  },
  {
    name: 'Word Integration',
    icon: FileText,
    color: 'from-blue-400 to-cyan-500',
    description: '.NET Word add-in with custom ribbon for document generation and narrative reporting.',
    features: [
      { label: 'Document Generation', desc: 'Automated financial reports and disclosure notes' },
      { label: 'Ribbon UI', desc: 'Custom ribbon with data binding and refresh controls' },
      { label: 'Template Engine', desc: 'Dynamic templates with live data placeholders' },
    ],
  },
  {
    name: 'PowerPoint Integration',
    icon: Presentation,
    color: 'from-orange-400 to-amber-500',
    description: 'PowerPoint DNA add-in for automated report and presentation generation.',
    features: [
      { label: 'Report Generation', desc: 'Board-ready presentations with financial data' },
      { label: 'Slide Templates', desc: 'Custom templates with live data feeds' },
      { label: 'Auto-Update', desc: 'Slides refresh as source data changes' },
    ],
  },
]

const biIntegrations = [
  {
    name: 'Power BI',
    icon: BarChart3,
    color: 'from-yellow-400 to-amber-500',
    description: 'Native connector with OData APIs, token authentication, and automatic dataset refresh.',
    features: ['Token-based auth', 'Auto metadata discovery', 'Incremental refresh', 'Row-level security'],
  },
  {
    name: 'Qlik',
    icon: PieChart,
    color: 'from-green-400 to-emerald-500',
    description: 'REST Connector v2 integration with auto-generated load scripts and associative data model support.',
    features: ['Auto-generated QVS scripts', 'Associative model', 'Incremental loads', 'Data profiling'],
  },
  {
    name: 'OData',
    icon: Globe,
    color: 'from-purple-400 to-violet-500',
    description: 'External data exposure via OData endpoints for standard data feed consumption.',
    features: ['Standard OData v4', 'Filter & query support', 'Metadata documents', 'REST fallback'],
  },
]

const dataIntegrations = [
  {
    name: 'ETL Pipeline',
    icon: Workflow,
    color: 'from-cyan-400 to-blue-500',
    description: 'Data integration pipelines for importing external data from any source.',
    features: ['Extract-Transform-Load', 'Scheduling & monitoring', 'Error handling & retry', 'Data validation'],
  },
  {
    name: 'Connector Engine',
    icon: Plug,
    color: 'from-violet-400 to-purple-500',
    description: 'Universal connector for external data sources with pluggable adapter architecture.',
    features: ['Pluggable adapters', 'Custom data sources', 'Schema mapping', 'Rate limiting'],
  },
  {
    name: 'REST API',
    icon: Terminal,
    color: 'from-sea-400 to-teal-500',
    description: 'Full REST API for all modules with OpenAPI/Swagger documentation.',
    features: ['175+ endpoints', 'JWT authentication', 'OpenAPI/Swagger docs', 'Webhook support'],
  },
]

const aiProviders = [
  { name: 'OpenAI', desc: 'GPT-4o, GPT-4.1 models', icon: Brain },
  { name: 'Gemini', desc: 'Google Gemini Pro', icon: Globe },
  { name: 'NVIDIA', desc: 'NVIDIA NIM models', icon: Cpu },
  { name: 'OpenRouter', desc: 'Multi-model gateway', icon: Share2 },
  { name: 'Claude', desc: 'Anthropic Claude', icon: Bot },
  { name: 'Kimi', desc: 'Moonshot Kimi', icon: Zap },
]

const infrastructure = [
  {
    name: 'Docker',
    icon: Server,
    description: 'Full stack containerized deployment with Docker Compose',
  },
  {
    name: 'Redis',
    icon: Database,
    description: 'Caching, session store, and rate limiting',
  },
  {
    name: 'OnlyOffice',
    icon: FileText,
    description: 'Document editing collaboration integrated in OS Desktop Finder',
  },
  {
    name: 'Tailscale',
    icon: Shield,
    description: 'Optional public HTTPS tunnel for secure remote access',
  },
]

export default function Integrations() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Integrations</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Connect <span className="gradient-text">Everything</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A seamless integration ecosystem that bridges Office tools, BI platforms,
            AI providers, and enterprise infrastructure into one unified platform.
          </p>
        </AnimatedSection>
        {/* Office Suite */}        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Office Suite</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Deep Microsoft Office integration with native add-ins for Excel, Word, and PowerPoint.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officeIntegrations.map((tool, i) => (
              <AnimatedSection key={tool.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-5`}>
                    <tool.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-sm text-gray-400 mb-5 leading-relaxed">{tool.description}</p>
                  <div className="space-y-3 mt-auto">
                    {tool.features.map((f) => (
                      <div key={f.label} className="flex items-start gap-3">
                        <Zap className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-sm font-medium text-white">{f.label}</span>
                          <span className="text-sm text-gray-400 ml-1.5">— {f.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        {/* Business Intelligence */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Business Intelligence</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Push financial data directly to your BI tools. No ETL pipeline needed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {biIntegrations.map((tool, i) => (
              <AnimatedSection key={tool.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-5`}>
                    <tool.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-sm text-gray-400 mb-5 leading-relaxed">{tool.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {tool.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        {/* Data Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Data Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Universal data connectivity through pipelines, connectors, and APIs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dataIntegrations.map((tool, i) => (
              <AnimatedSection key={tool.name} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-7 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-5`}>
                    <tool.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-sm text-gray-400 mb-5 leading-relaxed">{tool.description}</p>
                  <div className="space-y-2 mt-auto">
                    {tool.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-sea-400 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        {/* AI Providers */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">AI Providers</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Multi-provider LLM support for AI-powered analysis, contract intelligence, and agentic workflows.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {aiProviders.map((provider, i) => (
              <AnimatedSection key={provider.name} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-5 text-center h-full flex flex-col items-center">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                    <provider.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white">{provider.name}</h4>
                  <p className="text-xs text-gray-400 mt-1">{provider.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        {/* Infrastructure */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Infrastructure</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            Production-ready infrastructure for deployment, performance, and collaboration.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {infrastructure.map((item, i) => (
              <AnimatedSection key={item.name} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 text-center h-full">
                  <div className="w-12 h-12 rounded-xl bg-sea-400/10 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-sea-400" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{item.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        {/* API-First */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sea-400 to-teal-500 flex items-center justify-center">
                <Terminal className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">API-First Architecture</h2>
                <p className="text-gray-400 text-sm">Every feature exposed via REST APIs with full documentation</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-base font-bold text-white mb-3">Complete REST API</h4>
                <p className="text-sm text-gray-400 mb-4">
                  175+ endpoints covering every module. Build custom integrations, automate workflows,
                  or connect to external systems.
                </p>
                <div className="space-y-2">
                  {['JWT token authentication', 'Rate limiting & throttling', 'Pagination & filtering', 'Webhook event notifications'].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <Zap className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-3">OpenAPI / Swagger</h4>
                <p className="text-sm text-gray-400 mb-4">
                  Auto-generated API documentation from backend routes. Try endpoints directly from the browser.
                </p>
                <div className="glass-light rounded-xl p-4 font-mono text-xs text-gray-300 leading-relaxed">
                  <span className="text-sea-400">GET</span>  /api/v1/leases{'\n'}
                  <span className="text-sea-400">GET</span>  /api/v1/leases/:id/journal{'\n'}
                  <span className="text-sea-400">POST</span> /api/v1/consolidation/run{'\n'}
                  <span className="text-sea-400">GET</span>  /api/v1/trial-balance{'\n'}
                  <span className="text-sea-400">GET</span>  /api/v1/statements
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Full OpenAPI 3.0 spec with interactive Try It Out panel
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
        {/* Multi-Database */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-3 text-center">Multi-Database Support</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
            PostgreSQL as primary, DuckDB for analytics — plus connectivity to multiple database engines.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: 'PostgreSQL', desc: 'Primary database' },
              { name: 'DuckDB', desc: 'Analytics OLAP' },
              { name: 'MariaDB', desc: 'Full compatibility' },
              { name: 'SQLite', desc: 'Embedded option' },
            ].map((db) => (
              <div key={db.name} className="glass-card rounded-xl p-4 text-center">
                <Database className="w-6 h-6 text-sea-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-white">{db.name}</h4>
                <p className="text-xs text-gray-400 mt-1">{db.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Integration?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Our API-first architecture supports any integration. Talk to our team about your specific needs.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
