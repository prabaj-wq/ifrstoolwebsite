import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Settings, Building2, FileSpreadsheet,
  BarChart3, Layers, HeadphonesIcon, GraduationCap, PhoneCall,
  User, Mail, Globe, MapPin, CheckCircle2, ChevronRight, Zap
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const services = [
  { icon: Settings, title: 'IFRS Implementation Support', description: 'End-to-end guidance for IFRS compliance across your organization.' },
  { icon: Layers, title: 'Accounting Configuration', description: 'Set up chart of accounts, fiscal periods, and entity structures.' },
  { icon: Building2, title: 'Consolidation Setup', description: 'Configure multi-entity consolidation structures and elimination rules.' },
  { icon: FileSpreadsheet, title: 'Lease Accounting Setup', description: 'Configure your complete IFRS 16 lease portfolio and calculations.' },
  { icon: BarChart3, title: 'Asset Accounting Setup', description: 'Set up IAS 16 asset registers and depreciation schedules.' },
  { icon: BookOpen, title: 'Reporting Setup', description: 'Build custom reports and dashboards in Report Studio.' },
  { icon: Zap, title: 'Excel Integration Setup', description: 'Configure Excel add-ins and live edit capabilities.' },
  { icon: HeadphonesIcon, title: 'System Implementation', description: 'Full platform deployment, migration, and configuration.' },
  { icon: GraduationCap, title: 'Training', description: 'Comprehensive user training for all platform modules.' },
  { icon: PhoneCall, title: 'Technical Support', description: 'Ongoing platform support, troubleshooting, and updates.' },
]

const processSteps = [
  { step: '01', title: 'Discovery Call', description: 'We discuss your requirements, current systems, and compliance goals.' },
  { step: '02', title: 'Assessment', description: 'Review your existing setup and create a tailored implementation roadmap.' },
  { step: '03', title: 'Implementation', description: 'Configure, deploy, and integrate the platform to your specifications.' },
  { step: '04', title: 'Training & Handover', description: 'Train your team and ensure smooth adoption of the new system.' },
  { step: '05', title: 'Ongoing Support', description: 'Continuous support and optimization as your needs evolve.' },
]

const tiers = [
  { name: 'Advisory', price: '$250/hr', features: ['Consultation calls', 'Implementation guidance', 'Best practice reviews', 'Knowledge transfer'], recommended: false },
  { name: 'Implementation', price: '$5,000+', features: ['Full platform setup', 'Data migration', 'Custom configuration', 'User training included', '30-day post-launch support'], recommended: true },
  { name: 'Enterprise', price: 'Custom', features: ['Dedicated consultant', 'On-site engagement', 'Custom module development', 'Priority 24/7 support', 'Quarterly business reviews'], recommended: false },
]

export default function Support() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Support & Consulting</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Expert Support &<br /><span className="gradient-text">Consulting</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From initial setup to ongoing optimization — get expert guidance to maximize your IFRS compliance platform investment.
          </p>
        </AnimatedSection>

        {/* Services Grid */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Comprehensive consulting services tailored to your IFRS compliance needs.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.05}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center mb-4">
                    <service.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Consultant Profile */}
        <AnimatedSection className="mb-20">
          <InteractiveTile className="glass-card rounded-3xl p-8 sm:p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-sea-400/20 to-sea-600/20 border border-sea-400/30 flex items-center justify-center flex-shrink-0">
                <User className="w-14 h-14 text-sea-400" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-1">Prasana SS</h3>
                <p className="text-sea-400 font-medium mb-3">Founder & Lead Consultant</p>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl mb-4">
                  Based in India, serving clients worldwide. Specializing in IFRS compliance, financial consolidation, 
                  lease accounting, and enterprise performance management systems.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4 text-sea-400" /> India
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Globe className="w-4 h-4 text-sea-400" /> Serving Clients Worldwide
                  </div>
                  <a href="mailto:prabanajnprasanaacca@outlook.com" className="flex items-center gap-2 text-gray-400 hover:text-sea-400 transition-colors">
                    <Mail className="w-4 h-4 text-sea-400" /> prabanajnprasanaacca@outlook.com
                  </a>
                </div>
              </div>
            </div>
          </InteractiveTile>
        </AnimatedSection>

        {/* Implementation Process */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-xl mx-auto">A structured approach to ensure successful platform implementation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 0.1}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full text-center relative" glowColor="rgba(20, 184, 158, 0.08)">
                  <div className="text-3xl font-bold text-sea-400/30 mb-3">{step.step}</div>
                  <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.description}</p>
                  {i < processSteps.length - 1 && (
                    <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sea-400/40" />
                  )}
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Support Tiers */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Engagement Tiers</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Flexible engagement models to match your needs and budget.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <AnimatedSection key={tier.name} delay={i * 0.1}>
                <InteractiveTile
                  className={`glass-card rounded-2xl p-8 h-full relative ${
                    tier.recommended ? 'ring-2 ring-sea-400/40 shadow-xl shadow-sea-500/10' : ''
                  }`}
                  glowColor={tier.recommended ? 'rgba(20, 184, 158, 0.2)' : 'rgba(20, 184, 158, 0.08)'}
                >
                  {tier.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sea-400 to-sea-600 text-white text-xs font-semibold">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold gradient-text mb-6">{tier.price}</div>
                  <div className="space-y-3 mb-8">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      tier.recommended ? 'btn-primary w-full' : 'btn-secondary w-full'
                    }`}
                  >
                    Get Started
                  </Link>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <InteractiveTile className="glass-card rounded-3xl p-10 glow-border" glowColor="rgba(20, 184, 158, 0.15)">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Schedule a free consultation to discuss your IFRS compliance needs and how we can help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="mailto:prabanajnprasanaacca@outlook.com" className="btn-secondary inline-flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email Directly
              </a>
            </div>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
