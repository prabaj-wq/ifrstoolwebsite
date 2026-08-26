import { Link } from 'react-router-dom'
import {
  Smartphone, QrCode, Shield, Wifi, Bell, BarChart3, FileText,
  ArrowRight, CheckCircle2, XCircle, Download, Globe, Lock,
  ScanLine, LayoutDashboard, BookOpen, Layers, ClipboardList,
  Settings, User, Home, HelpCircle, CreditCard, ChevronRight,
  MonitorSmartphone
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const mobileScreens = [
  { name: 'Login', desc: 'Passkey-enabled mobile login', icon: Lock, color: 'from-blue-400 to-cyan-500' },
  { name: 'Home', desc: 'Financial dashboard overview', icon: Home, color: 'from-sea-400 to-teal-500' },
  { name: 'More Menu', desc: 'Quick access to all modules', icon: LayoutDashboard, color: 'from-violet-400 to-purple-500' },
  { name: 'QR Scanner', desc: 'Scan asset QR codes for lookup', icon: ScanLine, color: 'from-emerald-400 to-green-500' },
  { name: 'Help', desc: 'In-app help and documentation', icon: HelpCircle, color: 'from-amber-400 to-orange-500' },
  { name: 'Settings', desc: 'App preferences and config', icon: Settings, color: 'from-gray-400 to-slate-500' },
  { name: 'Authenticate', desc: 'MFA and passkey setup', icon: Shield, color: 'from-red-400 to-rose-500' },
  { name: 'Marketplace', desc: 'Installable modules and add-ons', icon: CreditCard, color: 'from-pink-400 to-fuchsia-500' },
  { name: 'IFRS 16', desc: 'Lease summary and schedules', icon: FileText, color: 'from-sea-400 to-emerald-500' },
  { name: 'Assets', desc: 'Asset register and management', icon: ClipboardList, color: 'from-blue-400 to-indigo-500' },
  { name: 'IAS 16', desc: 'PP&E overview and status', icon: BookOpen, color: 'from-teal-400 to-cyan-500' },
  { name: 'Journals', desc: 'View and filter journal entries', icon: BarChart3, color: 'from-orange-400 to-amber-500' },
  { name: 'Consolidation', desc: 'Group consolidation status', icon: Layers, color: 'from-violet-400 to-purple-500' },
  { name: 'Reports', desc: 'Access and share financial reports', icon: FileText, color: 'from-emerald-400 to-teal-500' },
  { name: 'Notifications', desc: 'Real-time push alerts', icon: Bell, color: 'from-red-400 to-pink-500' },
  { name: 'Profile', desc: 'User info and preferences', icon: User, color: 'from-blue-400 to-violet-500' },
]

const workflows = [
  { icon: BarChart3, title: 'View Dashboards', desc: 'Check KPIs and financial summaries on the go' },
  { icon: ClipboardList, title: 'Review Journals', desc: 'Filter and approve journal entries from your phone' },
  { icon: QrCode, title: 'Scan Asset QR Codes', desc: 'Point your camera at any asset tag for instant lookup' },
  { icon: FileText, title: 'IFRS 16 Summaries', desc: 'View lease liability, ROU assets, and depreciation schedules' },
  { icon: Layers, title: 'Consolidation Status', desc: 'Monitor group consolidation progress across entities' },
  { icon: Bell, title: 'Push Notifications', desc: 'Get alerts for approvals, deadlines, and key events' },
]

const securityFeatures = [
  'Passkey (WebAuthn) authentication on mobile',
  'Shares JWT session with desktop app',
  'Biometric unlock support',
  'Encrypted local data storage',
  'Secure push notification channels',
]

export default function MobileExperience() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Mobile Experience</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Financial Intelligence
            <br /><span className="gradient-text">in Your Pocket</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A Progressive Web App that puts your EPM platform on any mobile device. Install it,
            use it offline, and stay connected to your financial data wherever you are.
          </p>
        </AnimatedSection>

        {/* PWA Experience */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10 sm:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sea-400 to-teal-500 flex items-center justify-center">
                <Download className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">Progressive Web App</h2>
                <p className="text-gray-400">Installable, offline-capable, native-like experience</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Download, title: 'Installable', desc: 'Add to home screen from any browser. No app store required — instant install with one tap.' },
                { icon: Wifi, title: 'Offline Support', desc: 'Service worker caches key assets and data. View dashboards and reports even without connectivity.' },
                { icon: Smartphone, title: 'Native Feel', desc: 'Viewport-responsive rendering activates at <768px. Smooth animations, touch gestures, bottom tab bar.' },
              ].map((f) => (
                <div key={f.title} className="glass-light rounded-xl p-6">
                  <f.icon className="w-8 h-8 text-sea-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 glass-light rounded-xl p-4 flex items-center gap-3">
              <Globe className="w-5 h-5 text-sea-400 flex-shrink-0" />
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-white">PWA Manifest + Service Worker</span> — full installability with
                offline caching, background sync, and push notification support.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Mobile Screens Grid */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">16 Mobile Screens</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-8">
            Every screen is purpose-built for touch interaction and small viewports.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {mobileScreens.map((screen, i) => (
              <AnimatedSection key={screen.name} delay={i * 0.03}>
                <div className="glass-card rounded-xl p-4 h-full group hover:scale-[1.02] transition-transform">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${screen.color} flex items-center justify-center mb-3`}>
                    <screen.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{screen.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{screen.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* QR Asset Access */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">QR Code Asset Access</h2>
                <p className="text-gray-400 text-sm">Scan any asset tag to pull up full details instantly</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-base font-bold text-white mb-3">How It Works</h4>
                <ol className="space-y-3">
                  {[
                    'Open the QR Scanner from the mobile home screen',
                    'Point your camera at any asset QR code or barcode',
                    'Instantly view asset details, depreciation, and history',
                    'Link to IAS 16 / IFRS 16 records if applicable',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                      <span className="w-6 h-6 rounded-full bg-sea-400/20 text-sea-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-3">Use Cases</h4>
                <ul className="space-y-2">
                  {[
                    'Physical asset audits on-site',
                    'Warehouse and inventory checks',
                    'Maintenance team asset lookup',
                    'Onboarding new equipment',
                  ].map((use) => (
                    <li key={use} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Key Workflows */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Key Mobile Workflows</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workflows.map((wf, i) => (
              <AnimatedSection key={wf.title} delay={i * 0.05}>
                <div className="glass-card rounded-2xl p-6 h-full group">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4 group-hover:bg-sea-400/20 transition-colors">
                    <wf.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{wf.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{wf.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Security */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Mobile Security</h2>
                <p className="text-gray-400 text-sm">Enterprise-grade protection for on-the-go access</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-base font-bold text-white mb-3">Authentication</h4>
                <ul className="space-y-2">
                  {securityFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-3">Session Sharing</h4>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Mobile and desktop share the same JWT authentication. Log in once on your desktop,
                  and your mobile session is automatically authorized — no separate login required.
                </p>
                <div className="glass-light rounded-xl p-4 font-mono text-xs text-gray-300">
                  <span className="text-sea-400">POST</span> /api/auth/mobile-session{'\n'}
                  <span className="text-gray-500">{'// Shares JWT from desktop session'}</span>{'\n'}
                  <span className="text-gray-500">{'// Passkey fallback for new devices'}</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Desktop Companion */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <MonitorSmartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Desktop Companion</h2>
                <p className="text-gray-400 text-sm">Mobile complements — not replaces — the desktop experience</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-base font-bold text-white mb-3">Mobile Handles Well</h4>
                <ul className="space-y-2">
                  {[
                    'Dashboard viewing and KPI monitoring',
                    'Journal entry review and filtering',
                    'QR-based asset lookups on-site',
                    'IFRS 16 lease summary reviews',
                    'Consolidation status checks',
                    'Push notification alerts',
                    'Report viewing and sharing',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold text-white mb-3">Best Done on Desktop</h4>
                <ul className="space-y-2">
                  {[
                    'Complex consolidation configuration',
                    'Full report editing and design',
                    'Lease modification accounting',
                    'Multi-entity setup and hierarchies',
                    'ETL pipeline management',
                    'User and role administration',
                    'Audit trail deep-dive analysis',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                      <XCircle className="w-4 h-4 text-gray-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Take Your Financials Mobile</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Install the PWA from your browser and start accessing your EPM platform on any device.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/product/platform" className="glass-light px-6 py-3 rounded-xl text-gray-300 hover:text-white transition-colors inline-flex items-center gap-2">
                Platform Overview <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
