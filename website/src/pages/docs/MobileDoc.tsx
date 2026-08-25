import { Link } from 'react-router-dom'
import {
  Smartphone,
  Wifi,
  WifiOff,
  QrCode,
  Monitor,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const pwaFeatures = [
  'Install the app directly from your browser — no app store required',
  'Works offline for cached data and previously viewed reports',
  'Push notifications for workflow approvals and alerts',
  'Full-screen experience without the browser address bar',
  'Automatic updates when a new version is available',
]

const mobileScreens = [
  {
    title: 'Dashboard',
    description: 'View KPIs, cash flow summaries, and entity-level performance at a glance.',
  },
  {
    title: 'Asset Lookup',
    description: 'Search and view asset details by name, ID, or QR code scan.',
  },
  {
    title: 'Approval Queue',
    description: 'Review and approve journals, lease modifications, and workflow tasks.',
  },
  {
    title: 'Reports',
    description: 'View saved reports and dashboards. Export to PDF for sharing.',
  },
  {
    title: 'AI Chat',
    description: 'Ask questions about your data, upload documents, and get instant analysis.',
  },
]

const qrFeatures = [
  'Scan a QR code on any physical asset label to pull up its details instantly',
  'View depreciation schedule, maintenance history, and current status',
  'Record disposal or transfer directly from the mobile device',
  'Generate QR codes in bulk from the Asset Register module',
]

const desktopOnly = [
  'Report Studio — visual report builder requires a larger screen',
  'Consolidation engine — full consolidation runs with all configurations',
  'Chart of accounts management — create and restructure account hierarchies',
  'Ownership/OSR structure builder — define complex group structures',
  'Bulk journal entry — paste-based and template-based entry',
]

export default function MobileDoc() {
  return (
    <DocLayout title="Mobile Experience">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool is a Progressive Web App (PWA) that works on any device with a modern
        browser. Install it on your phone or tablet for a native-like experience without
        downloading from an app store.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-sea-400" />
          PWA Features
        </h2>
        <ul className="space-y-2">
          {pwaFeatures.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Wifi className="w-4 h-4 text-green-400" />
            <span>Full functionality when online</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <WifiOff className="w-4 h-4 text-yellow-400" />
            <span>Cached data available offline</span>
          </div>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Mobile Screens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mobileScreens.map((screen) => (
            <div key={screen.title} className="glass-card rounded-xl p-4">
              <h3 className="text-white font-medium mb-1 text-sm">{screen.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{screen.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <QrCode className="w-5 h-5 text-sea-400" />
          QR Code Scanning
        </h2>
        <ul className="space-y-2">
          {qrFeatures.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Monitor className="w-5 h-5 text-sea-400" />
          Desktop-Only Features
        </h2>
        <p className="text-gray-400 text-sm mb-4">
          Some features are only available on desktop due to their complexity or screen size
          requirements:
        </p>
        <ul className="space-y-2">
          {desktopOnly.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-yellow-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/getting-started"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Getting Started
              </div>
              <div className="text-gray-500 text-sm">Platform setup and first steps</div>
            </div>
          </Link>
          <Link
            to="/docs/security"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Security
              </div>
              <div className="text-gray-500 text-sm">Mobile authentication and data protection</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
