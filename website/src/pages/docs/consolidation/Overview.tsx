import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, Network, CheckCircle, Building2, FileSpreadsheet, GitMerge, Database } from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const ConsolidationOverview: React.FC = () => {
  return (
    <DocLayout title="Consolidation — Overview">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          {/* Hero */}
          <div className="border-l-4 border-indigo-500 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Layers className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Consolidation — Overview
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              The consolidation engine automates group-level financial reporting from raw entity data to published financial statements.
              It resolves ownership, eliminates intercompany activity, allocates non-controlling interest, and produces audit-ready outputs.
            </p>
          </div>

          {/* What Consolidation Does */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              What Consolidation Does
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Group consolidation transforms individual entity trial balances into a single set of financial statements
              that represent the economic reality of the group as a whole. The engine handles multi-currency translation,
              intercompany elimination, ownership restructuring, and regulatory reporting in one unified pipeline.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: Building2, title: 'Multi-entity', desc: 'Aggregate data from unlimited subsidiaries across jurisdictions.' },
                { icon: GitMerge, title: 'Ownership-aware', desc: 'Automatic control assessment and ownership restructuring.' },
                { icon: Database, title: 'Audit-ready', desc: 'Full traceability from source entries to consolidated outputs.' },
                { icon: FileSpreadsheet, title: 'Reporting output', desc: 'Balance sheet, income statement, cash flow, equity, and CI.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <item.icon className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* The 28-Node DAG Engine */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              The 28-Node DAG Engine
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Under the hood, consolidation runs as a directed acyclic graph of 28 processing nodes.
              Each node represents a discrete transformation step — from data ingestion through to final statement generation.
              The DAG structure guarantees that dependencies are resolved in the correct order and enables parallel execution
              of independent branches.
            </p>
            <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-5">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-200 mb-2">Key Nodes Include:</h3>
              <ul className="text-sm text-indigo-800 dark:text-indigo-300 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Data ingestion &amp; validation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Ownership calculation &amp; OSR events
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Currency translation &amp; CTA posting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Intercompany matching &amp; elimination
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Goodwill &amp; NCI allocation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Consolidated trial balance generation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                  Financial statement production &amp; export
                </li>
              </ul>
            </div>
          </section>

          {/* Full Workflow */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Full Workflow: Entities to Financial Statements
            </h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-indigo-200 dark:bg-indigo-800" />
              {[
                { step: 1, title: 'Data Ingestion', desc: 'Entity trial balances, ownership records, and IC balances are loaded into the engine.' },
                { step: 2, title: 'Validation', desc: 'Data completeness and integrity checks ensure all required entities and periods are present.' },
                { step: 3, title: 'Ownership & OSR', desc: 'Ownership percentages are calculated and restructuring events (acquisitions, disposals) are processed.' },
                { step: 4, title: 'Currency Translation', desc: 'Foreign subsidiary balances are translated using the appropriate rates (closing, average, historical).' },
                { step: 5, title: 'Intercompany Elimination', desc: 'IC revenues, expenses, receivables, payables, dividends, and unrealized profits are eliminated.' },
                { step: 6, title: 'Goodwill & NCI', desc: 'Goodwill is calculated and non-controlling interest is determined for each consolidation level.' },
                { step: 7, title: 'Trial Balance', desc: 'A consolidated trial balance is generated with full drill-down to source entity data.' },
                { step: 8, title: 'Financial Statements', desc: 'Balance sheet, income statement, cash flow, equity statement, and comprehensive income are produced.' },
              ].map((item) => (
                <div key={item.step} className="relative pl-10 pb-6">
                  <div className="absolute left-2.5 w-4 h-4 rounded-full bg-indigo-500 border-2 border-white dark:border-gray-900" />
                  <h3 className="font-medium text-gray-900 dark:text-white">{item.step}. {item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Who Uses It */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Who Uses This
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Group controllers, financial analysts, and consolidation specialists use this engine to close the books at
              period-end and produce regulatory filings. The system supports both IFRS and local GAAP requirements,
              with configurable mapping rules for each reporting framework.
            </p>
          </section>

          {/* Key Capabilities */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Key Capabilities
            </h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {[
                'Multi-currency group consolidation',
                'Automated ownership & control assessment',
                'Full intercompany elimination suite',
                'NCI calculation with equity method support',
                'Goodwill impairment testing',
                'Consolidated trial balance & financial statements',
                'Audit trail with drill-down to source entries',
                'Excel export for all consolidated outputs',
                'Period-over-period comparison',
                'Configurable consolidation hierarchies',
              ].map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                  <span className="text-sm">{cap}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Pages & Next */}
          <section className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Related Pages</h2>
            <ul className="space-y-2 mb-6">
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
            <Link
              to="/docs/consolidation/ownership"
              className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
            >
              Next: Ownership &amp; OSR <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
};

export default ConsolidationOverview;
