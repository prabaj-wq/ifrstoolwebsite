import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, FileText, Layers, BookOpen, FileSpreadsheet } from "lucide-react";

interface SearchResult {
  title: string;
  path: string;
  category: string;
  description: string;
}

const SEARCH_INDEX: SearchResult[] = [
  { title: "Platform Overview", path: "/product/platform", category: "Platform", description: "Overview of the IFRS Tool platform" },
  { title: "OS Desktop", path: "/product/os-desktop", category: "Platform", description: "Desktop application environment" },
  { title: "AI Assistant", path: "/product/ai", category: "Platform", description: "AI-powered accounting assistance" },
  { title: "Mobile Experience", path: "/product/mobile", category: "Platform", description: "Mobile access and responsiveness" },
  { title: "Security", path: "/product/security", category: "Platform", description: "Enterprise-grade security features" },
  { title: "Technology", path: "/product/technology", category: "Platform", description: "Underlying technology stack" },
  { title: "IFRS 16 Leases", path: "/modules/ifrs16", category: "Modules", description: "Lease accounting standard compliance" },
  { title: "IAS 16 PP&E", path: "/modules/ias16", category: "Modules", description: "Property, plant and equipment" },
  { title: "Asset Register", path: "/modules/asset-register", category: "Modules", description: "Complete fixed asset register" },
  { title: "Journals", path: "/modules/journals", category: "Modules", description: "Journal entry management" },
  { title: "Consolidation", path: "/modules/consolidation", category: "Modules", description: "Group consolidation engine" },
  { title: "IC Cockpit", path: "/modules/ic-cockpit", category: "Modules", description: "Intercompany reconciliation" },
  { title: "Ownership / OSR", path: "/modules/ownership-osr", category: "Modules", description: "Ownership structures and OSR" },
  { title: "NCI", path: "/modules/nci", category: "Modules", description: "Non-controlling interest calculations" },
  { title: "Goodwill", path: "/modules/goodwill", category: "Modules", description: "Goodwill calculation and management" },
  { title: "FX / Currency", path: "/modules/fx-currency", category: "Modules", description: "Foreign exchange translation" },
  { title: "Dashboards", path: "/modules/dashboards", category: "Modules", description: "Interactive analytics dashboards" },
  { title: "Report Studio", path: "/modules/report-studio", category: "Modules", description: "Financial report builder" },
  { title: "Excel Integration", path: "/modules/excel-integration", category: "Modules", description: "Direct Excel connectivity" },
  { title: "Process / Workflow", path: "/modules/process-workflow", category: "Modules", description: "Automated process workflows" },
  { title: "Office Integrations", path: "/integrations/office", category: "Office", description: "Excel, Word, and PowerPoint add-ins" },
  { title: "Excel Integration", path: "/integrations/office/excel", category: "Office", description: "UDF formulas, live edit, drilldown" },
  { title: "Word Integration", path: "/integrations/office/word", category: "Office", description: "Report tables, tagging, server save" },
  { title: "PowerPoint Integration", path: "/integrations/office/powerpoint", category: "Office", description: "Data-linked slides and charts" },
  { title: "IFRS 16 Documentation", path: "/docs/ifrs-16", category: "Documentation", description: "IFRS 16 lease accounting documentation" },
  { title: "IFRS 16 Getting Started", path: "/docs/ifrs-16/getting-started", category: "Documentation", description: "Getting started with IFRS 16" },
  { title: "IFRS 16 Lease Creation", path: "/docs/ifrs-16/lease-creation", category: "Documentation", description: "Creating leases in IFRS 16" },
  { title: "IFRS 16 Measurement", path: "/docs/ifrs-16/measurement", category: "Documentation", description: "Initial and subsequent measurement" },
  { title: "IFRS 16 Events", path: "/docs/ifrs-16/events", category: "Documentation", description: "Events and modifications" },
  { title: "IFRS 16 Journals", path: "/docs/ifrs-16/journals", category: "Documentation", description: "Journals and reporting" },
  { title: "IFRS 16 Scenarios", path: "/docs/ifrs-16/scenarios", category: "Documentation", description: "Scenarios and simulation" },
  { title: "IFRS 16 Lessor", path: "/docs/ifrs-16/lessor", category: "Documentation", description: "Lessor accounting" },
  { title: "Consolidation Documentation", path: "/docs/consolidation-overview", category: "Documentation", description: "Consolidation overview documentation" },
  { title: "Ownership & OSR", path: "/docs/consolidation/ownership", category: "Documentation", description: "Ownership structures and OSR" },
  { title: "IC Cockpit Documentation", path: "/docs/consolidation/ic-cockpit", category: "Documentation", description: "Intercompany cockpit documentation" },
  { title: "NCI Documentation", path: "/docs/consolidation/nci", category: "Documentation", description: "Non-controlling interest documentation" },
  { title: "Financial Statements", path: "/docs/consolidation/statements", category: "Documentation", description: "Consolidated financial statements" },
  { title: "Onboarding", path: "/docs/onboarding", category: "Documentation", description: "Onboarding overview" },
  { title: "Company Setup", path: "/docs/onboarding/company-setup", category: "Documentation", description: "Setting up your company" },
  { title: "Users & Permissions", path: "/docs/onboarding/users", category: "Documentation", description: "Managing users and permissions" },
  { title: "Security Settings", path: "/docs/admin/security", category: "Documentation", description: "Security configuration" },
  { title: "System Settings", path: "/docs/admin/settings", category: "Documentation", description: "System settings administration" },
  { title: "Getting Started", path: "/docs/getting-started", category: "Documentation", description: "Quick start guide" },
  { title: "Office Integrations Docs", path: "/docs/office-integrations", category: "Documentation", description: "Office add-in documentation hub" },
  { title: "Excel Integration Docs", path: "/docs/office-integrations/excel", category: "Documentation", description: "Excel add-in documentation" },
  { title: "Word Integration Docs", path: "/docs/office-integrations/word", category: "Documentation", description: "Word add-in documentation" },
  { title: "PowerPoint Integration Docs", path: "/docs/office-integrations/powerpoint", category: "Documentation", description: "PowerPoint add-in documentation" },
  { title: "Formulas & Auto-Update", path: "/docs/office-integrations/formulas", category: "Documentation", description: "Formula types, auto-update and AI assistance" },
  { title: "Pricing", path: "/pricing", category: "Pages", description: "Plans and pricing details" },
  { title: "Support", path: "/support", category: "Pages", description: "Help and support resources" },
  { title: "Version History", path: "/versions", category: "Pages", description: "Release notes and changelog" },
  { title: "Contact", path: "/contact", category: "Pages", description: "Get in touch with our team" },
  { title: "Modules", path: "/modules", category: "Pages", description: "All available modules" },
];

const CATEGORY_ICONS: Record<string, typeof FileText> = {
  Platform: Layers,
  Standards: BookOpen,
  Modules: FileText,
  Office: FileSpreadsheet,
  Documentation: BookOpen,
  Pages: Layers,
};

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const onClose = () => { setIsOpen(false); setQuery(""); };

  const filtered = query.trim()
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_INDEX;

  const grouped = filtered.reduce<Record<string, SearchResult[]>>((acc, item) => {
    (acc[item.category] = acc[item.category] || []).push(item);
    return acc;
  }, {});

  const flatResults = Object.values(grouped).flat();

  const handleSelect = useCallback(
    (path: string) => {
      navigate(path);
      onClose();
      setQuery("");
    },
    [navigate, onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, flatResults.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && flatResults[activeIndex]) {
        handleSelect(flatResults[activeIndex].path);
      }
    },
    [activeIndex, flatResults, handleSelect, onClose]
  );

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener("open-search", handler);
    return () => window.removeEventListener("open-search", handler);
  }, []);

  useEffect(() => {
    const el = listRef.current?.children[activeIndex] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  let globalIdx = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            className="relative w-full max-w-[640px] rounded-2xl border border-white/10 bg-gray-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search size={20} className="text-sea-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search pages, modules, docs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-white text-lg placeholder:text-gray-500 outline-none"
              />
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={listRef} className="max-h-[50vh] overflow-y-auto overscroll-contain">
              {flatResults.length === 0 ? (
                <div className="py-12 text-center text-gray-500">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                Object.entries(grouped).map(([category, items]) => {
                  const Icon = CATEGORY_ICONS[category] || FileText;
                  return (
                    <div key={category}>
                      <div className="px-5 pt-4 pb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        <Icon size={14} />
                        {category}
                      </div>
                      {items.map((item) => {
                        globalIdx++;
                        const idx = globalIdx;
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={item.path}
                            onClick={() => handleSelect(item.path)}
                            onMouseEnter={() => setActiveIndex(idx)}
                            className={`w-full flex items-center justify-between gap-3 px-5 py-3 text-left transition-colors ${
                              isActive ? "bg-sea-400/10 text-white" : "text-gray-300 hover:bg-white/5"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-medium truncate">{item.title}</div>
                              <div className="text-sm text-gray-500 truncate">{item.description}</div>
                            </div>
                            <ArrowRight
                              size={16}
                              className={`shrink-0 transition-opacity ${
                                isActive ? "opacity-100 text-sea-400" : "opacity-0"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-4 px-5 py-2.5 border-t border-white/10 text-xs text-gray-500">
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-400 font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-400 font-mono">↵</kbd> select</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-400 font-mono">esc</kbd> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
