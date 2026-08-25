import { motion } from 'framer-motion'
import {
  Tag, Calendar, Sparkles, Wrench, Bug, ShieldAlert, AlertTriangle,
  ArrowRight, Plus, TrendingUp, XCircle
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

type ReleaseType = 'Major' | 'Minor' | 'Patch'

interface ChangelogSection {
  title: string
  icon: React.FC<{ className?: string }>
  color: string
  items: string[]
}

interface VersionEntry {
  version: string
  date: string
  type: ReleaseType
  sections: ChangelogSection[]
}

const releaseTypeConfig: Record<ReleaseType, { color: string; bg: string }> = {
  Major: { color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/20' },
  Minor: { color: 'text-sea-400', bg: 'bg-sea-400/10 border-sea-400/20' },
  Patch: { color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
}

const sectionConfig: Record<string, { icon: React.FC<{ className?: string }>; color: string }> = {
  New: { icon: Plus, color: 'text-emerald-400' },
  Improved: { icon: TrendingUp, color: 'text-blue-400' },
  Fixed: { icon: XCircle, color: 'text-orange-400' },
  Security: { icon: ShieldAlert, color: 'text-red-400' },
  'Known Limitations': { icon: AlertTriangle, color: 'text-yellow-400' },
}

const versions: VersionEntry[] = [
  {
    version: '1.4.0',
    date: 'August 2026',
    type: 'Major',
    sections: [
      {
        title: 'New',
        icon: Plus,
        color: 'text-emerald-400',
        items: [
          'IFRS 16 Lessor accounting module',
          'IAS 38 Intangible Assets module',
          'Process Builder with 26 process types',
          'Multi-provider AI support (6 LLM providers)',
        ],
      },
      {
        title: 'Improved',
        icon: TrendingUp,
        color: 'text-blue-400',
        items: [
          'Consolidation engine performance',
          'Report Studio formula engine',
          'Mobile PWA responsiveness',
        ],
      },
      {
        title: 'Fixed',
        icon: XCircle,
        color: 'text-orange-400',
        items: [
          'IFRS 16 event sequencing edge cases',
          'Consolidation FX translation rounding',
        ],
      },
      {
        title: 'Security',
        icon: ShieldAlert,
        color: 'text-red-400',
        items: [
          'Enhanced company isolation',
          'Rate limiting improvements',
        ],
      },
    ],
  },
  {
    version: '1.3.0',
    date: 'June 2026',
    type: 'Major',
    sections: [
      {
        title: 'New',
        icon: Plus,
        color: 'text-emerald-400',
        items: [
          'IFRS 16 lessee accounting with 500+ parameters',
          'OS Desktop environment with 15 applications',
          'AI Assistant with multi-provider support',
          'Asset Register with QR code scanning',
        ],
      },
      {
        title: 'Improved',
        icon: TrendingUp,
        color: 'text-blue-400',
        items: [
          'Journal engine performance',
          'Report Studio collaborative editing',
        ],
      },
      {
        title: 'Fixed',
        icon: XCircle,
        color: 'text-orange-400',
        items: [
          'Consolidation NCI calculation accuracy',
        ],
      },
    ],
  },
  {
    version: '1.2.0',
    date: 'April 2026',
    type: 'Minor',
    sections: [
      {
        title: 'New',
        icon: Plus,
        color: 'text-emerald-400',
        items: [
          'Consolidation 28-node DAG engine',
          'IC Cockpit elimination workflow',
          'OSR event processing',
        ],
      },
      {
        title: 'Improved',
        icon: TrendingUp,
        color: 'text-blue-400',
        items: [
          'FX translation engine',
          'Dashboard performance',
        ],
      },
    ],
  },
  {
    version: '1.1.0',
    date: 'February 2026',
    type: 'Minor',
    sections: [
      {
        title: 'New',
        icon: Plus,
        color: 'text-emerald-400',
        items: [
          'IAS 16 PP&E module',
          'IAS 36 Impairment testing',
          'Excel live edit sessions',
        ],
      },
      {
        title: 'Improved',
        icon: TrendingUp,
        color: 'text-blue-400',
        items: [
          'Authentication system (2FA, passkeys)',
        ],
      },
    ],
  },
  {
    version: '1.0.0',
    date: 'December 2025',
    type: 'Major',
    sections: [
      {
        title: 'New',
        icon: Plus,
        color: 'text-emerald-400',
        items: [
          'Initial platform release',
          'Journal engine',
          'Consolidation engine',
          'Report Studio',
          'Security framework',
        ],
      },
    ],
  },
]

function VersionTimeline({ version, index }: { version: VersionEntry; index: number }) {
  const config = releaseTypeConfig[version.type]

  return (
    <AnimatedSection delay={index * 0.1}>
      <div className="relative flex gap-6">
        {/* Timeline line */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className={`w-4 h-4 rounded-full border-2 ${config.bg} ${config.color.replace('text-', 'border-')} mt-1`} />
          {index < versions.length - 1 && (
            <div className="w-px flex-1 bg-gradient-to-b from-white/10 to-transparent mt-2" />
          )}
        </div>

        {/* Version content */}
        <div className="flex-1 pb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">v{version.version}</h2>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${config.bg} ${config.color}`}>
              {version.type}
            </span>
            <div className="flex items-center gap-1.5 text-gray-500">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-sm">{version.date}</span>
            </div>
          </div>

          <div className="space-y-4">
            {version.sections.map((section) => {
              const cfg = sectionConfig[section.title] || { icon: Plus, color: 'text-gray-400' }
              const Icon = cfg.icon
              return (
                <InteractiveTile
                  key={section.title}
                  className="glass-card rounded-xl overflow-hidden"
                  glowColor="rgba(20, 184, 158, 0.06)"
                >
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className={`w-4 h-4 ${cfg.color}`} />
                      <h3 className={`text-sm font-semibold uppercase tracking-wider ${cfg.color}`}>
                        {section.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1 h-1 rounded-full bg-gray-500 mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-300 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </InteractiveTile>
              )
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function Versions() {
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
            Version History
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            What's
            <br />
            <span className="gradient-text">New</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A complete changelog of every feature, improvement, and fix shipped
            across every release of the IFRS Tool platform.
          </p>
        </AnimatedSection>

        {/* Quick Stats */}
        <AnimatedSection className="mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Releases', value: '5' },
              { label: 'Major Versions', value: '3' },
              { label: 'Modules Added', value: '18+' },
              { label: 'Months of Development', value: '9' },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.06}>
                <InteractiveTile className="glass-card rounded-xl p-5 text-center" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Changelog Timeline */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">01</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Changelog</h2>
            <p className="text-gray-400 text-lg max-w-2xl">
              Full history of changes, organized chronologically from newest to oldest.
            </p>
          </div>

          <div className="relative">
            {versions.map((version, i) => (
              <VersionTimeline key={version.version} version={version} index={i} />
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection>
          <InteractiveTile className="glass-card rounded-3xl p-12 text-center glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <Tag className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              New features and improvements ship regularly. Check back here or reach out
              to learn what's coming next.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
