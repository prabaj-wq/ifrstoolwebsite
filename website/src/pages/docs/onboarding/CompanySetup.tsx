import { Link } from 'react-router-dom';
import {
  Building2,
  ArrowRight,
  CheckCircle,
  Calendar,
  Globe,
  BookOpen,
  Layers,
  Settings,
} from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const configurationSteps = [
  {
    icon: Building2,
    title: 'Create Your Company',
    description: 'Navigate to Administration > Companies and click "New Company". Enter the legal name, registration number, and tax identification number. Select the jurisdiction and primary reporting framework (IFRS, US GAAP, or local GAAP).',
  },
  {
    icon: Calendar,
    title: 'Fiscal Year Configuration',
    description: 'Set your fiscal year-end date and select the fiscal year type — calendar year (Jan–Dec) or custom period. Define the number of reporting periods (12 or 13 for 4-4-5 calendars). The system will auto-generate period boundaries based on your selection.',
  },
  {
    icon: Globe,
    title: 'Currency Setup',
    description: 'Choose the base currency for the company. Add additional currencies if you operate in multiple jurisdictions. Configure exchange rate sources — manual entry, central bank feeds, or API integration. Set default rounding rules for each currency.',
  },
  {
    icon: BookOpen,
    title: 'Chart of Accounts',
    description: 'Import a standard chart of accounts from the templates library or build a custom structure. Map account groups to financial statement line items. Configure account types (balance sheet, P&L, statistical) and set posting rules for automated journal entries.',
  },
  {
    icon: Layers,
    title: 'Entity Structure',
    description: 'For group operations, define the entity hierarchy by adding subsidiaries, branches, and divisions. Set ownership percentages and consolidation methods for each entity. Configure intercompany relationships and transfer pricing rules.',
  },
];

export default function CompanySetup() {
  return (
    <DocLayout title="Onboarding — Company Setup">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          <div className="border-l-4 border-sea-400 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Settings className="w-8 h-8 text-sea-400" />
              <h1 className="text-3xl font-bold text-white">
                Onboarding — Company Setup
              </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl">
              Setting up your company correctly from the start ensures accurate financial reporting
              and smooth day-to-day operations. This guide walks through each configuration step
              with detailed explanations and best practices.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-sea-400" />
              Step-by-Step Configuration
            </h2>
            <div className="space-y-6">
              {configurationSteps.map((step, i) => (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <step.icon className="w-4.5 h-4.5 text-sea-400" />
                    </div>
                    <h3 className="text-white font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              Fiscal Period Best Practices
            </h2>
            <div className="glass rounded-xl p-6">
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                  Align fiscal periods with your parent company reporting calendar for group consolidation.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                  Lock historical periods immediately after period-end close to prevent accidental changes.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                  Use a 13-period calendar only if your industry standard requires 4-4-5 week reporting.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                  Configure recurring close checklists to standardise period-end procedures across entities.
                </li>
              </ul>
            </div>
          </section>

          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-3">Next Step</h2>
            <Link
              to="/docs/onboarding/users"
              className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group inline-flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              <div>
                <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                  Users & Permissions
                </div>
                <div className="text-gray-500 text-sm">Invite your team and configure role-based access.</div>
              </div>
            </Link>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
}
