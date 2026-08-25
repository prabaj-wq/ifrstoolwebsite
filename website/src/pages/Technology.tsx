import { motion } from 'framer-motion'
import {
  Cpu, Database, Globe, Server, Layers, Zap, Shield, FileSpreadsheet,
  ArrowRight, CheckCircle2, Monitor, Smartphone, Box, Cloud, Lock,
  BarChart3, Workflow, Lock as LockIcon, Gauge, RefreshCw, HardDrive
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const backendFeatures = [
  { icon: Zap, title: 'Async Processing', desc: 'Non-blocking request handling for high throughput.' },
  { icon: Shield, title: 'Secure by Default', desc: 'JWT authentication, encrypted data, role-based access.' },
  { icon: Database, title: 'ORM with Migrations', desc: 'Schema versioning and automated database management.' },
  { icon: Layers, title: 'Task Queue', desc: 'Background job processing for heavy computations.' },
]

const frontendFeatures = [
  { icon: Cpu, title: 'TypeScript', desc: 'Static typing for reliability across 137+ components.' },
  { icon: Gauge, title: 'Code Splitting', desc: 'Lazy loading for instant page transitions.' },
  { icon: BarChart3, title: 'Rich Visualizations', desc: 'Interactive charts, data grids, and process diagrams.' },
  { icon: RefreshCw, title: 'State Management', desc: 'Multi-layer state with caching and synchronization.' },
]

const dataLayer = [
  {
    icon: Database,
    title: 'Primary Database',
    items: ['Multi-tenant isolation', 'JSONB flexible schema', 'Connection pooling', 'Automated migrations'],
  },
  {
    icon: HardDrive,
    title: 'Caching Layer',
    items: ['Session management', 'Real-time pub/sub', 'Rate limiting', 'Distributed locks'],
  },
  {
    icon: Lock,
    title: 'Data Protection',
    items: ['Encryption at rest', 'Encryption in transit', 'Tenant-level isolation', 'Audit logging'],
  },
]

const infrastructure = [
  { icon: Box, title: 'Containerized', desc: 'Nine isolated services with health checks and auto-restart.' },
  { icon: Cloud, title: 'Deployment Options', desc: 'Cloud SaaS, private cloud, or on-premise air-gap.' },
  { icon: Globe, title: 'Global Access', desc: 'Reverse proxy, VPN tunnel, and SSL termination.' },
  { icon: Server, title: 'Horizontal Scaling', desc: 'Load-balanced application tier with stateless workers.' },
]

const officeAddins = [
  { icon: FileSpreadsheet, title: 'Excel Add-in', desc: 'Live data sync, custom functions, task pane integration.', color: 'from-green-400 to-emerald-500' },
  { icon: FileSpreadsheet, title: 'Word Add-in', desc: 'Financial report generation and disclosure drafting.', color: 'from-blue-400 to-cyan-500' },
  { icon: FileSpreadsheet, title: 'PowerPoint Add-in', desc: 'Automated presentation from financial data.', color: 'from-amber-400 to-orange-500' },
]

const perfMetrics = [
  { label: 'Sub-200ms', desc: 'API response time (p95)' },
  { label: '99.9%', desc: 'Uptime SLA target' },
  { label: '10B+', desc: 'Max journal lines supported' },
  { label: '<2s', desc: 'Initial page load (cached)' },
]

export default function Technology() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Technology & Architecture</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Built for
            <br />
            <span className="gradient-text">Performance and Reliability</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A modern full-stack architecture engineered for professional finance teams
            handling mission-critical IFRS data at scale.
          </p>
        </AnimatedSection>

        {/* Architecture Diagram */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Layers className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Architecture Overview</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Four layers working in concert — from responsive UI to persistent data.
            </p>
          </div>
          <InteractiveTile className="glass-card rounded-2xl p-8" glowColor="rgba(20, 184, 158, 0.08)">
            <div className="flex flex-col items-center gap-0">
              {[
                { label: 'Frontend', sub: 'React · TypeScript · Vite', color: 'from-blue-400 to-cyan-500' },
                { label: 'API Gateway', sub: 'Nginx · SSL · Rate Limiting', color: 'from-sea-400 to-emerald-500' },
                { label: 'Backend', sub: 'Python · FastAPI · Async', color: 'from-violet-400 to-purple-500' },
                { label: 'Data Layer', sub: 'PostgreSQL · Redis', color: 'from-amber-400 to-orange-500' },
              ].map((layer, i) => (
                <div key={layer.label} className="w-full max-w-xl">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className={`bg-gradient-to-r ${layer.color} bg-opacity-10 rounded-xl p-5 text-center border border-white/5`}
                  >
                    <h3 className="text-lg font-bold text-white">{layer.label}</h3>
                    <p className="text-sm text-white/60 mt-1">{layer.sub}</p>
                  </motion.div>
                  {i < 3 && (
                    <div className="flex justify-center py-3">
                      <div className="w-px h-6 bg-gradient-to-b from-white/20 to-transparent" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* Backend */}
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">01</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-3">Backend Technology</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                A high-performance Python backend built for async request handling, complex financial
                calculations, and background task processing at enterprise scale.
              </p>
              <div className="space-y-4">
                {backendFeatures.map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-4 h-4 text-sea-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <AnimatedSection direction="right">
              <div className="glass-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-violet-400/20 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className="text-sm font-medium text-white">Request Pipeline</span>
                </div>
                {[
                  'Authentication & context injection',
                  'Input validation & sanitization',
                  'Business logic execution',
                  'Response serialization',
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 glass-light rounded-xl p-3">
                    <span className="text-xs font-bold text-sea-400 w-5">{i + 1}</span>
                    <span className="text-sm text-gray-300">{step}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>

        {/* Frontend */}
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <AnimatedSection direction="left">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center">
                    <Monitor className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-white">Frontend Stack</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Redux Toolkit', 'Zustand'].map((t) => (
                    <div key={t} className="glass-light rounded-lg px-3 py-2 text-center">
                      <span className="text-xs font-medium text-gray-300">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            <div>
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">02</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-3">Frontend Technology</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                A component-driven React application with rich data grids, interactive charts,
                and smooth animations across 137+ pages.
              </p>
              <div className="space-y-4">
                {frontendFeatures.map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-4 h-4 text-sea-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Data Layer */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Database className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Data Layer</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Enterprise-grade data infrastructure with multi-tenant isolation and caching.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dataLayer.map((section, i) => (
              <AnimatedSection key={section.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4">
                    <section.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4">{section.title}</h3>
                  <div className="space-y-2">
                    {section.items.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Infrastructure */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Server className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Infrastructure</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Containerized services with flexible deployment across cloud, private, and on-premise.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {infrastructure.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Office Integration */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <FileSpreadsheet className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Office Integration</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Native add-ins for Excel, Word, and PowerPoint with live data synchronization.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officeAddins.map((addin, i) => (
              <AnimatedSection key={addin.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${addin.color} bg-opacity-20 flex items-center justify-center mb-4`}>
                    <addin.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{addin.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{addin.desc}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Mobile & Desktop */}
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InteractiveTile className="glass-card rounded-2xl p-8" glowColor="rgba(20, 184, 158, 0.08)">
              <Smartphone className="w-8 h-8 text-sea-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Mobile Experience</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Progressive Web App with offline capability, responsive layouts, and
                native-feeling interactions on any device.
              </p>
              <div className="flex flex-wrap gap-2">
                {['PWA', 'Service Worker', 'Responsive', 'Touch Optimized'].map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">
                    {tag}
                  </span>
                ))}
              </div>
            </InteractiveTile>
            <InteractiveTile className="glass-card rounded-2xl p-8" glowColor="rgba(20, 184, 158, 0.08)">
              <Monitor className="w-8 h-8 text-sea-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Desktop Application</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Native desktop build with system tray integration, global keyboard shortcuts,
                and automatic updates.
              </p>
              <div className="flex flex-wrap gap-2">
                {['System Tray', 'Auto-Update', 'Keyboard Shortcuts', 'Offline'].map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">
                    {tag}
                  </span>
                ))}
              </div>
            </InteractiveTile>
          </div>
        </AnimatedSection>

        {/* Performance */}
        <AnimatedSection className="mb-24">
          <InteractiveTile className="glass-card rounded-3xl p-10 sm:p-12" glowColor="rgba(20, 184, 158, 0.1)">
            <div className="text-center mb-10">
              <Gauge className="w-10 h-10 text-sea-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white">Performance by Design</h2>
              <p className="text-gray-400 mt-2 max-w-xl mx-auto">
                Optimized at every layer — from smart caching to efficient data processing.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {perfMetrics.map((m) => (
                <div key={m.label} className="glass-light rounded-xl p-5 text-center">
                  <div className="text-2xl font-bold gradient-text">{m.label}</div>
                  <div className="text-xs text-gray-400 mt-1">{m.desc}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                { title: 'Smart Caching', desc: 'Multi-tier caching with automatic invalidation.' },
                { title: 'Connection Pooling', desc: 'Optimized database connections with overflow handling.' },
                { title: 'Background Processing', desc: 'Heavy tasks offloaded to async workers.' },
              ].map((item) => (
                <div key={item.title} className="glass-light rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to See It in Action?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Our team can walk you through the architecture, security model, and deployment options.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Schedule a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
