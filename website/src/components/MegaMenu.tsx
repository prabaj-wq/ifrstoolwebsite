import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, GitBranch, Network, Shield, Users, Globe, ArrowRight, BookOpen } from 'lucide-react';

interface MegaMenuProps { isOpen: boolean; onClose: () => void; }

interface Category {
  id: string; label: string; icon: React.ReactNode;
  modulePath: string; docsPath: string; description: string; features: string[];
}

const categories: Category[] = [
  {
    id: 'overview', label: 'Overview', icon: <Layers className="w-4 h-4" />,
    modulePath: '/modules/consolidation', docsPath: '/docs/consolidation-overview',
    description: 'End-to-end group consolidation with automated eliminations, journal posting, and multi-entity financial statement generation.',
    features: ['Automated intercompany eliminations', 'Multi-level group hierarchies', 'Real-time consolidation status', 'Audit trail for every journal entry'],
  },
  {
    id: 'ownership', label: 'Ownership & OSR', icon: <GitBranch className="w-4 h-4" />,
    modulePath: '/modules/ownership-osr', docsPath: '/docs/consolidation/ownership',
    description: 'Dynamic ownership trees with step acquisitions, dilutions, and Ownership Share Register tracking across complex group structures.',
    features: ['Visual ownership tree builder', 'Step acquisition & dilution logs', 'Automatic percentage recalculations', 'OSR compliance reporting'],
  },
  {
    id: 'ic-cockpit', label: 'IC Cockpit', icon: <Network className="w-4 h-4" />,
    modulePath: '/modules/ic-cockpit', docsPath: '/docs/consolidation/ic-cockpit',
    description: 'Centralised intercompany cockpit for matching, netting, and resolving IC balances before consolidation close.',
    features: ['Real-time IC balance matching', 'Automated netting workflows', 'Discrepancy detection & alerts', 'IC invoice reconciliation'],
  },
  {
    id: 'goodwill', label: 'Goodwill', icon: <Shield className="w-4 h-4" />,
    modulePath: '/modules/goodwill', docsPath: '/modules/goodwill',
    description: 'Goodwill computation, impairment testing, and PPA allocation for business combinations under IFRS 3.',
    features: ['Automated PPA calculations', 'Annual impairment testing', 'Cash-generating unit mapping', 'Deferred tax on fair value'],
  },
  {
    id: 'nci', label: 'NCI', icon: <Users className="w-4 h-4" />,
    modulePath: '/modules/nci', docsPath: '/docs/consolidation/nci',
    description: 'Non-controlling interest calculation with full goodwill and proportionate methods, including NCI movement schedules.',
    features: ['Full & proportionate goodwill methods', 'NCI movement auto-calculation', 'Piecemeal acquisition tracking', 'Loss allocation to NCI'],
  },
  {
    id: 'fx', label: 'FX Translation', icon: <Globe className="w-4 h-4" />,
    modulePath: '/modules/fx-currency', docsPath: '/modules/fx-currency',
    description: 'Foreign currency translation using closing and average rates with cumulative translation adjustment (CTA) posting.',
    features: ['Closing & average rate support', 'Automated CTA posting', 'Multi-currency trial balance', 'FX gain/loss reclassification'],
  },
];

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusCategory = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, categories.length - 1));
    setActiveIndex(clamped);
    categoryRefs.current[clamped]?.focus();
  }, []);

  useEffect(() => {
    if (isOpen) { setActiveIndex(0); setTimeout(() => categoryRefs.current[0]?.focus(), 50); }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (!menuRef.current?.contains(document.activeElement)) return;
      switch (e.key) {
        case 'ArrowDown': e.preventDefault(); focusCategory(activeIndex + 1); break;
        case 'ArrowUp': e.preventDefault(); focusCategory(activeIndex - 1); break;
        case 'Tab': {
          const els = menuRef.current?.querySelectorAll<HTMLElement>('button, a, [tabindex]');
          if (!els?.length) return;
          const first = els[0], last = els[els.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          break;
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, onClose, focusCategory]);

  const active = categories[activeIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          ref={menuRef}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] max-w-[calc(100vw-2rem)] bg-gray-900/95 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-2xl overflow-hidden z-50"
          role="menu"
          aria-label="Consolidation modules"
        >
          <div className="flex min-h-[360px]">
            <div className="w-56 shrink-0 border-r border-gray-800 bg-gray-900/50 p-3 space-y-0.5">
              {categories.map((cat, i) => (
                <button
                  key={cat.id}
                  ref={(el) => { categoryRefs.current[i] = el; }}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors outline-none ${
                    i === activeIndex ? 'bg-[#14b89e]/10 text-[#14b89e]' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                  role="menuitem"
                  tabIndex={i === activeIndex ? 0 : -1}
                  aria-current={i === activeIndex ? 'true' : undefined}
                >
                  {cat.icon}
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex-1 p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[#14b89e]">{active.icon}</span>
                    <h3 className="text-lg font-semibold text-white">{active.label}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-lg">{active.description}</p>
                  <ul className="space-y-2.5 mb-6">
                    {active.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14b89e]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-4">
                    <Link to={active.modulePath} onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14b89e] hover:text-[#0fa07e] transition-colors">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link to={active.docsPath} onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-gray-200 transition-colors">
                      <BookOpen className="w-3.5 h-3.5" /> Documentation
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
