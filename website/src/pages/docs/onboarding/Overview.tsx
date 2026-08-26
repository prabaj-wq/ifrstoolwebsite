import { Link } from 'react-router-dom';
import {
  Rocket,
  ArrowRight,
  CheckCircle,
  Clock,
  BookOpen,
  Users,
  Building2,
  Settings,
  Shield,
} from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const prerequisites = [
  { icon: Building2, title: 'Legal Entity Information', description: 'Company registration details, tax IDs, and jurisdiction data.' },
  { icon: Settings, title: 'Accounting Preferences', description: 'Chart of accounts structure, fiscal year-end, and base currency.' },
  { icon: Users, title: 'User Roster', description: 'List of team members who need access and their role assignments.' },
  { icon: Shield, title: 'Security Requirements', description: 'SSO provider details, MFA policy, and IP allowlist if applicable.' },
];

const steps = [
  { title: 'Company Setup', path: '/docs/onboarding/company-setup', description: 'Create your first company and configure fiscal periods, currencies, and chart of accounts.' },
  { title: 'Users & Permissions', path: '/docs/onboarding/users', description: 'Invite team members, assign roles, and configure RBAC permissions.' },
];

export default function Overview() {
  return (
    <DocLayout title="Onboarding — Overview">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          <div className="border-l-4 border-sea-400 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Rocket className="w-8 h-8 text-sea-400" />
              <h1 className="text-3xl font-bold text-white">
                Onboarding — Overview
              </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl">
              Welcome to IFRS Tool. This onboarding guide walks you through the essential steps
              to get your account, company, and team configured so you can start using the platform
              for lease accounting, consolidation, and financial reporting.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-sea-400" />
              What You Will Achieve
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'A fully configured company with fiscal year and currency settings',
                'Chart of accounts mapped to your reporting framework',
                'Team members invited with appropriate role-based access',
                'Security policies enforced including 2FA and session controls',
                'Integration connections to your ERP or data sources',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-sea-400" />
              Estimated Time
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The full onboarding process typically takes <strong className="text-white">15–30 minutes</strong> depending on
              the complexity of your entity structure and the number of users you need to invite.
              You can complete the steps in a single session or return later — progress is saved automatically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-sea-400" />
              Prerequisites
            </h2>
            <p className="text-gray-400 mb-4">
              Before starting, gather the following information to streamline the setup process:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {prerequisites.map((item) => (
                <div key={item.title} className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <item.icon className="w-5 h-5 text-sea-400 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-white">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-3">Onboarding Steps</h2>
            <div className="space-y-3">
              {steps.map((page, i) => (
                <Link
                  key={i}
                  to={page.path}
                  className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
                >
                  <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  <div>
                    <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                      {page.title}
                    </div>
                    <div className="text-gray-500 text-sm">{page.description}</div>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              to="/docs/onboarding/company-setup"
              className="inline-flex items-center gap-2 mt-6 text-sea-400 hover:text-sea-300 font-medium"
            >
              Start with Company Setup <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
}
