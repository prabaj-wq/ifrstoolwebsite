import { Link } from 'react-router-dom'
import {
  Monitor, FolderOpen, Calculator, FileText, Mail, MessageSquare,
  Image, Film, Settings, Search, Layout, Shield, Palette, Maximize2,
  Grid3X3, Layers, Zap, ArrowRight, Cpu, Move, MousePointer2,
  WindowMaximize, PanelLeft, ChevronRight, Globe, Briefcase, Presentation,
  Store, Wrench, BookOpen, SlidersHorizontal, Music
} from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

const apps = [
  { icon: FolderOpen, name: 'Finder', desc: 'Full virtual file manager with folders, files, tree view, breadcrumbs, search, sharing, and trash.' },
  { icon: Shield, name: 'Admin Panel', desc: 'System administration, user management, and platform configuration.' },
  { icon: Store, name: 'App Store', desc: 'Discover and install additional applications for your desktop.' },
  { icon: Calculator, name: 'Calculator', desc: 'Standard and scientific calculator with history.' },
  { icon: Layout, name: 'Diagram Editor', desc: 'Visual diagram and flowchart creation tool.' },
  { icon: BookOpen, name: 'DocSpace', desc: 'Full document editing suite powered by OnlyOffice integration.' },
  { icon: Cpu, name: 'Generation Engine', desc: 'AI-powered content generation and automation engine.' },
  { icon: Image, name: 'Image Viewer', desc: 'View, zoom, and organize images with EXIF support.' },
  { icon: Mail, name: 'Mail', desc: 'Desktop email client with folder management and composition.' },
  { icon: MessageSquare, name: 'Messenger', desc: 'Real-time messaging and communication hub.' },
  { icon: FileText, name: 'Office Editor', desc: 'Word processing, spreadsheets, and presentations.' },
  { icon: Settings, name: 'Settings', desc: 'Customize themes, wallpapers, sounds, dock, and system preferences.' },
  { icon: Presentation, name: 'PDF Viewer', desc: 'Render, navigate, and annotate PDF documents.' },
  { icon: Film, name: 'Video Viewer', desc: 'Play and manage video files with playback controls.' },
  { icon: Globe, name: 'Browser', desc: 'Integrated web browser for browsing within the desktop.' },
]

const windowFeatures = [
  { icon: Maximize2, title: 'Full Window Controls', desc: 'Minimize, maximize, close, and resize any window. Drag title bars to reposition.' },
  { icon: Layers, title: 'Z-Index Stacking', desc: 'Click any window to bring it to the front. Visual layering for overlapping apps.' },
  { icon: PanelLeft, title: 'Taskbar & Dock', desc: 'Running apps appear in the taskbar. Pinned apps live in the dock for quick launch.' },
  { icon: Move, title: 'Alt-Tab Switcher', desc: 'Keyboard-driven app switcher for fast navigation between open windows.' },
]

const customizationOptions = [
  { icon: Palette, title: 'Theme Engine', desc: 'Choose from light, dark, or custom themes with accent color selection.' },
  { icon: Monitor, title: 'Wallpaper Gallery', desc: 'Select from curated wallpapers or set your own. Changes apply instantly.' },
  { icon: Music, title: 'Sound Effects', desc: 'Configurable sound feedback for window actions, notifications, and interactions.' },
  { icon: SlidersHorizontal, title: 'Dock Configuration', desc: 'Pin, unpin, and reorder dock items. Adjust dock position and behavior.' },
]

const enterpriseFeatures = [
  { icon: Layers, title: 'Multi-Monitor Support', desc: 'Connect and sync multiple desktop instances via BroadcastChannel. Arrange displays for extended workflows.' },
  { icon: Wrench, title: 'Keyboard Shortcuts', desc: 'Full keyboard navigation with customizable shortcuts. Cmd+K opens Spotlight, Ctrl+Tab cycles windows.' },
  { icon: Shield, title: 'Security Isolation', desc: 'Each desktop instance runs in its own sandbox. File operations are scoped and permissions-controlled.' },
]

export default function OSDesktopProduct() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <AnimatedSection className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-sea-400 uppercase tracking-wider"
          >
            OS Desktop
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Your Desktop.<br />
            <span className="gradient-text">Your Way.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A macOS-inspired desktop environment that runs entirely in your browser.
            Wallpapers, taskbar, dock, window management — all there, no installation required.
          </p>
        </AnimatedSection>

        {/* Desktop Environment Visual */}
        <AnimatedSection className="mb-24">
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sea-400/5 via-transparent to-sea-400/5" />
            <div className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">01</span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">A Real Desktop, In Your Browser</h2>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    The OS Desktop recreates a familiar desktop experience — wallpaper background,
                    a menu bar at the top, a taskbar showing running apps, a dock at the bottom,
                    and windows you can freely move, resize, and stack.
                  </p>
                  <ul className="space-y-3 text-gray-400 text-sm">
                    {['Global menu bar with app-specific menus', 'Wallpaper selector in Settings', 'Dock with pinned and running apps', 'Taskbar with minimize/maximize indicators'].map(item => (
                      <li key={item} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-sea-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gray-900/60 rounded-2xl border border-white/5 p-6 font-mono text-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-gray-500 ml-2 text-xs">OS Desktop</span>
                  </div>
                  <div className="space-y-2 text-gray-400">
                    <div className="text-sea-400">{'>'} Window Management</div>
                    <div className="pl-4">Move, resize, minimize, maximize, close</div>
                    <div className="pl-4">Z-index stacking & alt-tab switcher</div>
                    <div className="text-sea-400 mt-2">{'>'} File System</div>
                    <div className="pl-4">Virtual filesystem with folders & files</div>
                    <div className="pl-4">Upload, download, rename, move, delete</div>
                    <div className="text-sea-400 mt-2">{'>'} Apps</div>
                    <div className="pl-4">15 built-in applications</div>
                    <div className="pl-4">App Store for extensibility</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Built-in Applications */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">02</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">15 Built-in Applications</h2>
            <p className="text-gray-400 text-lg max-w-2xl">A complete suite of productivity, creative, and system tools ready to use out of the box.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {apps.map((app, i) => (
              <AnimatedSection key={app.name} delay={i * 0.03}>
                <div className="glass-card rounded-xl p-5 h-full group hover:border-sea-400/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0 group-hover:bg-sea-400/20 transition-colors">
                      <app.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1">{app.name}</h3>
                      <p className="text-xs text-gray-400 leading-relaxed">{app.desc}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Finder Deep Dive */}
        <AnimatedSection className="mb-24">
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">03</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">Finder: Complete File Management</h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  The Finder is more than a file browser — it's a full virtual filesystem with
                  tree navigation, breadcrumbs, search, file sharing, trash with restore, and
                  direct OnlyOffice document integration.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Tree view navigation',
                    'Breadcrumb path display',
                    'Global file search',
                    'Upload & download files',
                    'Rename, move, delete',
                    'File sharing & permissions',
                    'Trash & restore',
                    'OnlyOffice integration',
                  ].map(feature => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-gray-400">
                      <MousePointer2 className="w-3.5 h-3.5 text-sea-400 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-900/60 rounded-2xl border border-white/5 p-6">
                <div className="flex items-center gap-2 mb-4 text-gray-500 text-xs font-mono">
                  <FolderOpen className="w-4 h-4" /> Virtual Filesystem
                </div>
                <div className="space-y-1.5 font-mono text-xs text-gray-400">
                  <div className="text-white">📁 Documents</div>
                  <div className="pl-4">📄 quarterly-report.xlsx</div>
                  <div className="pl-4">📄 lease-agreement.pdf</div>
                  <div className="pl-4">📁 Presentations</div>
                  <div className="pl-8">📊 board-meeting.pptx</div>
                  <div className="text-white mt-2">📁 Financial Data</div>
                  <div className="pl-4">📁 IFRS 16</div>
                  <div className="pl-8">📄 lease-register.xlsx</div>
                  <div className="pl-4">📁 Consolidation</div>
                  <div className="pl-8">📄 group-trial-balance.xlsx</div>
                  <div className="text-white mt-2">📁 Shared</div>
                  <div className="pl-4">📄 team-notes.docx</div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Window Management */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">04</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Window Management</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Full control over how apps appear and interact on your desktop.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {windowFeatures.map((feat, i) => (
              <AnimatedSection key={feat.title} delay={i * 0.05}>
                <div className="glass-card rounded-2xl p-6 h-full text-center group hover:border-sea-400/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-sea-400/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-sea-400/20 transition-colors">
                    <feat.icon className="w-6 h-6 text-sea-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Customization */}
        <AnimatedSection className="mb-24">
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <div className="mb-8">
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">05</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Make It Yours</h2>
              <p className="text-gray-400 text-lg max-w-2xl">Deep customization without leaving the browser.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {customizationOptions.map((opt, i) => (
                <AnimatedSection key={opt.title} delay={i * 0.05}>
                  <div className="bg-gray-900/40 rounded-xl p-5 h-full border border-white/5 hover:border-sea-400/20 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-3">
                      <opt.icon className="w-5 h-5 text-sea-400" />
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1">{opt.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{opt.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Enterprise Features */}
        <AnimatedSection className="mb-24">
          <div className="mb-10">
            <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">06</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">Enterprise Ready</h2>
            <p className="text-gray-400 text-lg max-w-2xl">Built for teams that need reliability, security, and scale.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {enterpriseFeatures.map((feat, i) => (
              <AnimatedSection key={feat.title} delay={i * 0.05}>
                <div className="glass-card rounded-2xl p-6 h-full group hover:border-sea-400/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4 group-hover:bg-sea-400/20 transition-colors">
                    <feat.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Spotlight Search & Shortcuts */}
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-2xl p-8 group hover:border-sea-400/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center">
                  <Search className="w-5 h-5 text-sea-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Spotlight Search</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-xs text-sea-400 font-mono">Cmd+K</kbd> to
                open Spotlight. Instantly search across all apps, files, and settings from a single
                search bar. Blazing fast with keyboard-driven navigation.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8 group hover:border-sea-400/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center">
                  <Grid3X3 className="w-5 h-5 text-sea-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Widget Grid</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Access a grid of widgets for quick glances — clock, calendar, system info,
                and app shortcuts. Customizable layout with drag-and-drop reordering and
                clipboard history for seamless workflow.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection>
          <div className="glass-card rounded-3xl p-12 text-center glow-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sea-400/10 via-transparent to-sea-400/5" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Experience Your Desktop?
              </h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Open the OS Desktop and start exploring — no downloads, no setup,
                just a full desktop environment in your browser.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                  Book a Demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary inline-flex items-center gap-2">
                  View Pricing <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </div>
  )
}
