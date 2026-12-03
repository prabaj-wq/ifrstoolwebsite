import { useState, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Menu, X, ChevronDown, BookOpen } from 'lucide-react'

interface DocLayoutProps {
  children: ReactNode
  title: string
}

const sidebarSections = [
  {
    title: 'GETTING STARTED',
    items: [
      { name: 'Getting Started', path: '/docs/getting-started' },
      { name: 'Platform Overview', path: '/docs/platform' },
    ],
  },
  {
    title: 'ONBOARDING',
    items: [
      { name: 'Onboarding Overview', path: '/docs/onboarding' },
      { name: 'Company Setup', path: '/docs/onboarding/company-setup' },
      { name: 'Users & Permissions', path: '/docs/onboarding/users' },
    ],
  },
  {
    title: 'IFRS 16 LEASES',
    items: [
      { name: 'Overview', path: '/docs/ifrs-16' },
      { name: 'Getting Started', path: '/docs/ifrs-16/getting-started' },
      { name: 'Lease Creation', path: '/docs/ifrs-16/lease-creation' },
      { name: 'Measurement', path: '/docs/ifrs-16/measurement' },
      { name: 'Events & Modifications', path: '/docs/ifrs-16/events' },
      { name: 'Journals & Reporting', path: '/docs/ifrs-16/journals' },
      { name: 'Scenarios', path: '/docs/ifrs-16/scenarios' },
      { name: 'Lessor Accounting', path: '/docs/ifrs-16/lessor' },
    ],
  },
  {
    title: 'CONSOLIDATION',
    items: [
      { name: 'Overview', path: '/docs/consolidation-overview' },
      { name: 'Ownership & OSR', path: '/docs/consolidation/ownership' },
      { name: 'IC Cockpit', path: '/docs/consolidation/ic-cockpit' },
      { name: 'NCI', path: '/docs/consolidation/nci' },
      { name: 'Financial Statements', path: '/docs/consolidation/statements' },
    ],
  },
  {
    title: 'OFFICE INTEGRATIONS',
    items: [
      { name: 'Overview', path: '/docs/office-integrations' },
      { name: 'Excel', path: '/docs/office-integrations/excel' },
      { name: 'Word', path: '/docs/office-integrations/word' },
      { name: 'PowerPoint', path: '/docs/office-integrations/powerpoint' },
      { name: 'Formulas & Auto-Update', path: '/docs/office-integrations/formulas' },
    ],
  },
  {
    title: 'MODULES',
    items: [
      { name: 'Modules Overview', path: '/docs/modules' },
      { name: 'Consolidation (Legacy)', path: '/docs/consolidation' },
      { name: 'Reporting', path: '/docs/reporting' },
      { name: 'Excel Integration', path: '/docs/excel' },
      { name: 'AI Assistant', path: '/docs/ai' },
      { name: 'Security', path: '/docs/security' },
      { name: 'Mobile', path: '/docs/mobile' },
    ],
  },
  {
    title: 'ADMINISTRATION',
    items: [
      { name: 'Settings', path: '/docs/admin/settings' },
      { name: 'Security Settings', path: '/docs/admin/security' },
      { name: 'Version History', path: '/docs/versions' },
    ],
  },
]

const allPages = sidebarSections.flatMap(section => section.items)

export default function DocLayout({ children, title }: DocLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>(
    sidebarSections.map(s => s.title)
  )
  const location = useLocation()

  const currentIndex = allPages.findIndex(p => p.path === location.pathname)
  const prevPage = currentIndex > 0 ? allPages[currentIndex - 1] : null
  const nextPage = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null

  const breadcrumbs = (() => {
    for (const section of sidebarSections) {
      const match = section.items.find(item => item.path === location.pathname)
      if (match) return [section.title, match.name]
    }
    return [title]
  })()

  const toggleSection = (title: string) => {
    setExpandedSections(prev =>
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a] pt-20">
      <div className="flex">
        {/* Mobile Overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <motion.aside
          className={`fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)] w-[280px] z-50 overflow-hidden
            glass border-r border-white/5 transition-transform lg:transition-none
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          <div className="h-full overflow-y-auto p-4 space-y-1">
            <div className="flex items-center gap-2 px-3 py-2 mb-4">
              <BookOpen className="w-5 h-5 text-sea-400" />
              <span className="font-semibold text-white">Documentation</span>
            </div>

            {sidebarSections.map(section => (
              <div key={section.title} className="mb-2">
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-gray-400 hover:text-sea-400 transition-colors uppercase tracking-wider"
                >
                  {section.title}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      expandedSections.includes(section.title) ? 'rotate-0' : '-rotate-90'
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expandedSections.includes(section.title) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {section.items.map(item => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setSidebarOpen(false)}
                          className={`block px-4 py-2 text-sm rounded-lg transition-all ml-2 ${
                            location.pathname === item.path
                              ? 'text-sea-400 bg-sea-400/10 font-medium'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Breadcrumbs */}
          <div className="px-6 py-4 flex items-center gap-2 text-sm text-gray-400 border-b border-white/5">
            <Link to="/docs/getting-started" className="hover:text-sea-400 transition-colors">Docs</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5" />
                <span className={i === breadcrumbs.length - 1 ? 'text-white' : 'text-gray-400'}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>

          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-white/5">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-white truncate">{title}</h1>
            <div className="w-9" />
          </div>

          {/* Content */}
          <div className="px-6 lg:px-12 py-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">{title}</h1>
            {children}

            {/* Prev / Next Navigation */}
            <div className="mt-16 pt-8 border-t border-white/5 flex gap-4">
              {prevPage ? (
                <Link
                  to={prevPage.path}
                  className="flex-1 glass rounded-xl p-4 hover:border-sea-400/30 transition-all group"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                    <ChevronLeft className="w-3.5 h-3.5 group-hover:text-sea-400 transition-colors" />
                    Previous
                  </div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    {prevPage.name}
                  </div>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
              {nextPage ? (
                <Link
                  to={nextPage.path}
                  className="flex-1 glass rounded-xl p-4 hover:border-sea-400/30 transition-all group text-right"
                >
                  <div className="flex items-center justify-end gap-2 text-xs text-gray-400 mb-1">
                    Next
                    <ChevronRight className="w-3.5 h-3.5 group-hover:text-sea-400 transition-colors" />
                  </div>
                  <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                    {nextPage.name}
                  </div>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
