import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Shield, Zap } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'Solutions',
    path: '/features',
    children: [
      { name: 'Features Overview', path: '/features' },
      { name: 'IFRS 16 Lease Accounting', path: '/solutions/ifrs16' },
      { name: 'IFRS Consolidation', path: '/solutions/consolidation' },
      { name: 'IFRS 3 PPA', path: '/solutions/ppa' },
      { name: 'IAS 36 Impairment', path: '/solutions/ias36' },
      { name: 'AI Intelligence', path: '/solutions/ai' },
      { name: 'OS Desktop', path: '/solutions/os-desktop' },
    ],
  },
  { name: 'Modules', path: '/modules' },
  { name: 'Integrations', path: '/integrations' },
  { name: 'Who We Serve', path: '/who-we-serve' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Comparison', path: '/comparison' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3 shadow-lg shadow-black/20' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center shadow-lg shadow-sea-500/20 group-hover:shadow-sea-500/40 transition-shadow">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">All in One</span>
              <span className="text-lg font-light text-sea-400 ml-1">Company</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.children && setHoveredDropdown(link.name)}
                onMouseLeave={() => setHoveredDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    location.pathname === link.path || (link.children && link.children.some(c => location.pathname === c.path))
                      ? 'text-sea-400 bg-sea-400/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                  {link.children && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>

                <AnimatePresence>
                  {link.children && hoveredDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 glass rounded-xl overflow-hidden shadow-xl shadow-black/30"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-sea-400/10 transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="btn-primary text-sm flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Get Started
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass mt-2 mx-4 rounded-xl overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === link.path ? 'text-sea-400 bg-sea-400/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.children && (
                    <div className="pl-6">
                      {link.children.map((child) => (
                        <Link key={child.path} to={child.path} className="block px-4 py-2 text-xs text-gray-400 hover:text-sea-400 transition-colors">
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 px-4">
                <Link to="/contact" className="btn-primary text-sm w-full block text-center">Get Started</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
