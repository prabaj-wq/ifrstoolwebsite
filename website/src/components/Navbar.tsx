import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search, Zap } from 'lucide-react';

interface NavItem { label: string; path: string; }
interface DropdownItem { label: string; path: string; columns?: boolean; }

const productItems: DropdownItem[] = [
  { label: 'Platform Overview', path: '/product/platform' },
  { label: 'OS Desktop', path: '/product/os-desktop' },
  { label: 'AI Assistant', path: '/product/ai' },
  { label: 'Mobile Experience', path: '/product/mobile' },
  { label: 'Security', path: '/product/security' },
  { label: 'Technology', path: '/product/technology' },
];

const moduleItems: DropdownItem[] = [
  { label: 'IFRS 16 Leases', path: '/modules/ifrs16', columns: true },
  { label: 'IAS 16 PP&E', path: '/modules/ias16', columns: true },
  { label: 'Asset Register', path: '/modules/asset-register', columns: true },
  { label: 'Journals', path: '/modules/journals', columns: true },
  { label: 'Consolidation', path: '/modules/consolidation', columns: true },
  { label: 'IC Cockpit', path: '/modules/ic-cockpit', columns: true },
  { label: 'Ownership / OSR', path: '/modules/ownership-osr', columns: true },
  { label: 'NCI', path: '/modules/nci', columns: true },
  { label: 'Goodwill', path: '/modules/goodwill', columns: true },
  { label: 'FX / Currency', path: '/modules/fx-currency', columns: true },
  { label: 'Dashboards', path: '/modules/dashboards', columns: true },
  { label: 'Report Studio', path: '/modules/report-studio', columns: true },
  { label: 'Excel Integration', path: '/modules/excel-integration', columns: true },
  { label: 'Process / Workflow', path: '/modules/process-workflow', columns: true },
];

const navLinks: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Documentation', path: '/docs/getting-started' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Support', path: '/support' },
  { label: 'Versions', path: '/versions' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const renderDropdown = (label: string, items: DropdownItem[]) => (
    <div className="relative" onMouseEnter={() => setOpenDropdown(label)} onMouseLeave={() => setOpenDropdown(null)}>
      <button className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
        {label} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === label ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {openDropdown === label && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.15 }}
            className={`absolute top-full left-0 mt-2 bg-gray-900/95 backdrop-blur-xl border border-gray-800 rounded-xl shadow-2xl py-2 ${items.length > 8 ? 'w-[520px]' : 'w-64'}`}>
            <div className={items.length > 8 ? 'grid grid-cols-2' : ''}>
              {items.map(item => (
                <Link key={item.path} to={item.path} onClick={() => setOpenDropdown(null)}
                  className={`block px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${isActive(item.path) ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const MobileAccordion = ({ label, items }: { label: string; items: DropdownItem[] }) => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full py-2.5 text-sm text-gray-300">
          {label} <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden pl-4">
              {items.map(item => (
                <Link key={item.path} to={item.path}
                  className={`block py-2 text-sm ${isActive(item.path) ? 'text-[#14b89e]' : 'text-gray-400'}`}>
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/5 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-1.5 shrink-0">
            <Zap className="w-5 h-5 text-[#14b89e]" />
            <span className="text-xl font-bold text-white">IFRS<span className="text-[#14b89e]">Tool</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <Link to="/" className={`text-sm transition-colors ${isActive('/') ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>Home</Link>
            {renderDropdown('Product', productItems)}
            {renderDropdown('Modules', moduleItems)}
            {navLinks.filter(l => !['Home'].includes(l.label)).map(link => (
              <Link key={link.path} to={link.path}
                className={`text-sm transition-colors ${isActive(link.path) ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-search'))}
              className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Search">
              <Search className="w-4 h-4" />
            </button>
            <Link to="/contact" className="px-4 py-2 bg-[#14b89e] hover:bg-[#0fa07e] text-white text-sm font-medium rounded-lg transition-colors">
              Request Demo
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-search'))} className="p-2 text-gray-400" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-300" aria-label="Menu">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-gray-950/95 backdrop-blur-xl border-t border-white/5 overflow-hidden">
            <div className="px-4 py-4 space-y-1">
              <Link to="/" className={`block py-2.5 text-sm ${isActive('/') ? 'text-[#14b89e]' : 'text-gray-300'}`}>Home</Link>
              <MobileAccordion label="Product" items={productItems} />
              <MobileAccordion label="Modules" items={moduleItems} />
              {navLinks.filter(l => l.label !== 'Home').map(link => (
                <Link key={link.path} to={link.path}
                  className={`block py-2.5 text-sm ${isActive(link.path) ? 'text-[#14b89e]' : 'text-gray-300'}`}>
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" className="block w-full text-center mt-4 px-4 py-2.5 bg-[#14b89e] text-white text-sm font-medium rounded-lg">
                Request Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}