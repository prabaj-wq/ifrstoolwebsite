import { Link } from 'react-router-dom'
import { Zap, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  Product: [
    { name: 'Features', path: '/features' },
    { name: 'Modules', path: '/modules' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Comparison', path: '/comparison' },
  ],
  Company: [
    { name: 'Who We Serve', path: '/who-we-serve' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Contact', path: '/contact' },
  ],
  Resources: [
    { name: 'Documentation', path: '#' },
    { name: 'API Reference', path: '#' },
    { name: 'Changelog', path: '#' },
    { name: 'Status', path: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-sea-950/20 to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">All in One</span>
                <span className="text-lg font-light text-sea-400 ml-1">Company</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Enterprise-grade EPM platform with IFRS consolidation, lease accounting, financial reporting, 
              AI-powered analytics, and 30+ integrated modules. Built for professional finance teams.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-sea-400" />
                <span>contact@allinonecomp.com</span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-sea-400" />
                <span>Global — Serving 20+ Countries</span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-sea-400" />
                <span>Enterprise Support 24/7</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-sea-400 transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} All in One Company. All rights reserved. Built by Prasana SS.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
