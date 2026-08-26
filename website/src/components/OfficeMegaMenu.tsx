import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileSpreadsheet, FileText, Presentation, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface OfficeMegaMenuProps { isOpen: boolean; onClose: () => void; }

const PresentationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>
)

const categories = [
  {
    id: 'overview', label: 'Overview', icon: <Layers className="w-4 h-4" />,
    modulePath: '/integrations/office', docsPath: '/docs/office-integrations',
    description: 'Your financial data, where your work already happens. Native add-ins for Excel, Word, and PowerPoint.',
    features: ['Three Office applications', 'Native add-ins', 'Data-linked objects', 'Server save & version control'],
  },
  {
    id: 'excel', label: 'Excel', icon: <FileSpreadsheet className="w-4 h-4" />,
    modulePath: '/integrations/office/excel', docsPath: '/docs/office-integrations/excel',
    description: 'UDF formulas, live edit sessions, drilldown, report templates, and bidirectional data sync.',
    features: ['10 custom UDF functions', 'Live edit sessions', 'Double-click drilldown', '12 export templates'],
  },
  {
    id: 'word', label: 'Word', icon: <FileText className="w-4 h-4" />,
    modulePath: '/integrations/office/word', docsPath: '/docs/office-integrations/word',
    description: 'Report tables, inline tagging, Excel data linking, and server save for financial narrative reporting.',
    features: ['Insert report tables', 'Tag text inline (Ctrl+Shift+T)', 'Object update from Excel', 'Template engine'],
  },
  {
    id: 'powerpoint', label: 'PowerPoint', icon: <PresentationIcon className="w-4 h-4" />,
    modulePath: '/integrations/office/powerpoint', docsPath: '/docs/office-integrations/powerpoint',
    description: 'Data-linked tables, charts, shape tagging, and auto-refresh slides from Excel sources.',
    features: ['Insert report tables & charts', 'Shape tagging', 'Auto-update all slides', '7,400+ line PptEngine'],
  },
];

export default function OfficeMegaMenu({ isOpen, onClose }: OfficeMegaMenuProps) {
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
          aria-label="Office integrations"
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
