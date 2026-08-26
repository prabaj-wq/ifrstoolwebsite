import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, ArrowLeft, Link2, Trash2, CheckCircle, FileText, Shield, ArrowRightLeft } from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const ICCockpit: React.FC = () => {
  return (
    <DocLayout title="Consolidation — Intercompany Cockpit">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          {/* Hero */}
          <div className="border-l-4 border-indigo-500 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <ArrowRightLeft className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Consolidation — Intercompany Cockpit
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              The Intercompany Cockpit is the central workspace for matching, reconciling, and eliminating intercompany
              transactions across all group entities. It ensures that internal activity is fully removed from
              consolidated results.
            </p>
          </div>

          {/* IC Matching */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              IC Matching
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Intercompany matching compares balances and transactions reported by counterparties. The engine
              automatically pairs matching entries and flags discrepancies. Users can review, investigate, and
              resolve unmatched items before elimination.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-green-900 dark:text-green-200">Matched</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Balances agree between counterparties. Ready for elimination.</p>
                </div>
              </div>
              <div className="flex gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <Shield className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-amber-900 dark:text-amber-200">Unmatched</h3>
                  <p className="text-sm text-amber-700 dark:text-amber-300">Balances differ — requires investigation and resolution.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Elimination Types */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Elimination Types
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Six standard elimination types cover the full range of intercompany activity. Each type produces
              symmetric journal entries that cancel the intercompany balances in the consolidated trial balance.
            </p>
            <div className="space-y-3">
              {[
                { icon: Trash2, title: 'Revenue / Expense', desc: 'Eliminate intercompany sales and cost of goods sold. Revenue on one side is offset by expense on the other.' },
                { icon: Trash2, title: 'Receivable / Payable', desc: 'Eliminate intercompany receivables and payables from the balance sheet. Offsetting asset and liability entries are removed.' },
                { icon: Trash2, title: 'Investment / Equity', desc: 'Eliminate the parent\u2019s investment in the subsidiary against the subsidiary\u2019s equity accounts at the date of acquisition.' },
                { icon: Trash2, title: 'Dividend', desc: 'Eliminate intercompany dividends paid between group entities. Dividend income is offset against retained earnings.' },
                { icon: Trash2, title: 'Loan', desc: 'Eliminate intercompany loan balances and associated interest. Both the principal and accrued interest are removed.' },
                { icon: Trash2, title: 'Unrealized Profit', desc: 'Eliminate profits on inventory, fixed assets, and other transfers still held within the group at period-end.' },
              ].map((elim) => (
                <div key={elim.title} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <elim.icon className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{elim.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{elim.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Approval Workflow */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Approval Workflow
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Before eliminations are posted, they pass through a structured approval workflow to ensure accuracy
              and compliance. The workflow enforces segregation of duties and provides a clear audit trail.
            </p>
            <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-5">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-200 mb-2">Workflow Steps:</h3>
              <ul className="text-sm text-indigo-800 dark:text-indigo-300 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  1. IC analyst prepares and submits elimination proposals
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  2. Counterparty confirms or disputes the matched balances
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  3. Group controller reviews and approves the elimination set
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  4. Finance director signs off on the final elimination run
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  5. Elimination journals are posted to the consolidation engine
                </li>
              </ul>
            </div>
          </section>

          {/* Journal Posting */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Journal Posting
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Approved eliminations are posted as consolidation journal entries. Each entry includes the elimination
              type, source entities, account pairs, and amounts. Journals are immutable once posted and can be
              traced back to the originating IC matching records.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Journal Entry Structure:</h3>
              <div className="bg-white dark:bg-gray-700 rounded p-4 font-mono text-sm text-gray-800 dark:text-gray-200 space-y-1">
                <div>Elimination Type: Revenue/Expense</div>
                <div>Debit: Revenue (Entity A) — $100,000</div>
                <div>Credit: COGS (Entity B) — $100,000</div>
                <div>Status: Posted | Period: 2026-Q2</div>
              </div>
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
                <Link to="/docs/consolidation/ownership" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Ownership &amp; OSR
                </Link>
              </li>
              <li>
                <Link to="/docs/consolidation/nci" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Non-Controlling Interest
                </Link>
              </li>
            </ul>
            <div className="flex justify-between">
              <Link
                to="/docs/consolidation/ownership"
                className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Previous: Ownership &amp; OSR
              </Link>
              <Link
                to="/docs/consolidation/nci"
                className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
              >
                Next: Non-Controlling Interest <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
};

export default ICCockpit;
