import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Mail, MapPin, Send, Clock, Globe, Phone, Building2,
  CheckCircle2, ArrowRight, Headphones, Handshake, Wrench
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import InteractiveTile from '../components/InteractiveTile'

const inquiryTypes = [
  { value: 'sales-demo', label: 'Sales Demo' },
  { value: 'technical-support', label: 'Technical Support' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'implementation', label: 'Implementation' },
  { value: 'custom-requirements', label: 'Custom Requirements' },
  { value: 'partnership', label: 'Partnership' },
]

const inquiryCards = [
  { icon: Headphones, title: 'Sales Demo', description: 'See the platform in action with a personalized walkthrough.', link: '/demo', color: 'from-blue-400 to-cyan-500' },
  { icon: Wrench, title: 'Technical Support', description: 'Get help with setup, troubleshooting, or platform questions.', link: '/support', color: 'from-sea-400 to-emerald-500' },
  { icon: Handshake, title: 'Consulting', description: 'Expert guidance for IFRS compliance and implementation.', link: '/contact', color: 'from-violet-400 to-purple-500' },
]

const faqs = [
  { q: 'How quickly will I get a response?', a: 'We aim to respond within 24 hours during business days. Enterprise customers receive priority support with faster response times.' },
  { q: 'Can I schedule a demo directly?', a: 'Yes! Use the form or visit our Demo page to book a personalized session with our team.' },
  { q: 'Do you offer on-site consulting?', a: 'We offer both remote and on-site consulting depending on your location and requirements. Contact us to discuss options.' },
]

interface FormData {
  name: string; email: string; company: string; phone: string
  inquiryType: string; message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', company: '', phone: '', inquiryType: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const inquiryLabel = inquiryTypes.find(t => t.value === formData.inquiryType)?.label || 'General Inquiry'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    const subject = encodeURIComponent(`[${inquiryLabel}] ${formData.name} - ${formData.company || 'N/A'}`)
    const body = encodeURIComponent(
      `Full Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nPhone: ${formData.phone || 'N/A'}\nInquiry Type: ${inquiryLabel}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:prabanajnprasanaacca@outlook.com?subject=${subject}&body=${body}`, '_blank')
    setTimeout(() => { setSending(false); setSubmitted(true) }, 600)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setSubmitted(false)
    setFormData({ name: '', email: '', company: '', phone: '', inquiryType: '', message: '' })
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Contact Us</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to transform your IFRS compliance workflow? Reach out for a demo,
            support, or to discuss your organization's needs.
          </p>
        </AnimatedSection>

        {/* Form + Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'prabanajnprasanaacca@outlook.com', href: 'mailto:prabanajnprasanaacca@outlook.com' },
                { icon: MapPin, label: 'Location', value: 'India — Serving Clients Worldwide' },
                { icon: Clock, label: 'Support', value: 'Enterprise Support Available' },
                { icon: Globe, label: 'Website', value: 'ifrstool.vercel.app', href: 'https://ifrstool.vercel.app' },
              ].map((info) => (
                <InteractiveTile key={info.label} className="glass-card rounded-xl p-5 flex items-start gap-4" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="text-sm text-white hover:text-sea-400 transition-colors" target="_blank" rel="noopener noreferrer">
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-sm text-white">{info.value}</div>
                    )}
                  </div>
                </InteractiveTile>
              ))}
              <InteractiveTile className="glass-card rounded-xl p-6" glowColor="rgba(20, 184, 158, 0.08)">
                <h3 className="text-base font-bold text-white mb-4">What to Expect</h3>
                <div className="space-y-3">
                  {['Response within 24 hours', 'Personalized product demo', 'No commitment required', 'Custom pricing for Enterprise'].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </InteractiveTile>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="up" className="lg:col-span-2">
            <InteractiveTile className="glass-card rounded-2xl p-8 sm:p-10" glowColor="rgba(20, 184, 158, 0.06)">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-sea-400/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-sea-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Email Client Opened!</h3>
                  <p className="text-gray-400 max-w-md mx-auto mb-6">
                    Your email client should have opened with the message pre-filled. If it didn't,
                    please copy the address and send manually to <span className="text-sea-400">prabanajnprasanaacca@outlook.com</span>
                  </p>
                  <button onClick={resetForm} className="btn-secondary">Send Another Message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="Acme Corp" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="+1 (555) 123-4567" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Inquiry Type</label>
                    <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all">
                      <option value="" className="bg-[#0a0f1a]">Select inquiry type</option>
                      {inquiryTypes.map(t => (
                        <option key={t.value} value={t.value} className="bg-[#0a0f1a]">{t.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all resize-none"
                      placeholder="Tell us about your requirements, challenges, or questions..." />
                  </div>
                  <button type="submit" disabled={sending}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                    {sending ? 'Opening Email Client...' : <><Send className="w-4 h-4" /> Send Message</>}
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    Your message will be sent to prabanajnprasanaacca@outlook.com via your email client.
                  </p>
                </form>
              )}
            </InteractiveTile>
          </AnimatedSection>
        </div>

        {/* Inquiry Type Cards */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">How Can We Help?</h2>
            <p className="text-gray-400 mt-2">Choose the right channel for your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {inquiryCards.map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 0.1}>
                <InteractiveTile className="glass-card rounded-2xl p-6 h-full flex flex-col" glowColor="rgba(20, 184, 158, 0.1)">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-400 flex-1 mb-4">{card.description}</p>
                  <Link to={card.link} className="inline-flex items-center gap-2 text-sm font-medium text-sea-400 hover:text-sea-300 transition-colors">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </InteractiveTile>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* FAQ */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <InteractiveTile className="glass-card rounded-xl p-6" glowColor="rgba(20, 184, 158, 0.08)">
                  <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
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
              Join organizations worldwide using the IFRS Tool to streamline compliance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Request Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary inline-flex items-center gap-2">
                View Pricing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </InteractiveTile>
        </AnimatedSection>
      </div>
    </div>
  )
}
