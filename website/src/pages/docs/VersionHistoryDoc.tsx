import { Link } from 'react-router-dom'
import {
  History,
  Info,
  RefreshCw,
  ExternalLink,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const versioning = [
  {
    label: 'Major',
    example: '2.0.0',
    description: 'Breaking changes, major new features, or architectural updates. May require migration steps.',
  },
  {
    label: 'Minor',
    example: '2.1.0',
    description: 'New features and improvements that are backward-compatible. No data migration required.',
  },
  {
    label: 'Patch',
    example: '2.1.3',
    description: 'Bug fixes and small improvements. Safe to apply immediately. No breaking changes.',
  },
]

const checkVersion = [
  'Open Settings from the dock or Spotlight search (Cmd+K)',
  'Navigate to the About section',
  'Your current version is displayed at the top of the page',
]

const updateSteps = [
  'Updates are deployed automatically — no manual installation needed',
  'You will see a notification banner when an update is available',
  'Click "Refresh" to apply the update immediately, or continue working',
  'The update applies on your next page load if deferred',
  'Check /versions for a full changelog of every release',
]

const updateTips = [
  'Closing and reopening your browser tab will always load the latest version',
  'Clear your browser cache if you experience issues after an update',
  'Update notifications appear for administrators and standard users alike',
  'API integrations are not affected by UI updates — no reconfiguration needed',
]

export default function VersionHistoryDoc() {
  return (
    <DocLayout title="Version History">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool follows semantic versioning and is updated regularly. This page explains
        the versioning scheme, how to check your current version, and what to expect during
        updates.
      </p>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <History className="w-5 h-5 text-sea-400" />
          Versioning Scheme
        </h2>
        <p className="text-gray-400 text-sm mb-4">
          We follow <strong className="text-white">Semantic Versioning</strong> (semver). Each
          version number follows the format <code className="text-sea-400">MAJOR.MINOR.PATCH</code>:
        </p>
        <div className="space-y-3">
          {versioning.map((v) => (
            <div key={v.label} className="glass-card rounded-xl p-4">
              <div className="flex items-center gap-3 mb-1">
                <code className="text-sea-400 font-mono text-sm bg-sea-400/10 px-2 py-0.5 rounded">
                  {v.example}
                </code>
                <span className="text-white font-medium text-sm">{v.label}</span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-sea-400" />
          How to Check Your Version
        </h2>
        <div className="glass-card rounded-xl p-6">
          <ol className="space-y-3">
            {checkVersion.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-sea-400 font-mono text-sm mt-0.5 font-bold">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-sea-400" />
          Update Process
        </h2>
        <ul className="space-y-2">
          {updateSteps.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Update Tips</h2>
        <ul className="space-y-2">
          {updateTips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Changelog</h2>
        <p className="text-gray-400 text-sm mb-4">
          For a complete history of every release, including new features, improvements, and bug
          fixes:
        </p>
        <Link
          to="/versions"
          className="glass rounded-xl p-5 hover:border-sea-400/30 transition-all group flex items-center gap-4"
        >
          <div className="w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center flex-shrink-0">
            <ExternalLink className="w-5 h-5 text-sea-400" />
          </div>
          <div className="flex-1">
            <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
              View Full Changelog
            </div>
            <div className="text-gray-500 text-sm">/versions — detailed release notes for every version</div>
          </div>
          <ArrowRight className="w-4 h-4 text-sea-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </section>
    </DocLayout>
  )
}
