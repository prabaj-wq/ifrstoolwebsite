import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, MapPin, Phone, Send, MessageSquare, Clock, Globe,
  ArrowRight, CheckCircle2, Building2
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'contact@allinonecomp.com', href: 'mailto:contact@allinonecomp.com' },
  { icon: Globe, label: 'Website', value: 'allinonecomp.com', href: '#' },
  { icon: Clock, label: 'Support Hours', value: '24/7 Enterprise Support', href: '' },
  { icon: MapPin, label: 'Coverage', value: 'Global — 20+ Countries', href: '' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    plan: '',
    message: '',
    employees: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm font-medium text-sea-400 uppercase tracking-wider">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-5">
            Let's Start a
            <br />
            <span className="gradient-text">Conversation</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you need a demo, have questions about IFRS compliance, or want to discuss 
            a custom deployment — we're here to help.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="glass-card rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sea-400/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-sea-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="text-sm text-white hover:text-sea-400 transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-sm text-white">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass-card rounded-xl p-6">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-sea-400" />
                  What to Expect
                </h3>
                <div className="space-y-3">
                  {[
                    'Response within 24 hours',
                    'Personalized product demo',
                    'No commitment required',
                    'Custom pricing for Enterprise',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sea-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="up" className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-8 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-sea-400/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-sea-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-gray-400 max-w-md mx-auto">
                    Thank you for reaching out. Our team will get back to you within 24 hours 
                    with a personalized response.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', role: '', plan: '', message: '', employees: '' }) }}
                    className="btn-secondary mt-8"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Company *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Your Role</label>
                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                      >
                        <option value="" className="bg-[#0a0f1a]">Select your role</option>
                        <option value="cfo" className="bg-[#0a0f1a]">CFO / Finance Director</option>
                        <option value="controller" className="bg-[#0a0f1a]">Group Financial Controller</option>
                        <option value="compliance" className="bg-[#0a0f1a]">IFRS Compliance Officer</option>
                        <option value="analyst" className="bg-[#0a0f1a]">Financial Analyst</option>
                        <option value="it" className="bg-[#0a0f1a]">IT Director / CIO</option>
                        <option value="auditor" className="bg-[#0a0f1a]">Internal Auditor</option>
                        <option value="other" className="bg-[#0a0f1a]">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Interested In</label>
                      <select
                        name="plan"
                        value={formData.plan}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                      >
                        <option value="" className="bg-[#0a0f1a]">Select a plan</option>
                        <option value="starter" className="bg-[#0a0f1a]">Starter ($499/mo)</option>
                        <option value="professional" className="bg-[#0a0f1a]">Professional ($1,499/mo)</option>
                        <option value="enterprise" className="bg-[#0a0f1a]">Enterprise (Custom)</option>
                        <option value="demo" className="bg-[#0a0f1a]">Just a Demo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Number of Entities</label>
                      <select
                        name="employees"
                        value={formData.employees}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all"
                      >
                        <option value="" className="bg-[#0a0f1a]">Select range</option>
                        <option value="1-10" className="bg-[#0a0f1a]">1 – 10 entities</option>
                        <option value="11-50" className="bg-[#0a0f1a]">11 – 50 entities</option>
                        <option value="51-100" className="bg-[#0a0f1a]">51 – 100 entities</option>
                        <option value="100+" className="bg-[#0a0f1a]">100+ entities</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/30 transition-all resize-none"
                      placeholder="Tell us about your requirements, challenges, or questions..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    By submitting this form, you agree to our Privacy Policy. We'll never share your data.
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
