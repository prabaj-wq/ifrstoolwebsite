import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, AlertTriangle, Zap, Layers,
  QrCode, MapPin, FileText, Camera,   DollarSign, GitBranch, Calculator,
  Database, Clock, Settings, FileSpreadsheet, Download,
  Upload, Shield, Search, Building2, Users, Package,
  ChevronRight, RotateCcw, ArrowUpRight, Box, Wrench, BookOpen,
  BarChart3, PieChart, ClipboardList, ScanLine, HardDrive, Link2
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

const assetDetails = [
  'Name & Category', 'Location & Serial Number', 'Purchase Date & Cost',
  'Salvage Value & Useful Life', 'Depreciation Method', 'Status & Assignment'
]

const lifecycleStages = [
  { label: 'Draft', desc: 'Asset registered, pending activation', color: 'from-gray-400 to-slate-500' },
  { label: 'Active', desc: 'In service, depreciating', color: 'from-emerald-400 to-teal-500' },
  { label: 'Impaired', desc: 'Recoverable amount below NBV', color: 'from-amber-400 to-orange-500' },
  { label: 'Disposed', desc: 'Derecognized from register', color: 'from-rose-400 to-red-500' },
]

const crossReferences = [
  { module: 'IFRS 16', desc: 'Right-of-use assets, lease liabilities, depreciation, modifications', icon: Building2 },
  { module: 'IAS 16', desc: 'Property, plant & equipment with component accounting', icon: Package },
  { module: 'IAS 36', desc: 'Impairment testing, recoverable amount, CGU allocation', icon: Shield },
  { module: 'General Journal', desc: 'Acquisition, depreciation, disposal, revaluation journals', icon: BookOpen },
]

const physicalTracking = [
  { label: 'Office / Site', desc: 'Building, floor, room assignment', icon: MapPin },
  { label: 'Floor Dimensions', desc: 'Square footage, capacity per area', icon: Layers },
  { label: 'Assigned Person', desc: 'Custodian, department, contact', icon: Users },
  { label: 'QR / Barcode', desc: 'Scan to view asset details instantly', icon: QrCode },
]

const journalTypes = [
  { type: 'Acquisition', desc: 'DR Asset / CR Cash or Payable', icon: DollarSign },
  { type: 'Depreciation', desc: 'DR Expense / CR Accumulated Depreciation', icon: RotateCcw },
  { type: 'Disposal', desc: 'DR Cash / DR Acc Dep / CR Asset, P&L plug', icon: ArrowUpRight },
  { type: 'CWIP Transfer', desc: 'DR Asset / CR Construction-in-Progress', icon: GitBranch },
  { type: 'Revaluation', desc: 'DR Asset / CR Revaluation Surplus (OCI)', icon: BarChart3 },
  { type: 'Deferred Tax', desc: 'DR/CR Deferred Tax on temporary differences', icon: Calculator },
  { type: 'Lease Recognition', desc: 'DR ROU Asset / CR Lease Liability (IFRS 16)', icon: Link2 },
]

const reportingFeatures = [
  { icon: BarChart3, name: 'Asset Register Report', desc: 'Complete listing with carrying amounts, depreciation, and movements' },
  { icon: FileSpreadsheet, name: 'Movement Rollforward', desc: 'Opening to closing reconciliation with additions, disposals, adjustments' },
  { icon: Calculator, name: 'Depreciation Schedule', desc: 'Period-by-period charges by method, asset, and component' },
  { icon: PieChart, name: 'Category Summary', desc: 'Aggregated balances and movements by asset class' },
  { icon: FileText, name: 'Disclosure Notes', desc: 'IFRS-compliant disclosure notes ready for financial statements' },
  { icon: ClipboardList, name: 'Custom Reports', desc: 'Build custom views with per-asset custom fields and tabs' },
]

const faqItems = [
  { q: 'What is the Unified Asset Register?', a: 'A cross-reference view consolidating all assets from IFRS 16 leases, IAS 16 PPE, IAS 36 impairments, and standalone assets into a single searchable register.' },
  { q: 'How do QR codes work?', a: 'Each asset gets a unique QR code. Mobile scanning opens the asset view instantly. The barcode lookup endpoint supports any standard scanner or mobile camera.' },
  { q: 'Can I track physical locations?', a: 'Yes. Assign assets to offices, floors, and rooms with floor dimensions. Track custodians and department assignments. Upload 3D GLB models for visual facility management.' },
  { q: 'How does journal integration work?', a: 'Every asset lifecycle event — acquisition, depreciation, disposal, revaluation, impairment — automatically generates double-entry journal entries in the general ledger.' },
  { q: 'Can I import existing asset data?', a: 'Yes. Full Excel import/export with complete schema mapping. Import thousands of assets with all fields including custom fields, locations, and cross-references.' },
]

export default function AssetRegisterPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="mb-20">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Asset Register</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                Unified Asset
                <br />
                <span className="gradient-text">Register</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Cross-reference view of all assets from IFRS 16 leases, IAS 16 PPE, IAS 36 impairments,
                and standalone assets — in one register. QR scanning, physical tracking,
                3D models, journal integration, and full lifecycle management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-sea-400" />
                Key Numbers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: '4', label: 'Lifecycle Stages' },
                  { val: '7+', label: 'Journal Types' },
                  { val: '3', label: 'Cross-References' },
                  { val: '∞', label: 'Custom Fields' },
                ].map((s) => (
                  <div key={s.label} className="text-center glass-light rounded-xl p-3">
                    <div className="text-xl font-bold gradient-text">{s.val}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Overview */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Overview</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">One Register, Every Asset</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Unified view across IFRS 16, IAS 16, IAS 36, and standalone assets</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Full asset details: cost, salvage value, useful life, depreciation method</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />QR code generation and barcode lookup for instant mobile access</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Physical tracking with offices, floors, dimensions, and assignments</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Asset Details</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Complete Data per Asset</h2>
                <div className="grid grid-cols-2 gap-3">
                  {assetDetails.map((d) => (
                    <div key={d} className="glass-light rounded-lg px-4 py-2 text-sm text-gray-300 flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-sea-400 flex-shrink-0" />{d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Asset Lifecycle */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Asset Lifecycle</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Every asset moves through a governed lifecycle. State transitions are logged and auditable.</p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {lifecycleStages.map((stage, i) => (
              <AnimatedSection key={stage.label} delay={i * 0.1} className="w-full md:w-auto">
                <div className="glass-card rounded-xl p-5 text-center group hover:bg-sea-400/10 transition-colors">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center mx-auto mb-3`}>
                    <span className="text-white font-bold text-lg">{i + 1}</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-1">{stage.label}</div>
                  <div className="text-xs text-gray-400">{stage.desc}</div>
                </div>
                {i < lifecycleStages.length - 1 && (
                  <div className="hidden md:flex justify-center py-2">
                    <ChevronRight className="w-5 h-5 text-gray-600 rotate-90 md:rotate-0" />
                  </div>
                )}
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* QR Code Workflow */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="flex-1">
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">QR Code Workflow</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Scan, View, Manage</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  Every asset gets a unique QR code stored in <code className="text-sea-300">qr_code_data</code>.
                  Mobile scanning opens the full asset view. Barcode lookup endpoint supports any standard scanner.
                </p>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><QrCode className="w-4 h-4 text-sea-400 mt-0.5" />Auto-generated QR codes per asset</li>
                  <li className="flex items-start gap-2"><ScanLine className="w-4 h-4 text-sea-400 mt-0.5" />Mobile QR scanning with camera</li>
                  <li className="flex items-start gap-2"><HardDrive className="w-4 h-4 text-sea-400 mt-0.5" />Barcode lookup API endpoint</li>
                  <li className="flex items-start gap-2"><Camera className="w-4 h-4 text-sea-400 mt-0.5" />3D GLB model upload for visual management</li>
                </ul>
              </div>
              <div className="w-full lg:w-80 space-y-3">
                {['Scan QR → Asset Details', 'Upload GLB → 3D Preview', 'Barcode API → Instant Lookup'].map((step, i) => (
                  <div key={step} className="glass-light rounded-xl px-5 py-3 flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-sea-400 to-sea-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">{i + 1}</span>
                    <span className="text-sm text-gray-300 font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Cross-Module Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Cross-Module Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Assets link to their source modules. One register, full traceability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crossReferences.map((ref, i) => (
              <AnimatedSection key={ref.module} delay={i * 0.08}>
                <div className="glass-card rounded-xl p-5 h-full group hover:border-sea-400/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sea-400/20 to-sea-600/20 flex items-center justify-center mb-3">
                    <ref.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{ref.module}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{ref.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Physical Tracking */}
        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="w-full lg:w-80 space-y-3">
                {physicalTracking.map((pt, i) => (
                  <div key={pt.label} className="glass-light rounded-xl px-5 py-4 flex items-center gap-3">
                    <pt.icon className="w-5 h-5 text-sea-400 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">{pt.label}</div>
                      <div className="text-xs text-gray-400">{pt.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Physical Tracking</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Where Every Asset Lives</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Track physical locations from building level down to room. Assign custodians,
                  manage floor dimensions, and upload 3D GLB models for visual facility management.
                </p>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-sea-400 mt-0.5" />Office, floor, room hierarchy</li>
                  <li className="flex items-start gap-2"><Users className="w-4 h-4 text-sea-400 mt-0.5" />Assigned person and department tracking</li>
                  <li className="flex items-start gap-2"><Box className="w-4 h-4 text-sea-400 mt-0.5" />3D GLB model upload and preview</li>
                  <li className="flex items-start gap-2"><Wrench className="w-4 h-4 text-sea-400 mt-0.5" />Maintenance event history per asset</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Journal Integration */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">Journal Integration</h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">Every asset event generates a double-entry journal. Acquisition to disposal, fully wired.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {journalTypes.map((j, i) => (
              <AnimatedSection key={j.type} delay={i * 0.04}>
                <div className="glass-card rounded-xl p-4 flex items-start gap-3 group hover:border-sea-400/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sea-400/20 to-sea-600/20 flex items-center justify-center flex-shrink-0">
                    <j.icon className="w-4 h-4 text-sea-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-0.5">{j.type}</div>
                    <div className="text-xs text-gray-400 font-mono leading-relaxed">{j.desc}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Reporting & Export */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Reporting & Export</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reportingFeatures.map((r) => (
              <div key={r.name} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <r.icon className="w-5 h-5 text-sea-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">{r.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Download, label: 'Excel Export', desc: 'Full schema with all fields' },
              { icon: Upload, label: 'Excel Import', desc: 'Bulk import with mapping' },
              { icon: Database, label: 'Custom Fields', desc: 'Per-asset standards & tabs' },
            ].map((f) => (
              <div key={f.label} className="glass-light rounded-xl px-5 py-4 flex items-center gap-3">
                <f.icon className="w-5 h-5 text-sea-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">{f.label}</div>
                  <div className="text-xs text-gray-400">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqItems.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="glass-card rounded-xl p-6">
                  <h4 className="text-base font-bold text-white mb-2">{faq.q}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Unify Your Asset Register?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Replace fragmented spreadsheets with a single, cross-referenced, QR-enabled, journal-integrated asset register.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
