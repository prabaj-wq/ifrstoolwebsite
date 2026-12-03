import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search, Zap } from 'lucide-react';
import MegaMenu from './MegaMenu';
import OfficeMegaMenu from './OfficeMegaMenu';
import ModulesMegaMenu from './ModulesMegaMenu';

interface NavItem { label: string; path: string; }
interface DropdownItem { label: string; path: string; columns?: boolean; }

const productItems: DropdownItem[] = [
  { label: 'Platform Overview', path: '/product/platform' },
  { label: 'All Features', path: '/features' },
  { label: 'OS Desktop', path: '/product/os-desktop' },
  { label: 'AI Assistant', path: '/product/ai' },
  { label: 'Mobile Experience', path: '/product/mobile' },
  { label: 'Security', path: '/product/security' },
  { label: 'Technology', path: '/product/technology' },
];

const moduleItems: DropdownItem[] = [
  { label: 'IFRS 16 Leases', path: '/modules/ifrs16' },
  { label: 'IAS 16 PP&E', path: '/modules/ias16' },
  { label: 'Asset Register', path: '/modules/asset-register' },
  { label: 'Journals', path: '/modules/journals' },
  { label: 'IC Cockpit', path: '/modules/ic-cockpit' },
  { label: 'Ownership / OSR', path: '/modules/ownership-osr' },
  { label: 'NCI', path: '/modules/nci' },
  { label: 'Goodwill', path: '/modules/goodwill' },
  { label: 'FX / Currency', path: '/modules/fx-currency' },
  { label: 'Dashboards', path: '/modules/dashboards' },
  { label: 'Report Studio', path: '/modules/report-studio' },
  { label: 'Excel Integration', path: '/modules/excel-integration' },
  { label: 'Process / Workflow', path: '/modules/process-workflow' },
];

const officeItems: DropdownItem[] = [
  { label: 'Overview', path: '/integrations/office' },
  { label: 'Excel', path: '/integrations/office/excel' },
  { label: 'Word', path: '/integrations/office/word' },
  { label: 'PowerPoint', path: '/integrations/office/powerpoint' },
];

const navLinks: NavItem[] = [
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
  const [megaOpen, setMegaOpen] = useState(false);
  const [officeMegaOpen, setOfficeMegaOpen] = useState(false);
  const [modulesMegaOpen, setModulesMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const officeMegaRef = useRef<HTMLDivElement>(null);
  const modulesMegaRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setMegaOpen(false); setOfficeMegaOpen(false); setModulesMegaOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setOfficeMegaOpen(false);
        setModulesMegaOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
      if (officeMegaRef.current && !officeMegaRef.current.contains(e.target as Node)) {
        setOfficeMegaOpen(false);
      }
      if (modulesMegaRef.current && !modulesMegaRef.current.contains(e.target as Node)) {
        setModulesMegaOpen(false);
      }
    };
    if (megaOpen || officeMegaOpen || modulesMegaOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [megaOpen, officeMegaOpen, modulesMegaOpen]);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  const renderDropdown = (label: string, items: DropdownItem[]) => (
    <div className="relative" onMouseEnter={() => setOpenDropdown(label)} onMouseLeave={() => setOpenDropdown(null)}>
      <button className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
        {label} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === label ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {openDropdown === label && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 bg-gray-900/95 backdrop-blur-xl border border-gray-800 rounded-xl shadow-2xl py-2 w-64">
            {items.map(item => (
              <Link key={item.path} to={item.path} onClick={() => setOpenDropdown(null)}
                className={`block px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${isActive(item.path) ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                {item.label}
              </Link>
            ))}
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
            <div className="relative" ref={modulesMegaRef} onMouseEnter={() => setModulesMegaOpen(true)} onMouseLeave={() => setModulesMegaOpen(false)}>
              <button
                onClick={() => setModulesMegaOpen(!modulesMegaOpen)}
                className={`flex items-center gap-1 text-sm transition-colors ${isActive('/modules') ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                Modules <ChevronDown className={`w-3.5 h-3.5 transition-transform ${modulesMegaOpen ? 'rotate-180' : ''}`} />
              </button>
              <ModulesMegaMenu isOpen={modulesMegaOpen} onClose={() => setModulesMegaOpen(false)} />
            </div>
            <div className="relative" ref={megaRef} onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
              <button
                onClick={() => setMegaOpen(!megaOpen)}
                className={`flex items-center gap-1 text-sm transition-colors ${isActive('/modules/consolidation') || isActive('/modules/ownership-osr') || isActive('/modules/ic-cockpit') || isActive('/modules/nci') || isActive('/modules/goodwill') || isActive('/modules/fx-currency') ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                Consolidation <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </button>
              <MegaMenu isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
            </div>
            <div className="relative" ref={officeMegaRef} onMouseEnter={() => setOfficeMegaOpen(true)} onMouseLeave={() => setOfficeMegaOpen(false)}>
              <button
                onClick={() => setOfficeMegaOpen(!officeMegaOpen)}
                className={`flex items-center gap-1 text-sm transition-colors ${isActive('/integrations/office') ? 'text-[#14b89e]' : 'text-gray-300 hover:text-white'}`}>
                Office <ChevronDown className={`w-3.5 h-3.5 transition-transform ${officeMegaOpen ? 'rotate-180' : ''}`} />
              </button>
              <OfficeMegaMenu isOpen={officeMegaOpen} onClose={() => setOfficeMegaOpen(false)} />
            </div>
            {navLinks.map(link => (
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
              <MobileAccordion label="Consolidation" items={[
                { label: 'Overview', path: '/modules/consolidation' },
                { label: 'Ownership / OSR', path: '/modules/ownership-osr' },
                { label: 'IC Cockpit', path: '/modules/ic-cockpit' },
                { label: 'Goodwill', path: '/modules/goodwill' },
                { label: 'NCI', path: '/modules/nci' },
                { label: 'FX / Currency', path: '/modules/fx-currency' },
              ]} />
              <MobileAccordion label="Office" items={officeItems} />
              {navLinks.map(link => (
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
