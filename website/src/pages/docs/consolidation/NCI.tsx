import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, ArrowLeft, Users, GitBranch, BookOpen, History, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const NCI: React.FC = () => {
  return (
    <DocLayout title="Consolidation — Non-Controlling Interest">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          {/* Hero */}
          <div className="border-l-4 border-indigo-500 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Consolidation — Non-Controlling Interest
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              Non-controlling interest (NCI) represents the portion of a subsidiary's equity not attributable to the
              parent. The consolidation engine calculates NCI at each reporting period, tracks equity movements, and
              provides full audit traceability.
            </p>
          </div>

          {/* NCI Calculation Approach */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              NCI Calculation Approach
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              NCI is calculated based on the parent's effective ownership percentage and the subsidiary's post-acquisition
              equity movements. The engine supports two measurement methods as permitted under IFRS 10.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <ArrowUpRight className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Full Goodwill Method</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    NCI is measured at fair value at the date of acquisition. Subsequent changes in NCI are recognized
                    in equity without affecting profit or loss.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <ArrowDownRight className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Proportionate Share Method</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    NCI is measured at the proportionate share of the subsidiary's identifiable net assets.
                    This method is used when fair value cannot be reliably determined.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-5">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-200 mb-2">Calculation Formula:</h3>
              <div className="bg-white dark:bg-gray-700 rounded p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
                NCI = NCI Ownership % × Subsidiary Net Assets
                <br />
                NCI Share of Profit = NCI Ownership % × Subsidiary Profit After Tax
                <br />
                NCI at Period-End = Opening NCI + NCI Share of Profit − NCI Share of Dividends
              </div>
            </div>
          </section>

          {/* Equity Movements */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Equity Movements
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              The engine tracks all equity movements affecting NCI across each consolidation period. Every movement
              is recorded with a timestamp and linked to the triggering event for full traceability.
            </p>
            <div className="space-y-3">
              {[
                { icon: ArrowUpRight, title: 'Share of Profit/Loss', desc: 'NCI share of the subsidiary\u2019s profit or loss for the period, calculated from the consolidated trial balance.' },
                { icon: ArrowDownRight, title: 'Share of Dividends', desc: 'Dividends paid to NCI holders, reducing the NCI balance in the equity statement.' },
                { icon: GitBranch, title: 'New Acquisitions', desc: 'NCI created when a new subsidiary is acquired with less than 100% ownership.' },
                { icon: GitBranch, title: 'Changes in Ownership', desc: 'NCI adjusts when the parent increases or decreases its ownership stake without losing control.' },
              ].map((movement) => (
                <div key={movement.title} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <movement.icon className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{movement.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{movement.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Ownership Changes */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Ownership Changes &amp; NCI
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              When the parent's ownership changes without loss of control, NCI is adjusted accordingly. The difference
              between the consideration paid and the change in NCI is recorded directly in equity — it does not
              affect profit or loss.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Example: Step Acquisition from 60% to 85%</h3>
              <div className="bg-white dark:bg-gray-700 rounded p-4 font-mono text-sm text-gray-800 dark:text-gray-200 space-y-1">
                <div>Previous NCI: 40% × $5,000,000 = $2,000,000</div>
                <div>New NCI: 15% × $5,000,000 = $750,000</div>
                <div>Decrease in NCI: $1,250,000 → credited to equity</div>
              </div>
            </div>
          </section>

          {/* Audit Trail */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Audit Trail
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Every NCI calculation produces a detailed audit trail. Users can drill from the consolidated NCI balance
              down to the source subsidiary equity movements, ownership percentages, and individual events that
              contributed to the period's NCI position.
            </p>
            <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <BookOpen className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Traceability Includes:</h3>
                <ul className="text-sm text-gray-500 dark:text-gray-400 mt-1 space-y-1">
                  <li>Period-by-period NCI movement schedule</li>
                  <li>Link to source subsidiary equity data</li>
                  <li>Ownership percentage history at each consolidation level</li>
                  <li>Event log for acquisitions, disposals, and ownership changes</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Integration with Consolidation */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Integration with Consolidation
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              NCI calculation is tightly integrated into the consolidation DAG. It runs after ownership and OSR
              processing and feeds directly into the consolidated trial balance. The NCI balance appears as a
              separate line item in equity on the consolidated balance sheet and as a deduction from profit
              in the income statement.
            </p>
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
                <Link to="/docs/consolidation/ownership" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Ownership &amp; OSR
                </Link>
              </li>
              <li>
                <Link to="/docs/consolidation/ic-cockpit" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Intercompany Cockpit
                </Link>
              </li>
            </ul>
            <div className="flex justify-between">
              <Link
                to="/docs/consolidation/ic-cockpit"
                className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Previous: Intercompany Cockpit
              </Link>
              <Link
                to="/docs/consolidation/statements"
                className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
              >
                Next: Financial Statements <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
};

export default NCI;
