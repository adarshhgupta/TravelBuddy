import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Phone, Check, ArrowRight, Send } from 'lucide-react'
import { useScrollToTop } from '../hooks/useScrollAnimation'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

const INTERESTS = [
  'Solo female travel', 'Budget backpacking', 'Luxury travel', 'Adventure sports',
  'Cultural exploration', 'Food travel', 'Photography', 'Remote work / Digital nomad',
]

const CONTACT_CARDS = [
  { icon: Mail,   title: 'Email Us',     value: 'adarshkumar1101@gmail.com',  href: 'mailto:adarshkumar1101@gmail.com', desc: 'We reply within 24 hours.' },
  { icon: MapPin, title: 'Our Office',   value: 'Bengaluru, India',           href: '#',                                desc: 'Come say hi sometime.' },
  { icon: Phone,  title: 'Press & Media', value: 'adarshkumar1101@gmail.com', href: 'mailto:adarshkumar1101@gmail.com', desc: 'For media inquiries.' },
]

export default function Contact() {
  useScrollToTop()

  const [form, setForm] = useState({ name: '', email: '', destination: '', travelDate: '', travelStyle: '', interests: [], message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })

  function toggleInterest(interest) {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  function handleWaitlist(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-950 text-white">
        <div className="container-xl text-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.span variants={fadeUp} className="text-primary-300 font-semibold text-sm uppercase tracking-widest">Get in Touch</motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-3 mb-6">
              Be the First to{' '}
              <span className="bg-gradient-to-r from-primary-400 to-coral-400 bg-clip-text text-transparent">
                Experience TravelBuddy
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-300 max-w-2xl mx-auto">
              Join 50,000+ travelers on the waitlist. Early access members get 3 months of Explorer plan free.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">

            {/* Waitlist form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                      <Check size={36} className="text-green-500" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">You're on the list! 🎉</h2>
                    <p className="text-lg text-slate-500 dark:text-slate-400 mb-2">
                      Welcome to the TravelBuddy community, <strong className="text-slate-900 dark:text-white">{form.name}</strong>!
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                      We'll send early access details to <strong className="text-slate-900 dark:text-white">{form.email}</strong>.
                    </p>
                    <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-6 text-left max-w-sm mx-auto">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-3">What happens next?</h4>
                      <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        {[
                          'Check your inbox for a confirmation email',
                          'We\'ll notify you when early access opens',
                          'Get 3 months of Explorer plan free',
                          'Be part of shaping TravelBuddy\'s features',
                        ].map(step => (
                          <li key={step} className="flex gap-2">
                            <Check size={14} className="text-primary-500 shrink-0 mt-0.5" /> {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">Join the Waitlist</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">Tell us a bit about yourself so we can match you better on day one.</p>

                    <form onSubmit={handleWaitlist} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
                          <input
                            required
                            value={form.name}
                            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                            placeholder="Priya Sharma"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address *</label>
                          <input
                            required
                            type="email"
                            value={form.email}
                            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                            placeholder="priya@example.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Dream Destination</label>
                          <input
                            value={form.destination}
                            onChange={e => setForm(p => ({ ...p, destination: e.target.value }))}
                            placeholder="e.g. Japan, Bali, Morocco"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Planned Travel Date</label>
                          <input
                            type="month"
                            value={form.travelDate}
                            onChange={e => setForm(p => ({ ...p, travelDate: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Travel Style</label>
                        <select
                          value={form.travelStyle}
                          onChange={e => setForm(p => ({ ...p, travelStyle: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        >
                          <option value="">Select your travel style...</option>
                          <option>Budget backpacker (₹1,000–2,500/day)</option>
                          <option>Mid-range explorer (₹2,500–6,000/day)</option>
                          <option>Comfort traveler (₹6,000–12,000/day)</option>
                          <option>Luxury traveler (₹12,000+/day)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Travel Interests (select all that apply)</label>
                        <div className="flex flex-wrap gap-2">
                          {INTERESTS.map(interest => (
                            <button
                              key={interest}
                              type="button"
                              onClick={() => toggleInterest(interest)}
                              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                                form.interests.includes(interest)
                                  ? 'bg-primary-600 text-white border-primary-600'
                                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-primary-400'
                              }`}
                            >
                              {interest}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Anything else you'd like us to know?</label>
                        <textarea
                          rows={3}
                          value={form.message}
                          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                          placeholder="Tell us about your travel goals or any features you'd love to see..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 text-base justify-center disabled:opacity-70"
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Joining Waitlist...
                          </>
                        ) : (
                          <>Join Free Waitlist <ArrowRight size={18} /></>
                        )}
                      </button>

                      <p className="text-xs text-center text-slate-400">
                        By joining, you agree to our{' '}
                        <a href="#" className="text-primary-500 hover:underline">Terms</a> and{' '}
                        <a href="#" className="text-primary-500 hover:underline">Privacy Policy</a>.
                        We'll never spam you. Unsubscribe anytime.
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-3xl p-6 text-white"
              >
                <h3 className="font-bold text-lg mb-4">🎁 Early Access Perks</h3>
                <ul className="space-y-3">
                  {[
                    '3 months Explorer plan free',
                    'Priority access before public launch',
                    'Founding Member badge on profile',
                    'Direct input on features',
                    'Exclusive community access',
                    'Early bird discount (up to 50% off)',
                  ].map(perk => (
                    <li key={perk} className="flex items-center gap-2.5 text-sm text-primary-100">
                      <Check size={15} className="text-white shrink-0" /> {perk}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Waitlist progress */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-6"
              >
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Waitlist Progress</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">We're launching soon. Join before spots fill up!</p>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600 dark:text-slate-400">50,247 joined</span>
                  <span className="font-bold text-primary-600 dark:text-primary-400">Goal: 75K</span>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '67%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">67% of launch goal reached</p>
              </motion.div>

              {/* Contact cards */}
              {CONTACT_CARDS.map((card, i) => (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-4 bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-5 card-hover block"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                    <card.icon size={18} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">{card.title}</div>
                    <div className="text-primary-600 dark:text-primary-400 text-sm">{card.value}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{card.desc}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form (General) */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl max-w-2xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
              Have a Question?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-500 dark:text-slate-400">
              For press inquiries, partnerships, or general questions — we're here.
            </motion.p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={e => { e.preventDefault(); alert('Message sent! We\'ll be in touch soon.') }}
            className="bg-white dark:bg-slate-800/60 rounded-3xl border border-slate-100 dark:border-slate-700/50 p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name</label>
                <input
                  value={contactForm.name}
                  onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
              <input
                value={contactForm.subject}
                onChange={e => setContactForm(p => ({ ...p, subject: e.target.value }))}
                placeholder="Partnership / Press / General inquiry..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
              <textarea
                rows={4}
                value={contactForm.message}
                onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                placeholder="Tell us what's on your mind..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full py-3.5 justify-center">
              <Send size={16} /> Send Message
            </button>
          </motion.form>
        </div>
      </section>
    </main>
  )
}
