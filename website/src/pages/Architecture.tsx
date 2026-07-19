import { motion } from 'framer-motion'
import {
  Shield, Lock, Database, Server, Globe, Cpu, Layers, Eye,
  ArrowRight, CheckCircle2, AlertTriangle, Key, Fingerprint,
  FileCheck, ShieldCheck, Network, HardDrive
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const architectureLayers = [
  {
    layer: 'Client Layer',
    tech: 'React 18 + TypeScript + Vite',
    color: 'from-blue-400 to-cyan-500',
    items: [
      '137+ page components with lazy loading',
      'Responsive design (desktop, tablet, mobile)',
      'Dark/light mode theming',
      'Framer Motion animations',
      'Zustand + Redux state management',
      'React Query for server state',
      'AG-Grid, Handsontable, Luckysheet (Excel-like)',
      'ReactFlow for process visualization',
    ],
  },
  {
    layer: 'API Gateway',
    tech: 'Nginx + FastAPI',
    color: 'from-sea-400 to-emerald-500',
    items: [
      '175+ RESTful API routers',
      'JWT authentication middleware',
      'Rate limiting & request validation',
      'CORS configuration (production-restricted)',
      'Security headers (HSTS, CSP, X-XSS, X-Frame)',
      'WebSocket support for real-time updates',
      'OpenAPI/Swagger auto-documentation',
      'Request/response logging',
    ],
  },
  {
    layer: 'Application Layer',
    tech: 'Python 3.8+ / FastAPI (Async)',
    color: 'from-violet-400 to-purple-500',
    items: [
      '57+ SQLAlchemy ORM models',
      '113+ service classes',
      'Async request handling',
      'Pydantic v2 validation',
      'Background task processing',
      'Alembic database migrations',
      'Multi-tenant context enforcement',
      'Plugin-style module architecture',
    ],
  },
  {
    layer: 'Data Layer',
    tech: 'PostgreSQL 15 + Redis 7',
    color: 'from-amber-400 to-orange-500',
    items: [
      'Database-per-tenant isolation',
      'Connection pooling (100 base + 50 overflow)',
      'JSONB for flexible schema',
      'Table partitioning for large datasets',
      'Redis session management & caching',
      'Redis pub/sub for real-time events',
      '10B+ row journal line support',
      'Automated backup & restore',
    ],
  },
  {
    layer: 'Infrastructure',
    tech: 'Docker + Docker Compose',
    color: 'from-pink-400 to-rose-500',
    items: [
      'Containerized microservices',
      'Nginx reverse proxy',
      'Tailscale VPN support',
      'Health checks & auto-restart',
      'Volume persistence',
      'Environment-based configuration',
      'CI/CD ready',
      'Kubernetes-compatible',
    ],
  },
]

const securityFeatures = [
  {
    icon: Key,
    title: 'Authentication',
    items: [
      'JWT tokens (HS256, 24-hour expiry)',
      'Token revocation & blacklisting',
      'Secure cookie configuration',
      'Login history tracking',
    ],
  },
  {
    icon: Fingerprint,
    title: 'Multi-Factor Auth',
    items: [
      'TOTP 2FA with QR code setup',
      'Backup codes (one-time use)',
      'WebAuthn/Passkey (passwordless)',
      'SSO via SAML/OAuth providers',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Access Control',
    items: [
      'Role-Based Access Control (RBAC)',
      'Page-level permission enforcement',
      'Company context enforcement',
      'Admin IP allowlisting',
      'Bootstrap admin guard',
      'Public signup guard',
    ],
  },
  {
    icon: FileCheck,
    title: 'Data Protection',
    items: [
      'Database-per-tenant isolation',
      'Parameterized SQL queries',
      'Upload filename sanitization',
      'Excel formula escaping',
      'Sensitive log masking',
      'CORS origin restriction',
    ],
  },
  {
    icon: Eye,
    title: 'Audit & Compliance',
    items: [
      'Comprehensive audit trail engine',
      'All sensitive operations logged',
      'Login & session tracking',
      'Data change history',
      'Export capabilities for auditors',
    ],
  },
  {
    icon: Network,
    title: 'Network Security',
    items: [
      'HSTS (HTTP Strict Transport)',
      'CSP (Content Security Policy)',
      'X-XSS-Protection headers',
      'X-Frame-Options (clickjacking prevention)',
      'Tailscale VPN for private access',
    ],
  },
]

const metrics = [
  { label: 'API Routers', value: '175+', icon: Globe },
  { label: 'ORM Models', value: '57+', icon: Database },
  { label: 'Service Classes', value: '113+', icon: Layers },
  { label: 'Page Components', value: '137+', icon: Cpu },
]

export default function Architecture() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Architecture & Security</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Built for
            <br />
            <span className="gradient-text">Enterprise Grade</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A modern, secure, and scalable architecture designed from the ground up for 
            professional finance teams handling mission-critical financial data.
          </p>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {metrics.map((m) => (
              <InteractiveTile key={m.label} className="glass-card rounded-xl p-5 text-center glow-border" glowColor="rgba(20, 184, 158, 0.15)">
                <m.icon className="w-6 h-6 text-sea-400 mx-auto mb-3" />
                <div className="text-2xl font-bold gradient-text">{m.value}</div>
                <div className="text-xs text-gray-400 mt-1">{m.label}</div>
              </InteractiveTile>
            ))}
          </div>
        </AnimatedSection>

        {/* Architecture Layers */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">System Architecture</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Five layers of carefully designed infrastructure, from client to data center.
            </p>
          </div>
          <div className="space-y-4">
            {architectureLayers.map((layer, i) => (
              <AnimatedSection key={layer.layer} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl overflow-hidden" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="flex flex-col lg:flex-row">
                    <div className={`w-full lg:w-64 p-6 bg-gradient-to-br ${layer.color} bg-opacity-10 flex flex-col justify-center`}>
                      <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Layer {i + 1}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{layer.layer}</h3>
                      <p className="text-sm text-white/70 mt-1">{layer.tech}</p>
                    </div>
                    <div className="flex-1 p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {layer.items.map((item) => (
                          <div key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Security */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Shield className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Security Architecture</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Multiple layers of defense protecting your financial data at every level.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((sf, i) => (
              <AnimatedSection key={sf.title} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center">
                      <sf.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{sf.title}</h3>
                  </div>
                  <div className="space-y-2">
                    {sf.items.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-sea-400 mt-2 flex-shrink-0" />
                        <span className="text-sm text-gray-400">{item}</span>
                      </div>
                    ))}
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Compliance & Standards */}
        <AnimatedSection className="mb-24">
          <InteractiveTile className="glass-card rounded-3xl p-10 sm:p-12" glowColor="rgba(20, 184, 158, 0.1)">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Professional-Grade Compliance
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Every financial calculation follows the exact IFRS/IAS standards. Our engines 
                  are built with the same rigor expected of "Big 4" audit tools — automated validation, 
                  complete audit trails, and deterministic results.
                </p>
                <div className="space-y-4">
                  {[
                    'Automated data validation rules at every data entry point',
                    'Complete audit trail for every financial transaction',
                    'Deterministic calculations — same input always produces same output',
                    'Period-end signoff workflow with approval chains',
                    'Diagnostic engine catches data quality issues before close',
                    'Disclosure note generation follows IFRS requirements exactly',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'SOX Compliance', desc: 'Full audit trail & access controls', pct: 100 },
                  { label: 'IFRS Standards', desc: '7 standards covered in depth', pct: 100 },
                  { label: 'Data Encryption', desc: 'At-rest and in-transit', pct: 100 },
                  { label: 'GDPR Ready', desc: 'Data isolation & right to erasure', pct: 95 },
                ].map((item) => (
                  <div key={item.label} className="glass-light rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-semibold text-white">{item.label}</span>
                        <span className="text-xs text-gray-500 ml-2">{item.desc}</span>
                      </div>
                      <span className="text-sm font-bold text-sea-400">{item.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sea-400 to-sea-600"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* Deployment */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Deployment Options</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Cloud (SaaS)',
                desc: 'Fully managed deployment. We handle infrastructure, updates, and maintenance. Zero DevOps burden.',
                features: ['Auto-scaling', 'Daily backups', '99.9% SLA', 'Global CDN'],
              },
              {
                title: 'Private Cloud',
                desc: 'Deployed in your cloud account (AWS, Azure, GCP). Full data sovereignty with managed support.',
                features: ['Your VPC', 'Custom domains', 'VPC peering', 'Compliance'],
              },
              {
                title: 'On-Premise',
                desc: 'Docker containers running on your infrastructure. Complete air-gap capability for the most sensitive environments.',
                features: ['Air-gap ready', 'Custom hardware', 'Full control', 'Offline capable'],
              },
            ].map((opt, i) => (
              <AnimatedSection key={opt.title} delay={i * 0.1}>
                <InteractiveTile className="glass-card rounded-2xl p-7 h-full text-center" glowColor="rgba(20, 184, 158, 0.12)">
                  <Server className="w-8 h-8 text-sea-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{opt.title}</h3>
                  <p className="text-sm text-gray-400 mb-5">{opt.desc}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {opt.features.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">
                        {f}
                      </span>
                    ))}
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Have Security Questions?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Our team can provide detailed security documentation, SOC 2 reports, and architecture deep-dives.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Security Team <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
