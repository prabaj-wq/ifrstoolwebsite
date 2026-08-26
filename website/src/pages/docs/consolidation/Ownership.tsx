import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, ArrowLeft, Building2, Percent, GitBranch, Sparkles, Scale, BookOpen } from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const Ownership: React.FC = () => {
  return (
    <DocLayout title="Consolidation — Ownership & OSR">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          {/* Hero */}
          <div className="border-l-4 border-indigo-500 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Building2 className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Consolidation — Ownership &amp; OSR
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              Ownership structures determine how entities are grouped and how equity, assets, and liabilities are
              consolidated. Ownership &amp; Restructuring (OSR) events model real-world changes in group composition
              throughout the reporting period.
            </p>
          </div>

          {/* Entity Structures */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Entity Structures
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              The consolidation hierarchy represents parent-subsidiary relationships as a tree. Each node carries its
              own ownership percentage, reporting currency, and GAAP basis. The engine supports complex structures
              including multi-level chains, cross-holdings, and syndicate arrangements.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                  <Building2 className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Parent</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Ultimate controlling party</p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                  <Building2 className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Subsidiary</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">&gt;50% ownership or control</p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                  <Building2 className="w-6 h-6 text-indigo-300 mx-auto mb-2" />
                  <h3 className="font-medium text-gray-900 dark:text-white">Associate</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">20%–50% significant influence</p>
                </div>
              </div>
            </div>
          </section>

          {/* Ownership Percentages & Control Assessment */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Ownership Percentages &amp; Control Assessment
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Ownership is tracked at two levels: direct ownership (shares held) and effective ownership (including
              indirect and deemed holdings). Control assessment goes beyond simple majority — it evaluates voting
              rights, board composition, and contractual arrangements.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Percent className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Direct Ownership</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Percentage of voting shares held directly by the parent entity.</p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Scale className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Effective Ownership</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Combined direct and indirect holdings through intermediate entities.</p>
                </div>
              </div>
            </div>
            <div className="mt-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-5">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-200 mb-2">Control Criteria:</h3>
              <ul className="text-sm text-indigo-800 dark:text-indigo-300 space-y-1">
                <li>&gt;50% of voting rights (presumption of control)</li>
                <li>Power over relevant activities with variable returns</li>
                <li>Ability to use power to affect returns</li>
                <li>De facto control through board dominance or veto rights</li>
              </ul>
            </div>
          </section>

          {/* OSR Event Types */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              OSR Event Types
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Ownership &amp; Structural Restructuring (OSR) events capture changes in group composition during a
              reporting period. Each event type triggers specific consolidation calculations.
            </p>
            <div className="space-y-3">
              {[
                { icon: Sparkles, title: 'Acquisition', desc: 'New subsidiary acquired — goodwill and bargain purchase are calculated. Fair value adjustments are recorded.' },
                { icon: GitBranch, title: 'Disposal', desc: 'Subsidiary disposed of — gain/loss on disposal is recognized. Prior-period figures are restated or retained depending on criteria.' },
                { icon: Percent, title: 'Step Acquisition', desc: 'Existing ownership increased — remeasurement of previously held equity interest at fair value through profit or loss.' },
                { icon: BookOpen, title: 'Deconsolidation', desc: 'Control lost — subsidiary removed from consolidation scope. Retained interest remeasured at fair value.' },
                { icon: Scale, title: 'Merger', desc: 'Entities combined — assets and liabilities merged under single entity. Equity structures are recombined.' },
              ].map((event) => (
                <div key={event.title} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <event.icon className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{event.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Goodwill & Net Assets */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Goodwill Calculation &amp; Net Assets
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              On acquisition, goodwill is the excess of the consideration transferred (plus any NCI and previously held
              interest) over the fair value of identifiable net assets acquired. The engine automates this calculation
              for each acquisition event.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Goodwill Formula:</h3>
              <div className="bg-white dark:bg-gray-700 rounded p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
                Goodwill = Consideration + NCI (at fair value or proportionate share) + Previously held interest
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;− Fair value of identifiable net assets
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                Net assets are calculated as total assets minus total liabilities at the date of acquisition, measured at fair value.
                The engine supports both the full goodwill method and the proportionate share method for NCI measurement.
              </p>
            </div>
          </section>

          {/* Related Pages & Navigation */}
          <section className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Related Pages</h2>
            <ul className="space-y-2 mb-6">
              <li>
                <Link to="/docs/consolidation-overview" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Consolidation Overview
                </Link>
              </li>
              <li>
                <Link to="/docs/consolidation/nci" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Non-Controlling Interest
                </Link>
              </li>
              <li>
                <Link to="/docs/consolidation/statements" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Financial Statements
                </Link>
              </li>
            </ul>
            <div className="flex justify-between">
              <Link
                to="/docs/consolidation-overview"
                className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Previous: Overview
              </Link>
              <Link
                to="/docs/consolidation/ic-cockpit"
                className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
              >
                Next: Intercompany Cockpit <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
};

export default Ownership;
