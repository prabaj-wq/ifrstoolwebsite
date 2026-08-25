import { Link } from 'react-router-dom'
import {
  LogIn,
  Building2,
  Monitor,
  AppWindow,
  Settings,
  FolderTree,
  Play,
  FileBarChart,
  FileSpreadsheet,
  Smartphone,
  Lightbulb,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const steps = [
  {
    icon: LogIn,
    title: 'Sign In',
    description:
      'Navigate to the application URL and sign in with your email and password. SSO with Google or Microsoft is supported. Two-factor authentication may be required, and passkeys are available for passwordless access.',
  },
  {
    icon: Building2,
    title: 'Select Company',
    description:
      'The IFRS Tool is multi-tenant. Select the company you want to work with from the company selector. Each company has completely isolated data.',
  },
  {
    icon: Monitor,
    title: 'OS Desktop',
    description:
      'You\'ll land on a desktop environment inspired by modern operating systems. The interface includes a taskbar at the bottom, a dock with pinned applications, a desktop with wallpaper, a Finder for file management, and a menu bar at the top.',
  },
  {
    icon: AppWindow,
    title: 'Open Applications',
    description:
      'Click apps in the dock or taskbar to launch them, or use Spotlight search (Cmd+K) to find anything quickly. Available applications include Journals, IFRS 16, IAS 16, Consolidation, Reports, Asset Register, and Settings.',
  },
  {
    icon: Settings,
    title: 'Configure Settings',
    description:
      'Start by configuring your company settings: name, currency, and fiscal year. Set up role management with custom roles and permissions. Define your chart of accounts, configure currency exchange rates, and add AI provider keys.',
  },
  {
    icon: FolderTree,
    title: 'Create Required Structures',
    description:
      'Set up entities for consolidation, define ownership structures (OSR), create account mappings between systems, and build report templates for standardized output.',
  },
  {
    icon: Play,
    title: 'Start Using Modules',
    description:
      'With your structures in place, begin entering trial balance data, creating journal entries, setting up IFRS 16 leases, and recording IAS 16 fixed assets.',
  },
  {
    icon: FileBarChart,
    title: 'Generate Reports',
    description:
      'Build reports in Report Studio using a visual editor. Use the formula engine to create dynamic cells that update with your data. Save and reuse templates for recurring reporting needs.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Export to Excel',
    description:
      'Work with live edit sessions for real-time collaboration. Export reports to Excel for external sharing. Import data from Excel spreadsheets to streamline data entry.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Access',
    description:
      'Install the PWA on your mobile device for on-the-go access. Scan QR codes to quickly look up assets. View dashboards and summaries from your phone or tablet.',
  },
]

const quickLinks = [
  { name: 'Platform Overview', path: '/docs/platform-overview', description: 'Understand the full platform architecture' },
  { name: 'OS Desktop', path: '/docs/os-desktop', description: 'Navigate the desktop environment' },
  { name: 'Journals', path: '/docs/journals', description: 'Create and post journal entries' },
  { name: 'IFRS 16', path: '/docs/ifrs-16', description: 'Manage leases under IFRS 16' },
  { name: 'Report Studio', path: '/docs/report-studio', description: 'Build and run reports' },
  { name: 'Settings', path: '/docs/admin/settings', description: 'Configure system settings' },
]

const tips = [
  'Use Cmd+K (or Ctrl+K) to open Spotlight search from anywhere in the application.',
  'The dock is customizable — right-click any app to pin or unpin it.',
  'Company data is fully isolated. Switching companies changes your entire context.',
  'Save report templates to avoid rebuilding common reports from scratch.',
  'Install the PWA for the best mobile experience — it works offline for cached data.',
]

export default function GettingStarted() {
  return (
    <DocLayout title="Getting Started with IFRS Tool">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        Follow this step-by-step guide to get up and running with the IFRS Tool. The platform
        provides a familiar desktop-like experience in your web browser, with powerful accounting
        and reporting modules at your fingertips.
      </p>

      {/* Steps */}
      <div className="space-y-8 mb-14">
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 bg-white/5 mt-2" />
                )}
              </div>
              <div className="pb-8">
                <h3 className="text-white font-semibold text-lg mb-1">
                  <span className="text-sea-400 mr-2">{index + 1}.</span>
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Links */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5">Quick Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                  {link.name}
                </div>
                <div className="text-gray-500 text-sm">{link.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-yellow-400" />
          Tips
        </h2>
        <ul className="space-y-3">
          {tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3 text-gray-300">
              <span className="text-sea-400 font-mono text-sm mt-0.5">▸</span>
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </DocLayout>
  )
}
