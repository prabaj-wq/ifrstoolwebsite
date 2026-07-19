import { Link } from 'react-router-dom'
import {
  Brain, ArrowRight, CheckCircle2, ChevronRight, Zap, MessageSquare,
  FileSearch, TrendingUp, Settings, Shield, Globe, Cpu, Database,
  Layers, Target, AlertTriangle
} from 'lucide-react'
import AnimatedSection from '../../components/AnimatedSection'

export default function AISolution() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-20">
          <div className="flex items-center gap-2 text-sm text-sea-400 mb-4">
            <Link to="/" className="hover:text-sea-300">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/features" className="hover:text-sea-300">Solutions</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">AI Intelligence</span>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">AI-Powered</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
                AI That Understands
                <br /><span className="gradient-text">Your Financials</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Not just a chatbot bolted onto accounting software. Our AI agents understand IFRS standards, 
                analyze contracts, extract lease data from PDFs, and generate financial reports — all with 
                full audit trail and explainability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/pricing" className="btn-secondary">View Pricing</Link>
              </div>
            </div>
            <div className="w-full lg:w-96 glass-card rounded-2xl p-6 glow-border">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-sea-400" />AI Capabilities</h3>
              <div className="space-y-3">
                {['Agentic AI with Tool Runtime', 'Contract Analysis & Classification', 'Lease PDF Auto-Extraction', 'IFRS Statement Generation', 'Smart Entity Selection', 'Multi-Provider Support'].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <span className="text-sm font-medium text-red-400 uppercase tracking-wider">The Problem</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">Finance Teams Drown in Manual Work</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Reviewing hundreds of lease PDFs for key terms takes days</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Contract analysis for IFRS implications requires specialist knowledge</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Generating IFRS disclosure notes from raw data is tedious</li>
                  <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />Finding anomalies across large datasets is humanly impossible at scale</li>
                </ul>
              </div>
              <div>
                <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Our Solution</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-4">AI Augments, Never Replaces</h2>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Upload a PDF lease — AI extracts all 500+ fields automatically</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />AI flags IFRS implications in contracts before you review</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />One-click disclosure note generation with AI assistance</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-sea-400 mt-0.5" />Anomaly detection across your entire lease portfolio</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">AI Features In Depth</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Brain, title: 'Agentic AI System', desc: 'AI agents with tool runtime, session memory, and local planner. They can analyze data, generate reports, create journal entries, and perform multi-step tasks with full reasoning chains.', tags: ['Multi-step reasoning', 'Tool execution', 'Session memory', 'Audit trail'] },
              { icon: FileSearch, title: 'Lease PDF Analyzer', desc: 'Upload a PDF lease document. AI extracts lease term, payment amounts, discount rate, location, landlord details, and all 500+ parameters — ready to create a lease record.', tags: ['PDF upload', 'Field extraction', 'Auto-population', 'Confidence scoring'] },
              { icon: MessageSquare, title: 'Contract AI Analyzer', desc: 'AI reads contracts and identifies IFRS implications: is it a lease (IFRS 16)? Does it have insurance elements (IFRS 17)? What are the key financial terms and obligations?', tags: ['IFRS classification', 'Risk identification', 'Key term extraction', 'Compliance check'] },
              { icon: TrendingUp, title: 'Lease Intelligence', desc: 'AI-powered insights across your lease portfolio: anomaly detection, optimization recommendations, cost savings opportunities, and renewal risk alerts.', tags: ['Anomaly detection', 'Cost optimization', 'Risk alerts', 'Portfolio insights'] },
              { icon: Target, title: 'Smart Selector', desc: 'AI-assisted entity and data selection. When building reports or running consolidation, AI suggests relevant entities, accounts, and dimensions based on your historical patterns.', tags: ['Pattern recognition', 'Auto-suggestion', 'Context awareness', 'Time-saving'] },
              { icon: Settings, title: 'Multi-Provider Architecture', desc: 'Support for Google Gemini, OpenRouter, NVIDIA, and local AI models. Failover between providers ensures AI availability even when one service is down.', tags: ['Gemini', 'OpenRouter', 'NVIDIA', 'Failover'] },
            ].map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <f.icon className="w-8 h-8 text-sea-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.tags.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full bg-sea-400/10 text-sea-400 border border-sea-400/20">{t}</span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-20">
          <div className="glass-card rounded-3xl p-10">
            <h2 className="text-2xl font-bold text-white mb-4">AI Transparency & Audit</h2>
            <p className="text-gray-400 mb-6 max-w-2xl">
              Every AI action is logged with full reasoning chain. You can see exactly why the AI 
              classified a contract, extracted specific fields, or recommended a journal entry. 
              No black boxes — complete explainability.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Full Audit Trail', desc: 'Every AI interaction logged with timestamp, user, inputs, outputs, and reasoning' },
                { title: 'Human-in-the-Loop', desc: 'AI suggests, humans approve. No automated actions without explicit confirmation' },
                { title: 'Local Model Option', desc: 'Run AI locally for maximum data privacy. No data leaves your infrastructure' },
              ].map((f) => (
                <div key={f.title} className="glass-light rounded-xl p-4">
                  <Shield className="w-5 h-5 text-sea-400 mb-2" />
                  <h4 className="text-sm font-bold text-white mb-1">{f.title}</h4>
                  <p className="text-xs text-gray-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center">
          <div className="glass-card rounded-3xl p-10 glow-border">
            <h2 className="text-3xl font-bold text-white mb-4">AI That Works for Finance</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Not a generic chatbot — purpose-built AI agents that understand IFRS standards and financial workflows.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary flex items-center gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/pricing" className="btn-secondary">View Pricing</Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
