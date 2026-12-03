import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator, Building2, BookOpen, FileText, Network, GitBranch,
  Shield, Users, Globe, BarChart3, Presentation, FileSpreadsheet,
  Workflow, ArrowRight, BookOpen as DocIcon, Layers
} from 'lucide-react';

interface ModulesMegaMenuProps { isOpen: boolean; onClose: () => void; }

const categories = [
  {
    id: 'ifrs16', label: 'IFRS 16 Leases', icon: <Calculator className="w-4 h-4" />,
    modulePath: '/modules/ifrs16', docsPath: '/docs/ifrs-16',
    description: 'Full IFRS 16 lease lifecycle — 500+ parameters, ROU asset, liability, depreciation, interest, modification tracking.',
    features: ['500+ lease parameters', 'ROU asset & liability calculation', 'Modification & reassessment', 'Lessor accounting'],
  },
  {
    id: 'ias16', label: 'IAS 16 PP&E', icon: <Building2 className="w-4 h-4" />,
    modulePath: '/modules/ias16', docsPath: '/docs/getting-started',
    description: 'Property, plant and equipment lifecycle — recognition, depreciation, revaluation, disposal, component accounting.',
    features: ['3 depreciation methods', 'Revaluation support', 'Component accounting', 'Disposal tracking'],
  },
  {
    id: 'consolidation', label: 'Consolidation', icon: <Layers className="w-4 h-4" />,
    modulePath: '/modules/consolidation', docsPath: '/docs/consolidation-overview',
    description: '31-node DAG engine for group consolidation with automated eliminations, journal posting, and multi-entity statements.',
    features: ['31-node DAG engine', 'Automated IC eliminations', 'Multi-level group hierarchies', 'Audit trail'],
  },
  {
    id: 'journals', label: 'Journals', icon: <FileText className="w-4 h-4" />,
    modulePath: '/modules/journals', docsPath: '/docs/reporting',
    description: 'Enterprise journal engine — 4 types (Original, Entity, Consolidation, IC), 5-step workflow, control group balancing.',
    features: ['4 journal types', '5-step workflow', 'Control group balancing', 'Audit trail'],
  },
  {
    id: 'ic-cockpit', label: 'IC Cockpit', icon: <Network className="w-4 h-4" />,
    modulePath: '/modules/ic-cockpit', docsPath: '/docs/consolidation/ic-cockpit',
    description: 'Centralised intercompany cockpit — matching, netting, discrepancy detection, IC invoice reconciliation.',
    features: ['Real-time IC matching', 'Automated netting', 'Discrepancy alerts', 'Invoice reconciliation'],
  },
  {
    id: 'ownership', label: 'Ownership / OSR', icon: <GitBranch className="w-4 h-4" />,
    modulePath: '/modules/ownership-osr', docsPath: '/docs/consolidation/ownership',
    description: 'Dynamic ownership trees — step acquisitions, dilutions, ownership share register, percentage recalculations.',
    features: ['Visual ownership tree', 'Step acquisition logs', 'Automatic % recalc', 'OSR compliance'],
  },
  {
    id: 'nci', label: 'NCI', icon: <Users className="w-4 h-4" />,
    modulePath: '/modules/nci', docsPath: '/docs/consolidation/nci',
    description: 'Non-controlling interest — full & proportionate goodwill, NCI movement, piecemeal acquisition, loss allocation.',
    features: ['Full & proportionate methods', 'NCI movement auto-calc', 'Piecemeal acquisition', 'Loss allocation'],
  },
  {
    id: 'goodwill', label: 'Goodwill', icon: <Shield className="w-4 h-4" />,
    modulePath: '/modules/goodwill', docsPath: '/modules/goodwill',
    description: 'Goodwill computation — PPA, impairment testing, CGU mapping, deferred tax on fair value.',
    features: ['Automated PPA', 'Annual impairment testing', 'CGU mapping', 'Deferred tax on FV'],
  },
  {
    id: 'fx', label: 'FX / Currency', icon: <Globe className="w-4 h-4" />,
    modulePath: '/modules/fx-currency', docsPath: '/modules/fx-currency',
    description: 'Foreign currency translation — closing & average rates, CTA posting, multi-currency TB, FX gain/loss.',
    features: ['Closing & average rates', 'Automated CTA posting', 'Multi-currency TB', 'FX gain/loss reclass'],
  },
  {
    id: 'dashboards', label: 'Dashboards', icon: <BarChart3 className="w-4 h-4" />,
    modulePath: '/modules/dashboards', docsPath: '/docs/reporting',
    description: 'Financial dashboards — 3 types, 8 key metrics, drilldown, analytics engine.',
    features: ['3 dashboard types', '8 key metrics', 'Drilldown capability', 'Analytics engine'],
  },
  {
    id: 'report-studio', label: 'Report Studio', icon: <Presentation className="w-4 h-4" />,
    modulePath: '/modules/report-studio', docsPath: '/docs/reporting',
    description: 'Semantic report builder — formula engine, versioning, collaboration, 3 report types.',
    features: ['Formula engine', 'Semantic reporting', 'Version control', 'Collaboration'],
  },
  {
    id: 'excel', label: 'Excel Integration', icon: <FileSpreadsheet className="w-4 h-4" />,
    modulePath: '/modules/excel-integration', docsPath: '/docs/office-integrations/excel',
    description: 'Live editing, import/export, UDF functions, drilldown, templates, column-level locking.',
    features: ['Live edit sessions', '10+ export templates', 'Column-level locking', 'Drilldown'],
  },
  {
    id: 'process', label: 'Process / Workflow', icon: <Workflow className="w-4 h-4" />,
    modulePath: '/modules/process-workflow', docsPath: '/docs/getting-started',
    description: '26 process types across 4 categories — DAG execution, template engine, audit trail.',
    features: ['26 process types', '4 categories', 'DAG execution', 'Template engine'],
  },
];

export default function ModulesMegaMenu({ isOpen, onClose }: ModulesMegaMenuProps) {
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
          aria-label="Modules"
        >
          <div className="flex min-h-[420px]">
            <div className="w-56 shrink-0 border-r border-gray-800 bg-gray-900/50 p-3 space-y-0.5 overflow-y-auto max-h-[420px]">
              {categories.map((cat, i) => (
                <button
                  key={cat.id}
                  ref={(el) => { categoryRefs.current[i] = el; }}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors outline-none ${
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
                      <DocIcon className="w-3.5 h-3.5" /> Documentation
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
