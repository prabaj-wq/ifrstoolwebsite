import { motion } from 'framer-motion'
import {
  Shield, Lock, Key, Users, Eye, Server, FileCheck, AlertTriangle,
  CheckCircle2, ArrowRight, Fingerprint, Globe, Database, Layers,
  ShieldCheck, Network, HardDrive, Bell, Smartphone
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const authMethods = [
  {
    icon: Key,
    title: 'JWT Authentication',
    description: 'Global middleware on all API routes with token-based auth. HS256 signed tokens with configurable expiry and automatic refresh.',
  },
  {
    icon: Fingerprint,
    title: 'Two-Factor Auth (2FA)',
    description: 'TOTP-based setup with QR code generation, one-time backup codes, and enable/disable controls for additional login security.',
  },
  {
    icon: Smartphone,
    title: 'Passkeys & WebAuthn',
    description: 'Device verification and passkey registration for sub-users. Passwordless authentication using hardware-backed credentials.',
  },
  {
    icon: Globe,
    title: 'SSO / OAuth',
    description: 'Google and Microsoft OAuth integration with full redirect flow. Single sign-on for streamlined enterprise access.',
  },
]

const authzFeatures = [
  { title: 'Role-Based Access Control', description: 'Define roles with fine-grained permissions for pages, data, and actions.' },
  { title: 'Page Permissions', description: 'Control which pages and modules each role can access at the UI level.' },
  { title: 'Database Permissions', description: 'Row-level and schema-level access enforcement per role and company.' },
  { title: 'Sub-User Management', description: 'Multiple users under a single company account with individual permission scopes.' },
]

const isolationFeatures = [
  {
    icon: Database,
    title: 'Multi-Tenant Architecture',
    items: ['Database-per-tenant isolation', 'Per-company database schemas', 'Tenant context enforcement on all queries'],
  },
  {
    icon: Shield,
    title: 'IDOR Protection',
    items: ['Cross-tenant access prevention', 'Resource ownership validation', 'Automated tenant ID injection'],
  },
  {
    icon: Users,
    title: 'Company Isolation',
    items: ['Strict data boundary enforcement', 'Admin controls scoped per company', 'No cross-company data leakage'],
  },
]

const sessionFeatures = [
  { icon: HardDrive, title: 'Redis-Backed Sessions', detail: '8-hour TTL with configurable expiry policies' },
  { icon: Lock, title: 'Token Revocation', detail: 'Immediate invalidation of compromised tokens' },
  { icon: Bell, title: 'Login History', detail: 'IP address, device fingerprint, and timestamp tracking' },
  { icon: Smartphone, title: 'Device Binding', detail: 'Device ID tracking and enforcement for sub-users' },
]

const infrastructureFeatures = [
  { icon: Layers, title: 'Rate Limiting', description: 'Redis-backed sliding window: 100 req/min for normal endpoints, 10 req/min for authentication routes.' },
  { icon: Network, title: 'Security Headers', description: 'HSTS, Content Security Policy, X-Frame-Options, and X-XSS-Protection headers enforced in production.' },
  { icon: FileCheck, title: 'Path Traversal Protection', description: 'Virtual filesystem with permission controls. All file access routed through secure handlers.' },
  { icon: ShieldCheck, title: 'Input Validation', description: 'Server-side validation on all inputs using Pydantic. Formula safety and export safety checks.' },
]

const auditFeatures = [
  'Full audit trail across all modules and operations',
  'Login history with IP, device, and geolocation data',
  'Activity logging for every data modification',
  'Exportable audit reports for compliance review',
]

const securityLayers = [
  { label: 'Perimeter', items: ['Rate Limiting', 'Security Headers', 'CORS Policy'], color: 'from-blue-500 to-cyan-500' },
  { label: 'Authentication', items: ['JWT', '2FA/TOTP', 'Passkeys', 'SSO'], color: 'from-sea-400 to-emerald-500' },
  { label: 'Authorization', items: ['RBAC', 'Page Permissions', 'DB Permissions'], color: 'from-violet-400 to-purple-500' },
  { label: 'Data Layer', items: ['Tenant Isolation', 'IDOR Protection', 'Encryption'], color: 'from-amber-400 to-orange-500' },
  { label: 'Audit', items: ['Activity Logs', 'Login History', 'Compliance Reports'], color: 'from-pink-400 to-rose-500' },
]

export default function Security() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-sea-400 uppercase tracking-wider"
          >
            Platform Security
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Enterprise-Grade
            <br />
            <span className="gradient-text">Security</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Designed with enterprise security in mind, the platform implements multiple layers
            of defense to protect sensitive financial data at every level.
          </p>
        </AnimatedSection>

        {/* Authentication */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">01</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Authentication</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Multiple authentication methods for flexible, secure access.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {authMethods.map((m, i) => (
              <AnimatedSection key={m.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <m.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-2">{m.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Authorization */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">02</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Authorization</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Role-based access control with granular permission enforcement.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {authzFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <CheckCircle2 className="w-5 h-5 text-sea-400 mb-3" />
                  <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400">{f.description}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Data Isolation */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">03</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Data Isolation</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Multi-tenant architecture with strict company-level data boundaries.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {isolationFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center">
                      <f.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{f.title}</h3>
                  </div>
                  <div className="space-y-2">
                    {f.items.map((item) => (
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

        {/* Session Security */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">04</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Session Security</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Redis-backed session management with device tracking and revocation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sessionFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full text-center" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mx-auto mb-3">
                    <f.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-400">{f.detail}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Infrastructure Security */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">05</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Infrastructure Security</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Network-level protections and input validation across the stack.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {infrastructureFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Audit & Compliance */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">06</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Audit & Compliance</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Comprehensive activity logging designed for compliance readiness.</p>
          </div>
          <InteractiveTile className="glass-card rounded-2xl p-8" glowColor="rgba(20, 184, 158, 0.1)">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                {auditFeatures.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              <div className="glass-light rounded-xl p-6">
                <AlertTriangle className="w-6 h-6 text-amber-400 mb-3" />
                <h4 className="text-sm font-semibold text-white mb-2">Compliance Note</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  The platform is designed with enterprise security controls and audit capabilities.
                  Security controls include comprehensive logging, access enforcement, and data isolation
                  mechanisms aligned with industry best practices for financial data handling.
                </p>
              </div>
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* Security Architecture Diagram */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Shield className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Security Architecture</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">
              Five concentric layers of defense protecting financial data at every level.
            </p>
          </div>
          <div className="space-y-3">
            {securityLayers.map((layer, i) => (
              <AnimatedSection key={layer.label} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl overflow-hidden" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="flex flex-col sm:flex-row">
                    <div className={`w-full sm:w-48 p-5 bg-gradient-to-br ${layer.color} flex items-center justify-center`}>
                      <span className="text-sm font-bold text-white uppercase tracking-wider">{layer.label}</span>
                    </div>
                    <div className="flex-1 p-5 flex flex-wrap gap-3 items-center">
                      {layer.items.map((item) => (
                        <span key={item} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection>
          <InteractiveTile className="glass-card rounded-3xl p-12 text-center glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Security-First by Design</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Ready to see our security architecture in action? Request a demo or reach out
              to discuss your compliance requirements.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
