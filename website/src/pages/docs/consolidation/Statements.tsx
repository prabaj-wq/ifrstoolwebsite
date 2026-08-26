import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight, ArrowLeft, FileSpreadsheet, Table2, TrendingUp, ArrowDownRight, Scale, Download } from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const Statements: React.FC = () => {
  return (
    <DocLayout title="Consolidation — Financial Statements">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          {/* Hero */}
          <div className="border-l-4 border-indigo-500 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <FileSpreadsheet className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Consolidation — Financial Statements
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              The financial statements module generates the final consolidated reporting outputs from the consolidated
              trial balance. It produces the balance sheet, income statement, cash flow statement, statement of
              changes in equity, and comprehensive income — all exportable to Excel.
            </p>
          </div>

          {/* Consolidated Trial Balance */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Consolidated Trial Balance
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              The consolidated trial balance is the foundation of all financial statements. It aggregates entity-level
              balances, applies all eliminations, currency translations, ownership adjustments, and NCI allocations
              to produce a single balanced set of accounts.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Trial Balance Components:</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>Sum of all entity-level account balances (translated to group currency)</li>
                <li>Plus: Ownership adjustments and fair value remeasurements</li>
                <li>Plus: Goodwill and impairment charges</li>
                <li>Minus: Intercompany eliminations (all types)</li>
                <li>Minus: NCI allocation to equity and profit</li>
                <li>Result: Balanced consolidated trial balance (debits = credits)</li>
              </ul>
            </div>
          </section>

          {/* Balance Sheet */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Balance Sheet
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              The consolidated balance sheet presents the group's financial position as at the reporting date.
              Assets, liabilities, and equity are classified and presented in accordance with the applicable
              reporting framework (IFRS or local GAAP).
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: TrendingUp, title: 'Assets', desc: 'Current and non-current assets including goodwill, property, and working capital.' },
                { icon: ArrowDownRight, title: 'Liabilities', desc: 'Current and non-current liabilities including provisions and deferred tax.' },
                { icon: Scale, title: 'Equity', desc: 'Share capital, retained earnings, reserves, and NCI.' },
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

          {/* Income Statement */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Income Statement
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              The consolidated income statement shows the group's financial performance for the period. It includes
              revenue, cost of sales, operating expenses, finance costs, and tax, with a separate line showing
              the portion of profit attributable to NCI.
            </p>
            <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-5">
              <h3 className="font-medium text-indigo-900 dark:text-indigo-200 mb-2">Key Line Items:</h3>
              <ul className="text-sm text-indigo-800 dark:text-indigo-300 space-y-1">
                <li>Revenue (external customers only — IC revenue eliminated)</li>
                <li>Cost of sales (IC purchases eliminated)</li>
                <li>Gross profit and operating expenses</li>
                <li>Finance income and costs</li>
                <li>Share of profit of associates and joint ventures</li>
                <li>Profit before tax and income tax expense</li>
                <li>Profit for the period — attributable to parent and to NCI</li>
              </ul>
            </div>
          </section>

          {/* Cash Flow Statement */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Cash Flow Statement
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              The consolidated cash flow statement reconciles the opening and closing cash positions through
              operating, investing, and financing activities. Intercompany cash flows are eliminated, and
              the statement reflects only transactions with external parties.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Operating Activities', desc: 'Cash generated from core business operations, working capital movements, and taxes paid.' },
                { title: 'Investing Activities', desc: 'Capital expenditure, acquisitions/disposals of subsidiaries, and investment income received.' },
                { title: 'Financing Activities', desc: 'Proceeds from borrowings, repayment of debt, equity issued, and dividends paid to shareholders.' },
              ].map((item) => (
                <div key={item.title} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Statement of Equity */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Statement of Changes in Equity
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              This statement reconciles each component of equity from the opening to closing balance. It captures
              profit for the period, other comprehensive income, dividends, share-based payments, and ownership
              changes. NCI is presented as a separate column.
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5">
              <div className="bg-white dark:bg-gray-700 rounded p-4 font-mono text-xs text-gray-800 dark:text-gray-200">
                <div className="grid grid-cols-6 gap-2 text-center font-bold mb-2">
                  <span className="col-span-2">Component</span><span>Share Capital</span><span>Reserves</span><span>Retained Earnings</span><span>NCI</span>
                </div>
                <div className="grid grid-cols-6 gap-2 text-center border-t pt-1">
                  <span className="col-span-2 text-left">Opening Balance</span><span>10,000</span><span>2,500</span><span>8,000</span><span>3,200</span>
                </div>
                <div className="grid grid-cols-6 gap-2 text-center border-t pt-1">
                  <span className="col-span-2 text-left">Profit for period</span><span>—</span><span>—</span><span>4,500</span><span>800</span>
                </div>
                <div className="grid grid-cols-6 gap-2 text-center border-t pt-1">
                  <span className="col-span-2 text-left">Dividends</span><span>—</span><span>—</span><span>(1,200)</span><span>(400)</span>
                </div>
                <div className="grid grid-cols-6 gap-2 text-center border-t pt-1 font-bold">
                  <span className="col-span-2 text-left">Closing Balance</span><span>10,000</span><span>2,500</span><span>11,300</span><span>3,600</span>
                </div>
              </div>
            </div>
          </section>

          {/* Comprehensive Income */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Comprehensive Income
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              Total comprehensive income includes profit or loss plus other comprehensive income (OCI). OCI items
              include currency translation differences, fair value movements on available-for-sale assets, and
              remeasurement gains/losses on defined benefit plans. Each OCI item is shown net of tax and allocated
              between parent and NCI.
            </p>
          </section>

          {/* Excel Export */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Excel Export
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              All consolidated financial statements are exportable to Excel. The export preserves formatting,
              formulas, and cell references, enabling downstream analysis and ad-hoc reporting. Users can
              export individual statements or the complete set in a single workbook.
            </p>
            <div className="flex gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <Download className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-medium text-green-900 dark:text-green-200">Export Options:</h3>
                <ul className="text-sm text-green-700 dark:text-green-300 mt-1 space-y-1">
                  <li>Individual statement (balance sheet, income statement, etc.)</li>
                  <li>Complete financial statement package</li>
                  <li>Consolidated trial balance detail</li>
                  <li>NCI movement schedule</li>
                  <li>Intercompany elimination summary</li>
                </ul>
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
                <Link to="/docs/consolidation/ic-cockpit" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Intercompany Cockpit
                </Link>
              </li>
              <li>
                <Link to="/docs/consolidation/nci" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                  <Layers className="w-4 h-4" /> Non-Controlling Interest
                </Link>
              </li>
            </ul>
            <Link
              to="/docs/consolidation/nci"
              className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Previous: Non-Controlling Interest
            </Link>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
};

export default Statements;
