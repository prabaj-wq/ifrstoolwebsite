import { Link } from 'react-router-dom';
import {
  Shield,
  ArrowRight,
  CheckCircle,
  Lock,
  Key,
  Eye,
  Clock,
  AlertTriangle,
  Settings,
} from 'lucide-react';
import DocLayout from '../../../components/DocLayout';
import AnimatedSection from '../../../components/AnimatedSection';

const securityFeatures = [
  {
    icon: Key,
    title: 'Authentication Settings',
    description: 'Configure password policies including minimum length, complexity requirements, and expiration intervals. Enable account lockout after failed login attempts and set session timeout durations. Supports LDAP and Active Directory integration for centralised credential management.',
  },
  {
    icon: Lock,
    title: 'Two-Factor Authentication',
    description: 'Enforce 2FA globally or per role. Supported methods include TOTP authenticator apps, SMS verification, and FIDO2 hardware security keys. Configure backup codes for account recovery and set device trust duration to balance security with user convenience.',
  },
  {
    icon: Eye,
    title: 'Session Management',
    description: 'Define maximum session lifetime, idle timeout, and concurrent session limits. View and terminate active sessions across all devices from the administration console. Configure session recording for privileged users to maintain a complete access log.',
  },
  {
    icon: AlertTriangle,
    title: 'Rate Limiting',
    description: 'Protect against brute-force and credential-stacking attacks with configurable rate limits on login, API, and password reset endpoints. Set thresholds per IP address and per user account with automatic lockout escalation.',
  },
  {
    icon: Clock,
    title: 'Audit Trails',
    description: 'Every user action, configuration change, and data modification is recorded with timestamp, user identity, source IP, and before/after values. Audit logs are immutable, exported to SIEM systems, and retained for configurable periods.',
  },
];

const complianceItems = [
  { title: 'SOC 2 Type II', desc: 'Controls mapped to Trust Services Criteria for security, availability, and confidentiality.' },
  { title: 'GDPR', desc: 'Data processing agreements, right-to-erasure workflows, and consent tracking built in.' },
  { title: 'ISO 27001', desc: 'Information security management controls documented and enforced through platform policies.' },
  { title: 'SOX Compliance', desc: 'Segregation of duties, change management logging, and approval workflows for financial data.' },
];

export default function Security() {
  return (
    <DocLayout title="Administration — Security Settings">
      <AnimatedSection>
        <div className="flex flex-col gap-8">
          <div className="border-l-4 border-sea-400 pl-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-8 h-8 text-sea-400" />
              <h1 className="text-3xl font-bold text-white">
                Administration — Security Settings
              </h1>
            </div>
            <p className="text-lg text-gray-300 max-w-3xl">
              The Security Settings module provides comprehensive control over authentication,
              authorisation, session management, and audit logging. Configure these settings to meet
              your organisation's security policies and regulatory compliance requirements.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-sea-400" />
              Security Features
            </h2>
            <div className="space-y-6">
              {securityFeatures.map((feature, i) => (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                      <feature.icon className="w-4.5 h-4.5 text-sea-400" />
                    </div>
                    <h3 className="text-white font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Settings className="w-6 h-6 text-sea-400" />
              Compliance Mapping
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {complianceItems.map((item) => (
                <div key={item.title} className="glass rounded-xl p-4">
                  <h3 className="text-white font-medium mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 className="text-xl font-semibold text-white mb-3">Related Pages</h2>
            <div className="space-y-3">
              <Link
                to="/docs/admin/settings"
                className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
              >
                <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    System Settings
                  </div>
                  <div className="text-gray-500 text-sm">Configure company defaults, fiscal periods, and integrations.</div>
                </div>
              </Link>
              <Link
                to="/docs/onboarding/users"
                className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
              >
                <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    Users & Permissions
                  </div>
                  <div className="text-gray-500 text-sm">Manage users, roles, and access control.</div>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </AnimatedSection>
    </DocLayout>
  );
}
