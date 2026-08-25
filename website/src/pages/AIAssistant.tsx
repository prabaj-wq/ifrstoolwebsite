import {
  Brain, MessageSquare, FileSearch, Bot, Sparkles, Upload, Shield,
  Zap, ArrowRight, CheckCircle2, Clock, Cpu, Globe, Lock, Layers,
  AlertTriangle, FileText, Search, Play, Eye, Wrench
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const providers = [
  { name: 'OpenAI', model: 'GPT-4o / GPT-4.1', color: 'from-green-400 to-emerald-500' },
  { name: 'Google Gemini', model: 'Gemini 2.5 Pro', color: 'from-blue-400 to-cyan-500' },
  { name: 'NVIDIA', model: 'NIM Endpoints', color: 'from-green-500 to-lime-400' },
  { name: 'OpenRouter', model: 'Multi-model Gateway', color: 'from-violet-400 to-purple-500' },
  { name: 'Anthropic Claude', model: 'Claude Sonnet 4', color: 'from-amber-400 to-orange-500' },
  { name: 'Kimi', model: 'Moonshot AI', color: 'from-pink-400 to-rose-500' },
]

const chatFeatures = [
  { icon: MessageSquare, title: 'Conversational AI', desc: 'Natural language queries grounded in your actual financial data.' },
  { icon: Layers, title: 'Company Data Context', desc: 'AI fetches relevant company data to answer queries accurately.' },
  { icon: Clock, title: 'Session Memory', desc: 'Conversations persist across messages for natural follow-ups.' },
  { icon: Brain, title: 'Multi-Turn Reasoning', desc: 'Complex analysis built across conversational turns.' },
]

const agenticFeatures = [
  { icon: Bot, title: 'Agentic Mode', desc: 'Multi-step task execution via tool runtime with DOM awareness.' },
  { icon: Eye, title: 'Vision & Screenshots', desc: 'Decision engine with screenshot analysis for UI workflows.' },
  { icon: Cpu, title: 'Background Tasks', desc: 'Analysis runs as background processes without blocking work.' },
  { icon: Wrench, title: 'Tool Runtime', desc: 'Autonomous data lookups, calculations, and report generation.' },
]

const docFeatures = [
  { icon: Upload, title: 'PDF Upload & Indexing', desc: 'Upload trial balances, statements, contracts. AI indexes content.' },
  { icon: Search, title: 'Contextual Reference', desc: 'AI cites specific pages and sections when answering questions.' },
  { icon: FileSearch, title: 'Data Extraction', desc: 'Extract structured data from trial balances and documents.' },
]

const contractFeatures = [
  { icon: FileText, title: 'IFRS Classification', desc: 'Classifies contracts into IFRS 16, 15, 9, or 17 categories.' },
  { icon: Search, title: 'Key Term Extraction', desc: 'Identifies renewal options, break clauses, and obligations.' },
  { icon: Shield, title: 'Risk Identification', desc: 'Flags compliance risks and unusual terms in contracts.' },
  { icon: AlertTriangle, title: 'Rule-Based Approach', desc: 'Keyword matching — not ML — for auditable results.' },
]

const roadmap = [
  { title: 'Voice-to-Chart', desc: 'Speak a question, get an interactive chart.' },
  { title: 'Automated Journal Entries', desc: 'AI drafts entries from natural language with approval.' },
  { title: 'Multi-Document Analysis', desc: 'Comparative financial analysis across documents.' },
  { title: 'Natural Language to SQL', desc: 'Plain English queries without writing code.' },
  { title: 'Audit Trail Summarization', desc: 'Executive summaries for compliance reviews.' },
  { title: 'Predictive Insights', desc: 'Forecasting from historical data patterns.' },
]
const agenticSteps = [
  { icon: Play, color: 'text-green-400', text: 'Task: Analyze trial balance for anomalies' },
  { icon: CheckCircle2, color: 'text-sea-400', text: 'Fetched company context' },
  { icon: CheckCircle2, color: 'text-sea-400', text: 'Extracted 847 line items from TB_2026_Q2.xlsx' },
  { icon: CheckCircle2, color: 'text-sea-400', text: 'Flagged 3 unusual variance entries' },
  { icon: Sparkles, color: 'text-sea-400', text: 'Report generated with executive summary' },
]
const onboardingBullets = [
  'Step-by-step for 500+ lease parameters',
  'Real-time validation with explanations',
  'Automatic NPV, depreciation, interest',
  'Modification and remeasurement walkthrough',
]
const contractResults = [
  'Right-of-use asset identified',
  'Lease liability: $1.2M (5yr)',
  'Keywords: "lease", "premises", "rent"',
]

export default function AIAssistant() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">AI-Powered Financial Intelligence</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Intelligence That<br /><span className="gradient-text">Understands Your Data</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Multi-provider AI with automatic failover, contextual chat, agentic analysis,
            document intelligence, and rule-based contract classification.
          </p>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Globe className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Multi-Provider Architecture</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">Six LLM providers with automatic API key rotation and failover.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {providers.map((p, i) => (
              <AnimatedSection key={p.name} delay={i * 0.05}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full group" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${p.color} bg-opacity-20 flex items-center justify-center mb-3`}>
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{p.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{p.model}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="mt-6">
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <Lock className="w-5 h-5 text-sea-400 flex-shrink-0" />
              <p className="text-sm text-gray-300">API keys encrypted and rotated automatically. No single provider sees your full dataset.</p>
            </div>
          </AnimatedSection>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">01</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-3">Contextual AI Chat</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Ask about your financial data in plain language. AI fetches company context automatically.
              </p>
              <div className="space-y-4">
                {chatFeatures.map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-4 h-4 text-sea-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <AnimatedSection direction="right">
              <div className="glass-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-sea-400/20 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-sea-400" />
                  </div>
                  <span className="text-sm font-medium text-white">AI Assistant</span>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-sea-400/10 text-sea-400">6 providers</span>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <p className="text-sm text-gray-300">What is our current lease liability?</p>
                </div>
                <div className="bg-sea-400/5 border border-sea-400/10 rounded-xl p-4">
                  <p className="text-sm text-gray-300">
                    Total property lease liability: <span className="text-sea-400 font-semibold">$4.2M</span> across 12 active leases.
                    Nearest maturity: Lease #2024-003 — $380K due Q1 2027.
                  </p>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <p className="text-sm text-gray-300">Show me the IFRS 16 balance sheet impact.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <AnimatedSection direction="left">
              <div className="glass-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-violet-400/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className="text-sm font-medium text-white">Agentic Mode</span>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-violet-400/10 text-violet-400">autonomous</span>
                </div>
                {agenticSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                    <step.icon className={`w-3 h-3 ${step.color}`} />
                    <span>{step.text}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <div>
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">02</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-3">Agentic Analysis</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Background AI agents execute complex tasks autonomously — plan, execute, and report.
              </p>
              <div className="space-y-4">
                {agenticFeatures.map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-4 h-4 text-sea-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <FileSearch className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Document Intelligence</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">Upload documents. AI indexes and references them when answering questions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {docFeatures.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-medium text-sea-400 uppercase tracking-widest">03</span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-3">Contract Analysis</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Classify contracts into IFRS categories via rule-based keyword matching. Deterministic and auditable.
              </p>
              <div className="glass-card rounded-xl p-4 flex items-start gap-3 mb-6">
                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-300">Rule-based — not ML. Deterministic and auditable results.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contractFeatures.map((f) => (
                  <div key={f.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-4 h-4 text-sea-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                      <p className="text-sm text-gray-400 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <AnimatedSection direction="right">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-white mb-4">Classification Example</h3>
                <div className="space-y-3">
                  <div className="glass-light rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-400">Input Contract</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-400/10 text-blue-400">PDF</span>
                    </div>
                    <p className="text-sm text-white font-medium">Office Lease — ABC Properties</p>
                  </div>
                  <div className="flex justify-center"><div className="w-px h-6 bg-sea-400/30" /></div>
                  <div className="bg-sea-400/5 border border-sea-400/10 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-sea-400">Result</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-sea-400/10 text-sea-400">IFRS 16</span>
                    </div>
                    <div className="space-y-2">
                      {contractResults.map((t) => (
                        <div key={t} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-sea-400" />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <InteractiveTile className="glass-card rounded-3xl p-10 sm:p-12" glowColor="rgba(20, 184, 158, 0.1)">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">IFRS 16 Onboarding</h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  AI guides you through lease setup — from data entry to compliance.
                </p>
                <div className="space-y-3">
                  {onboardingBullets.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-sea-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                  <div className="w-8 h-8 rounded-full bg-sea-400/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-sea-400" />
                  </div>
                  <span className="text-sm font-medium text-white">Onboarding Assistant</span>
                </div>
                <div className="space-y-3">
                  <div className="glass-light rounded-xl p-3">
                    <p className="text-sm text-gray-300">How do I set up a new office lease?</p>
                  </div>
                  <div className="bg-sea-400/5 border border-sea-400/10 rounded-xl p-3">
                    <p className="text-sm text-gray-300">
                      Start with <span className="text-sea-400 font-medium">Lease Classification</span>.
                      Enter the <span className="text-white font-medium">commencement date</span>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveTile>
        </AnimatedSection>
        <AnimatedSection className="mb-24">
          <div className="text-center mb-12">
            <Clock className="w-10 h-10 text-sea-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white">Roadmap</h2>
            <p className="text-gray-400 mt-2 max-w-xl mx-auto">Features in development.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {roadmap.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.05}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.08)">
                  <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">Coming Soon</span>
                  <h3 className="text-base font-semibold text-white mt-2 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <InteractiveTile className="glass-card rounded-3xl p-12 text-center glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">See the AI in Action</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Multi-provider AI, agentic analysis, and document intelligence — working together.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Request a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
