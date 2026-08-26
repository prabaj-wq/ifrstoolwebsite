import { Link } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  ArrowRight,
  CheckCircle,
  Building2,
  Calendar,
  Globe,
  Cpu,
  Plug,
} from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const settingSections = [
  {
    icon: Building2,
    title: 'Company Settings',
    description: 'Manage legal entity details, registration numbers, tax IDs, and jurisdiction-specific reporting requirements. Configure display names, logos, and contact information used across the platform and in exported reports.',
  },
  {
    icon: Calendar,
    title: 'Fiscal Periods',
    description: 'View and manage all fiscal periods for the active company. Lock or unlock periods, adjust period boundaries, and configure special periods for year-end adjustments. Set automated close reminders and define the period-end approval workflow.',
  },
  {
    icon: Globe,
    title: 'Currency Rates',
    description: 'Configure exchange rate sources including central bank feeds, manual rates, and API providers (ECB, Federal Reserve, Bloomberg). Set default conversion methods (closing rate, average rate, historical rate) and enable automatic rate updates on a daily or weekly schedule.',
  },
  {
    icon: Cpu,
    title: 'AI Provider Configuration',
    description: 'Connect your preferred AI provider for intelligent data analysis, anomaly detection, and natural language querying. Configure API keys, set model preferences, define usage limits, and enable or disable AI features per module and user role.',
  },
  {
    icon: Plug,
    title: 'Integration Settings',
    description: 'Manage connections to external systems including ERP platforms (SAP, Oracle, NetSuite), banking feeds, and reporting tools. Configure API keys, webhooks, data mapping rules, and sync schedules for each integration.',
  },
];

export default function Settings() {
  return (
    <DocLayout title="Administration — System Settings">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          <div className="border-l-4 border-sea-400 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <SettingsIcon className="w-8 h-8 text-sea-400" />
              <h1 className="text-3xl font-bold text-white">
                Administration — System Settings
              </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl">
              System Settings provides a centralised location for configuring all platform-level
              options. Changes here affect the entire organisation and require administrator
              privileges. Each section is designed to be self-contained with clear descriptions
              and validation rules.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-sea-400" />
              Configuration Sections
            </h2>
            <div className="space-y-6">
              {settingSections.map((section, i) => (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <section.icon className="w-4.5 h-4.5 text-sea-400" />
                    </div>
                    <h3 className="text-white font-semibold">{section.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{section.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              Configuration Checklist
            </h2>
            <div className="glass rounded-xl p-6">
              <ul className="space-y-3 text-gray-300 text-sm">
                {[
                  'Verify company legal details match your registration documents.',
                  'Set fiscal year-end before creating any transactions or journal entries.',
                  'Configure at least one exchange rate source if operating in multiple currencies.',
                  'Test AI provider connectivity before enabling AI-powered features.',
                  'Validate integration mappings with a small data sample before full sync.',
                  'Review and confirm all settings before the first period-end close.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-3">Related Pages</h2>
            <div className="space-y-3">
              <Link
                to="/docs/admin/security"
                className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
              >
                <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    Security Settings
                  </div>
                  <div className="text-gray-500 text-sm">Authentication, 2FA, and audit trail configuration.</div>
                </div>
              </Link>
              <Link
                to="/docs/onboarding/company-setup"
                className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
              >
                <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    Company Setup
                  </div>
                  <div className="text-gray-500 text-sm">Initial company creation and fiscal year configuration.</div>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
}
