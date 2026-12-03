import { Link } from 'react-router-dom'
import {
  Bot,
  MessageSquare,
  FileSearch,
  FileSignature,
  AlertTriangle,
  ArrowRight,
  Zap,
} from 'lucide-react'
import DocLayout from '../../components/DocLayout'

const capabilities = [
  {
    icon: MessageSquare,
    title: 'Multi-Provider Chat',
    description:
      'The AI assistant supports multiple LLM providers — OpenAI, Anthropic, Google, and others. Configure your preferred provider in settings and switch at any time. Each provider has different strengths in reasoning, speed, and cost.',
    note: null,
  },
  {
    icon: Bot,
    title: 'Agentic Analysis',
    description:
      'The AI can reason step-by-step through your financial data. Ask it to analyze trial balance changes, explain variances, or review consolidation results. It reads your actual data and provides grounded responses.',
    note: 'AI responses should always be reviewed by a qualified accountant. The AI is a tool for efficiency, not a replacement for professional judgment.',
  },
  {
    icon: FileSearch,
    title: 'Document Intelligence',
    description:
      'Upload financial documents — PDFs, images, or scanned statements — and the AI will extract text, identify key figures, and answer questions about the content. Useful for comparing vendor statements against your records.',
    note: 'Document extraction accuracy depends on document quality. Always verify critical figures manually.',
  },
  {
    icon: FileSignature,
    title: 'Contract Analysis',
    description:
      'Upload lease agreements, service contracts, or other financial documents. The AI can extract key terms like payment schedules, renewal dates, and rate changes to support IFRS 16 lease recognition or expense analysis.',
    note: 'Contract analysis extracts data points — it does not make accounting decisions. Review extracted data before posting.',
  },
  {
    icon: Zap,
    title: 'Formula Assistance',
    description:
      'The AI pane helps author, explain, and troubleshoot inline formula tags and math expressions used in Office add-ins. Formulas auto-evaluate when linked Excel values change.',
    note: 'Always verify AI-suggested formulas before using in financial reporting.',
  },
]

const limitations = [
  'AI cannot post journals or make changes to your data without your explicit approval.',
  'AI responses may occasionally contain inaccuracies. Always verify financial figures.',
  'Document extraction works best with clear, high-quality source documents.',
  'AI provider availability depends on your chosen provider and their service status.',
  'Sensitive data handling should follow your organization\'s data governance policies.',
]

export default function AIDoc() {
  return (
    <DocLayout title="AI Assistant">
      <p className="text-gray-300 text-lg leading-relaxed mb-4">
        The IFRS Tool includes an AI assistant that helps you work faster with your financial
        data. It can answer questions, analyze documents, and assist with research — but it is
        a tool, not a replacement for professional judgment.
      </p>

      <div className="glass-card rounded-xl p-4 mb-10 border-l-4 border-yellow-400/50">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-gray-300 text-sm leading-relaxed">
              <strong className="text-white">Important:</strong> AI in the IFRS Tool is designed
              to assist, not replace, qualified accountants. All AI-generated outputs should be
              reviewed and validated before being used in financial reporting or decision-making.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 mb-14">
        {capabilities.map((cap) => {
          const Icon = cap.icon
          return (
            <div key={cap.title} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-sea-400/10 border border-sea-400/20 flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5 text-sea-400" />
                </div>
                <h3 className="text-white font-semibold">{cap.title}</h3>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm mb-2">{cap.description}</p>
              {cap.note && (
                <div className="flex items-start gap-2 text-xs text-yellow-400/80 mt-2">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>{cap.note}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <section className="mb-14">
        <h2 className="text-xl font-bold text-white mb-4">Current Limitations</h2>
        <ul className="space-y-2">
          {limitations.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-sea-400 font-mono mt-0.5">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white mb-4">Related Docs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/docs/admin/settings"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                Settings
              </div>
              <div className="text-gray-500 text-sm">Configure your AI provider and API keys</div>
            </div>
          </Link>
          <Link
            to="/docs/ifrs-16"
            className="glass rounded-xl p-4 hover:border-sea-400/30 transition-all group flex items-start gap-3"
          >
            <ArrowRight className="w-4 h-4 text-sea-400 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div>
              <div className="text-white font-medium group-hover:text-sea-400 transition-colors">
                IFRS 16
              </div>
              <div className="text-gray-500 text-sm">AI-assisted lease document processing</div>
            </div>
          </Link>
        </div>
      </section>
    </DocLayout>
  )
}
