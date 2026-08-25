import { Link } from 'react-router-dom'
import {
  Shield,
  Lock,
  KeyRound,
  Fingerprint,
  LogIn,
  Users,
  Building2,
  ClipboardList,
  ArrowRight,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const authMethods = [
  {
    icon: Lock,
    title: 'Email & Password',
    description:
      'Standard email and password authentication with secure hashing. Passwords are never stored in plain text. Account lockout protects against brute-force attempts.',
  },
  {
    icon: LogIn,
    title: 'Single Sign-On (SSO)',
    description:
      'Sign in with your Google or Microsoft account. SSO is configured per company and supports enterprise identity providers. No separate password required.',
  },
]

const mfaMethods = [
  {
    icon: KeyRound,
    title: 'Two-Factor Authentication (2FA)',
    description:
      'Add a second layer of security with TOTP-based 2FA. Scan a QR code with your authenticator app (Google Authenticator, Authy, etc.) and enter the 6-digit code on each login.',
  },
  {
    icon: Fingerprint,
    title: 'Passkeys (WebAuthn)',
    description:
      'Go passwordless with passkeys. Register your device (laptop, phone, security key) and authenticate with biometrics or a PIN. Passkeys are phishing-resistant and more secure than passwords.',
  },
]

const rbac = [
  {
    title: 'Custom Roles & Permissions',
    description:
      'Create roles tailored to your organisation — Controller, Analyst, Auditor, Admin, or any custom combination. Permissions are assigned per module and per action: view, create, edit, delete, and approve.',
  },
  {
    title: 'User Management',
    description:
      'Invite users by email, assign roles, and deactivate accounts. Changes take effect immediately. Users see only the companies and modules their role permits.',
  },
]

const isolation = [
  {
    icon: Building2,
    title: 'Company Isolation',
    description:
      'Each company is a fully isolated tenant. Users, data, configurations, and audit trails are completely separate. Switching companies changes your entire context — nothing crosses between tenants.',
  },
  {
    icon: ClipboardList,
    title: 'Audit Trails',
    description:
      'Every action — login, data change, journal posting, report export — is logged with timestamp, user identity, and details. Audit logs are immutable and available for review at any time.',
  },
]

export default function SecurityDoc() {
  return (
    <DocLayout title="Security">
      <p className="text-gray-300 text-lg leading-relaxed mb-10">
        The IFRS Tool is built with security at every layer — from authentication and access
        control to data isolation and audit logging. The platform is designed to meet the
        compliance requirements of finance teams handling sensitive financial data.
      </p>

      {/* Authentication */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Shield className="w-6 h-6 text-sea-400" />
          Authentication
        </h2>
        <p className="text-gray-400 mb-5 leading-relaxed">
          Multiple authentication methods are supported. Choose the combination that fits
          your security requirements.
        </p>
        <div className="space-y-3">
          {authMethods.map((method, i) => {
            const Icon = method.icon
            return (
              <div key={i} className="glass rounded-xl p-5 flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{method.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* MFA & Passkeys */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5">Multi-Factor & Passwordless</h2>
        <div className="space-y-3">
          {mfaMethods.map((method, i) => {
            const Icon = method.icon
            return (
              <div key={i} className="glass rounded-xl p-5 flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{method.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* RBAC */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5 flex items-center gap-2">
          <Users className="w-6 h-6 text-sea-400" />
          Role-Based Access Control
        </h2>
        <div className="space-y-3">
          {rbac.map((item, i) => (
            <div key={i} className="glass rounded-xl p-5">
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Isolation & Audit */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-5">Data Isolation & Audit</h2>
        <div className="space-y-3">
          {isolation.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="glass rounded-xl p-5 flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-sea-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-5">Related Topics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/platform-overview"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Platform Overview
              </div>
              <div className="text-gray-500 text-sm">Architecture and security layers</div>
            </div>
          </Link>
          <Link
            to="/docs/admin/settings"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Settings
              </div>
              <div className="text-gray-500 text-sm">Configure authentication and SSO</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
