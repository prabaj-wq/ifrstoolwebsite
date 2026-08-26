import { Link } from 'react-router-dom';
import {
  Users as UsersIcon,
  ArrowRight,
  CheckCircle,
  Shield,
  Key,
  Lock,
  UserPlus,
  Settings,
} from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const userManagementSteps = [
  {
    icon: UserPlus,
    title: 'Adding Users',
    description: 'Navigate to Administration > Users and click "Invite User". Enter their email address, assign a department, and select an initial role. The user receives an email invitation with a secure link to set their password and complete registration.',
  },
  {
    icon: Shield,
    title: 'Creating Roles',
    description: 'Roles define what actions a user can perform. Go to Administration > Roles and create custom roles by selecting granular permissions. Use the built-in templates (Admin, Controller, Analyst, Viewer) as starting points and customise them for your organisation.',
  },
  {
    icon: Key,
    title: 'RBAC Permissions',
    description: 'Role-Based Access Control ensures users only see and modify data relevant to their responsibilities. Permissions are organised by module (IFRS 16, Consolidation, Reporting) and action (View, Create, Edit, Delete, Approve). Entity-level restrictions can limit access to specific subsidiaries.',
  },
  {
    icon: Lock,
    title: 'SSO Setup',
    description: 'For enterprise deployments, configure Single Sign-On via SAML 2.0 or OpenID Connect. Enter your identity provider metadata URL, configure attribute mapping for user attributes, and enable Just-in-Time provisioning to auto-create users on first login.',
  },
  {
    icon: Settings,
    title: 'Two-Factor Authentication',
    description: 'Enforce 2FA across the organisation or per role. Supported methods include authenticator apps (TOTP), SMS codes, and hardware security keys. Configure grace periods for new users to set up their 2FA devices.',
  },
];

const roleTemplates = [
  { role: 'Administrator', access: 'Full access to all modules, settings, and user management.', use: 'IT leads, platform administrators.' },
  { role: 'Financial Controller', access: 'Full access to accounting modules, period close, and reporting.', use: 'Group controllers, finance managers.' },
  { role: 'Accountant', access: 'Create and edit entries, run reports, no system settings access.', use: 'Team accountants, AP/AR staff.' },
  { role: 'Analyst', access: 'View-only access to dashboards, reports, and consolidated data.', use: 'FP&A analysts, management reporting.' },
  { role: 'Auditor', access: 'Read-only access with full audit trail visibility.', use: 'Internal and external auditors.' },
];

export default function Users() {
  return (
    <DocLayout title="Onboarding — Users & Permissions">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          <div className="border-l-4 border-sea-400 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <UsersIcon className="w-8 h-8 text-sea-400" />
              <h1 className="text-3xl font-bold text-white">
                Onboarding — Users & Permissions
              </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl">
              Proper user and permission configuration is critical for data security and operational
              efficiency. This guide covers inviting users, defining roles, and enforcing security
              policies through RBAC, SSO, and two-factor authentication.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-sea-400" />
              Setup Walkthrough
            </h2>
            <div className="space-y-6">
              {userManagementSteps.map((step, i) => (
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
              Built-in Role Templates
            </h2>
            <div className="space-y-3">
              {roleTemplates.map((r) => (
                <div key={r.role} className="glass rounded-xl p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <h3 className="text-white font-medium">{r.role}</h3>
                    <span className="text-xs bg-sea-400/10 text-sea-400 px-2 py-0.5 rounded-full w-fit">
                      Template
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-1">{r.access}</p>
                  <p className="text-gray-500 text-xs">Best for: {r.use}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-3">Related Documentation</h2>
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
                  <div className="text-gray-500 text-sm">Advanced security configuration and audit trails.</div>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
}
