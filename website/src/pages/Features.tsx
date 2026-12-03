import { motion } from 'framer-motion'
import {
  Layers, FileText, BarChart3, Brain, Workflow, Database, Shield, Globe,
  TrendingUp, Settings, Users, Zap, Lock, GitBranch, Bell, FileSearch,
  PieChart, Calculator, BookOpen, Building2, Briefcase, Target, Cpu,
  CheckCircle2, ArrowRight, RefreshCw
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const featureCategories = [
  {
    title: 'IFRS Compliance & Standards',
    description: 'Full compliance across 7+ IFRS/IAS standards with deep domain-specific engines.',
    features: [
      { icon: FileText, name: 'IFRS 16 — Lease Accounting', details: '500+ parameters per lease, NPV calculations, modification accounting, impairment testing, FX translation, invoice reconciliation, scenario modeling, PDF analysis' },
      { icon: Shield, name: 'IFRS 17 — Insurance Contracts', details: 'Insurance contract accounting engine, CSM calculations, risk adjustment, loss component tracking' },
      { icon: BarChart3, name: 'IFRS 9 — Financial Instruments', details: 'Classification & measurement, ECL modeling, expected credit loss provisioning, hedge accounting' },
      { icon: BookOpen, name: 'IFRS 18 — Presentation & Disclosure', details: 'Financial statement presentation, disclosure note generation, narrative reporting' },
      { icon: Building2, name: 'IAS 16 — PP&E', details: 'Asset register, depreciation methods, impairment testing, component accounting' },
      { icon: TrendingUp, name: 'IAS 36 — Impairment', details: 'Recoverable amount calculation, value in use, fair value less costs of disposal, CGU testing' },
      { icon: Calculator, name: 'IAS 38 — Intangible Assets', details: 'Recognition, measurement, amortization, impairment of intangible assets' },
    ],
  },
  {
    title: 'Consolidation Engine',
    description: 'Multi-entity consolidation with complex ownership structures and automated eliminations.',
    features: [
      { icon: Layers, name: 'Multi-Entity Consolidation', details: 'Unlimited entities, consolidation areas, group hierarchies, automated rollforward calculations' },
      { icon: Globe, name: 'Currency Translation', details: '150+ currencies, configurable methods (closing rate, average rate, historical rate), FX gain/loss tracking' },
      { icon: GitBranch, name: 'Ownership Structure Register', details: '20+ event types, capital events, mergers, deconsolidation, financial investment elimination journals' },
      { icon: Users, name: 'NCI & Goodwill', details: 'Full Goodwill per IFRS 3, Non-Full Goodwill, NCI calculations, goodwill impairment testing' },
      { icon: Briefcase, name: 'IC Eliminations', details: 'Automated intercompany transaction elimination, profit-in-inventory, unrealized gains' },
      { icon: Target, name: 'Consolidation Workflow', details: 'Signoff workflow, diagnostics, validation rules, disclosure generation, deferred tax' },
    ],
  },
  {
    title: 'Business Intelligence & Analytics',
    description: 'Built-in BI tools with visual query builder and multi-database connectivity.',
    features: [
      { icon: BarChart3, name: 'Visual Query Builder', details: 'Drag-and-drop, no SQL needed, table relationships, filters, aggregations, subqueries' },
      { icon: Database, name: 'Multi-Database Support', details: 'PostgreSQL, MariaDB, SQLite, DuckDB, BigQuery, ClickHouse, REST API — connect anything' },
      { icon: PieChart, name: '12+ Chart Types', details: 'Bar, Line, Pie, Scatter, Table, Number, Area, Donut, Funnel, Trend, Mixed Axis, Pivot Table' },
      { icon: FileSearch, name: 'Native SQL Editor', details: 'Syntax highlighting, auto-complete, query variables, execution logs, caching' },
      { icon: Bell, name: 'Dashboard Builder', details: 'Drag-and-drop dashboards, folder organization, team sharing, real-time refresh' },
      { icon: Users, name: 'Teams & Permissions', details: 'Read/Write/Admin roles per query, chart, and dashboard — granular access control' },
    ],
  },
  {
    title: 'AI & Intelligence',
    description: 'AI-powered tools that augment your finance team\'s capabilities.',
    features: [
      { icon: Brain, name: 'Agentic AI System', details: 'AI agents with tool runtime, session memory, local planner, multi-provider support (Gemini, OpenRouter, NVIDIA)' },
      { icon: FileSearch, name: 'Contract AI Analyzer', details: 'AI-powered contract analysis, risk identification, key term extraction, compliance checking' },
      { icon: TrendingUp, name: 'Lease Intelligence', details: 'AI-powered lease insights, anomaly detection, optimization recommendations' },
      { icon: Zap, name: 'Smart Selector', details: 'AI-assisted entity and data selection for faster reporting and analysis' },
      { icon: Calculator, name: 'Formula Auto-Update (AI)', details: 'Inline and scalar formulas auto-evaluate when Excel values change; AI pane assists authoring and drilldown' },
    ],
  },
  {
    title: 'Process & Workflow Automation',
    description: 'Visual process designer and automated workflow management.',
    features: [
      { icon: Workflow, name: 'Visual Process Designer', details: 'ReactFlow node/edge editor, drag-and-drop process creation, conditional logic, parallel paths' },
      { icon: Settings, name: 'Financial Process Orchestration', details: 'Period-end close automation, task dependencies, approval chains, notifications' },
      { icon: GitBranch, name: 'ETL Pipeline', details: 'Extract-Transform-Load management, data source connectors, scheduling, monitoring' },
      { icon: Bell, name: 'Scheduler Engine', details: 'Cron-like job scheduling, automated reports, data refresh, maintenance tasks' },
    ],
  },
  {
    title: 'Integration & Connectivity',
    description: 'Connect with enterprise tools your team already uses.',
    features: [
      { icon: BarChart3, name: 'Power BI Integration', details: 'OData APIs, token authentication, metadata discovery, dataset management, pagination' },
      { icon: PieChart, name: 'Qlik Sense/Cloud', details: 'REST Connector v2, auto-generated load scripts, associative model, incremental loads' },
      { icon: FileText, name: 'Office Add-ins', details: 'ExcelDNA + Office.js Excel, Word .NET COM add-in, PowerPoint .NET COM add-in, inline tag formulas with auto-update, Office MCP agent automation' },
      { icon: Globe, name: 'OData & REST APIs', details: '175+ REST API endpoints, OData protocol support, standard data feed exposure' },
    ],
  },
  {
    title: 'Closed-Cycle Reduction & Reporting',
    description: 'The same numbers flow from ledger to board deck — no rebuilding, no re-keying.',
    features: [
      { icon: RefreshCw, name: 'One connected cycle', details: 'Capture, consolidate, adjust, report and certify on a single source of truth' },
      { icon: CheckCircle2, name: 'No manual re-keying', details: 'Excel, Word and PowerPoint read the same consolidated source; refresh in place' },
      { icon: Layers, name: 'Reusable templates', details: 'Save once; refresh every period without rebuilding structure or formulas' },
      { icon: Shield, name: 'Sign-off & disclosure', details: 'Digital sign-off, disclosure checklist and period lock before publication' },
      { icon: GitBranch, name: 'Full audit lineage', details: 'Every statement line traces to its elimination journal and source transaction' },
      { icon: Zap, name: 'No stale board pack', details: 'Pull final figures after sign-off; refresh all outputs once' },
    ],
  },
  {
    title: 'Security & Administration',
    description: 'Enterprise-grade security with multiple authentication methods.',
    features: [
      { icon: Lock, name: 'Multi-Factor Auth', details: 'JWT tokens, TOTP 2FA with QR codes & backup codes, WebAuthn/Passkey, SSO (SAML/OAuth)' },
      { icon: Shield, name: 'RBAC & Audit Trail', details: 'Role-based access control, page-level permissions, comprehensive audit logging, login history' },
      { icon: Users, name: 'Multi-Tenancy', details: 'Database-per-tenant isolation, company context enforcement, sub-user management' },
      { icon: Settings, name: 'Enterprise Controls', details: 'Admin IP allowlisting, CORS configuration, security headers, session management via Redis' },
    ],
  },
]

export default function Features() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-sea-400 uppercase tracking-wider"
          >
            Platform Features
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Every Feature Your
            <br />
            <span className="gradient-text">Finance Team Needs</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive EPM platform with 30+ modules covering IFRS compliance, consolidation,
            BI analytics, AI intelligence, and enterprise integrations.
          </p>
        </AnimatedSection>

        {/* Feature Categories */}
        <div className="space-y-24">
          {featureCategories.map((category, catIndex) => (
            <AnimatedSection key={category.title}>
              <div className="mb-10">
                <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">
                  0{catIndex + 1}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">{category.title}</h2>
                <p className="text-gray-400 text-lg max-w-2xl">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.features.map((feature, i) => (
                  <AnimatedSection key={feature.name} delay={i * 0.05}>
                    <InteractiveTile className="glass-card rounded-2xl p-6 h-full group" glowColor="rgba(20, 184, 158, 0.1)">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0 group-hover:bg-sea-400/20 transition-colors">
                          <feature.icon className="w-5 h-5 text-sea-400" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white mb-2">{feature.name}</h3>
                          <p className="text-sm text-gray-400 leading-relaxed">{feature.details}</p>
                        </div>
                      </div>
                    </InteractiveTile>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="mt-24">
          <InteractiveTile className="glass-card rounded-3xl p-12 text-center glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">See It In Action</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Experience how these features work together in a personalized demo.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Request a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
