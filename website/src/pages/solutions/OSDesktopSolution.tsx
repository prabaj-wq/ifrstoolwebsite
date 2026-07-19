import { Link } from 'react-router-dom'
import {
  Monitor, ArrowRight, CheckCircle2, ChevronRight, Zap, Settings,
  Calculator, Mail, MessageSquare, Search, Map, Grid3X3, AppWindow,
  Layout, Clock, FileText, Shield, Users, Image, Globe, Bell
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const apps = [
  { icon: AppWindow, name: 'Finder', desc: 'Full file manager with sidebar navigation, IFRS modules folder, cloud drives (Google Drive, OneDrive, Dropbox), file operations, preview, and sharing' },
  { icon: Calculator, name: 'Calculator', desc: 'Scientific calculator with equation history, basic and advanced arithmetic operations' },
  { icon: Settings, name: 'Settings', desc: 'macOS-style settings panel: General, Display, Desktop & Dock, Notifications, Users, Accessibility. 8 built-in wallpapers, light/dark mode, brightness control' },
  { icon: Shield, name: 'Admin Panel', desc: 'Admin-only panel for installing/uninstalling apps, uploading custom SVG icons, managing display monitors' },
  { icon: Grid3X3, name: 'App Store', desc: 'Marketplace of 60+ integrations: Zoom, Slack, Teams, Outlook, Google Workspace, Jira, Notion, Miro, ChatGPT, Claude, and more' },
  { icon: Mail, name: 'Mail', desc: 'Full email client with folders (Inbox, Sent, Drafts), compose, search, read/unread, attachments' },
  { icon: MessageSquare, name: 'Messenger', desc: 'Instant messaging with real-time polling, emoji reactions, file attachments, read receipts' },
  { icon: FileText, name: 'Report Generator', desc: 'Generate IFRS 16, IAS 16, IFRS 17, IFRS 9, IFRS 18, IAS 36 reports in Excel, PDF, or CSV' },
]

const osComponents = [
  { name: 'Draggable Windows', desc: 'Every app opens in a draggable, resizable, minimizable, maximizable window' },
  { name: 'macOS Dock', desc: 'Magnification effect on hover, configurable position (bottom/left/right), auto-hide' },
  { name: 'Spotlight Search', desc: 'Cmd+Space search across all windows, apps, and content' },
  { name: 'Alt+Tab Switcher', desc: 'Keyboard shortcut window switching overlay' },
  { name: 'Notification Center', desc: 'Real-time notifications with unread badges, grouped by type' },
  { name: 'Widget Grid', desc: 'KPI cards, charts, calendar, todo list, notes — all customizable' },
  { name: 'Lock Screen', desc: 'Password auth and passkey/WebAuthn support with clock display' },
  { name: 'Multi-Monitor', desc: 'Multi-display management with cross-display session sync via BroadcastChannel' },
]

export default function OSDesktopSolution() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-2 text-sm text-sea-400 mb-4">
            <Link to="/" className="hover:text-sea-300">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/features" className="hover:text-sea-300">Solutions</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">OS Desktop</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Desktop Experience</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                A Desktop Inside
                <br /><span className="gradient-text">Your Browser</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                A macOS-inspired desktop environment that transforms financial software into a familiar, 
                productive workspace. Multiple windows, real-time collaboration, widgets, and 60+ app integrations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">Try It Free <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-sea-400" />Desktop Features</h3>
              <div className="space-y-2">
                {['Draggable & Resizable Windows', 'macOS-Style Dock', 'Spotlight Search (Cmd+Space)', 'Notification Center', 'Multi-Monitor Support', 'Lock Screen with Passkey', 'Widget Grid', 'Alt+Tab Window Switching'].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Built-In Apps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {apps.map((app, i) => (
              <AnimatedSection key={app.name} delay={i * 0.05}>
                <div className="glass-card rounded-2xl p-5 h-full group hover:bg-sea-400/5 transition-colors">
                  <app.icon className="w-8 h-8 text-sea-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-base font-bold text-white mb-1">{app.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{app.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Desktop Components</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {osComponents.map((c) => (
              <div key={c.name} className="glass-card rounded-xl p-4">
                <h4 className="text-sm font-bold text-white mb-1">{c.name}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-2xl font-bold text-white mb-6">Why a Desktop?</h2>
            <p className="text-gray-400 mb-6 max-w-2xl">
              Finance professionals work with multiple windows simultaneously — trial balances, 
              consolidation views, journal entries, reports. The OS Desktop lets you arrange, 
              switch, and collaborate on all of these just like your local desktop.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Multi-Window Productivity', desc: 'Open consolidation, IFRS 16, and reports side by side. Resize, minimize, maximize — just like a real desktop.' },
                { title: 'Real-Time Collaboration', desc: 'See colleague cursors, share windows, take remote control. Built on WebSocket for instant updates.' },
                { title: 'Familiar Experience', desc: 'macOS-style dock, spotlight search, alt-tab switching. Zero learning curve for Mac users.' },
              ].map((f) => (
                <div key={f.title} className="glass-light rounded-xl p-5">
                  <h4 className="text-sm font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Experience the Desktop</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">A familiar, productive workspace built specifically for finance teams.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">Try It Free <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
