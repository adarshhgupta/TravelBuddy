import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Star, ChevronDown, Check, Zap, Shield, Globe, Users } from 'lucide-react'
import { STATS, TESTIMONIALS, FAQS } from '../utils/constants'
import { useScrollToTop } from '../hooks/useScrollAnimation'

/* ── Fade-up animation variant ── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

/* ── Floating traveler cards shown in hero ── */
const FLOATING_CARDS = [
  { name: 'Aanya', dest: '🗻 Nepal', match: '98%', color: 'from-pink-500 to-rose-500',     style: 'top-16  left-4  lg:-left-8' },
  { name: 'Marcus', dest: '🏛️ Rome',  match: '95%', color: 'from-blue-500 to-indigo-500',   style: 'bottom-24 left-4 lg:-left-4' },
  { name: 'Priya',  dest: '🏝️ Bali',  match: '97%', color: 'from-teal-500 to-emerald-500',  style: 'top-10  right-4  lg:-right-8' },
  { name: 'Jordan', dest: '🏔️ Iceland', match: '93%', color: 'from-amber-500 to-orange-500', style: 'bottom-20 right-4 lg:-right-4' },
]

/* ── Benefits ── */
const BENEFITS = [
  { icon: <Zap size={22} />,    title: 'Smart Matching',     desc: 'AI-powered compatibility based on 40+ factors.',          color: 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400' },
  { icon: <Shield size={22} />, title: 'Verified & Safe',    desc: 'Multi-layer identity verification for every user.',       color: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400' },
  { icon: <Globe size={22} />,  title: '120+ Countries',     desc: 'Find companions heading anywhere in the world.',          color: 'bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400' },
  { icon: <Users size={22} />,  title: 'Group & Solo',       desc: 'Travel solo or form groups with like-minded adventurers.', color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' },
]

export default function Home() {
  useScrollToTop()
  const [openFaq, setOpenFaq] = useState(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <main>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-primary-950 to-indigo-950">
        {/* Orb decorations */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — copy */}
            <motion.div initial="hidden" animate="show" variants={stagger}>
              {/* Badge */}
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-primary-300 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                50,000+ Travelers on Waitlist
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                Travel the World{' '}
                <span className="bg-gradient-to-r from-primary-400 via-violet-400 to-coral-400 bg-clip-text text-transparent">
                  with the Right Companion
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-lg">
                TravelBuddy matches solo travelers based on destination, interests, budget, and travel style. Never explore alone — find your perfect adventure partner.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-10">
                <Link to="/contact" className="btn-primary px-8 py-3.5 text-base shadow-2xl shadow-primary-500/30">
                  Join Free Waitlist <ArrowRight size={18} />
                </Link>
                <Link to="/how-it-works" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-200">
                  See How It Works
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                {['No credit card required', 'Free forever plan', 'Verified travelers'].map(t => (
                  <span key={t} className="flex items-center gap-1.5">
                    <Check size={14} className="text-green-400" /> {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — visual with floating cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center h-[520px]"
            >
              {/* Central globe/map illustration */}
              <div className="relative w-72 h-72">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-500/30 to-indigo-500/30 border border-white/10 flex items-center justify-center text-8xl animate-pulse-slow backdrop-blur-sm">
                  🌍
                </div>
                {/* Orbit rings */}
                <div className="absolute inset-[-20px] rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-[-40px] rounded-full border border-white/5 animate-[spin_30s_linear_infinite_reverse]" />
              </div>

              {/* Floating match cards */}
              {FLOATING_CARDS.map((card, i) => (
                <motion.div
                  key={card.name}
                  className={`absolute ${card.style} glass rounded-2xl p-3.5 shadow-2xl min-w-[140px]`}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 1.2, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white text-xs font-bold`}>
                      {card.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{card.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{card.dest}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Match</span>
                    <span className="text-sm font-bold text-primary-500">{card.match}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${card.color} rounded-full`} style={{ width: card.match }} />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-1 text-xs"
        >
          Scroll to explore
          <ChevronDown size={18} />
        </motion.div>
      </section>

      {/* ═══════════════════ STATS ═══════════════════ */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{stat.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS PREVIEW ═══════════════════ */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Simple Process</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Start in 4 Easy Steps
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              From creating your profile to exploring the world with a trusted companion — TravelBuddy makes it effortless.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { step: '01', icon: '👤', title: 'Create Profile', desc: 'Share your travel style, interests & preferences' },
              { step: '02', icon: '✈️', title: 'Add Travel Plans', desc: 'Post where you\'re going and when' },
              { step: '03', icon: '🔍', title: 'Discover Matches', desc: 'AI finds your most compatible companions' },
              { step: '04', icon: '🤝', title: 'Plan Together', desc: 'Connect, chat, and explore the world' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative bg-white dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/50 card-hover"
              >
                {i < 3 && (
                  <div className="hidden lg:block absolute top-10 -right-3 text-slate-200 dark:text-slate-700 text-2xl z-10">→</div>
                )}
                <div className="text-4xl mb-4">{s.icon}</div>
                <div className="text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">{s.step}</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/how-it-works" className="btn-secondary">
              Learn More About the Process <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ BENEFITS ═══════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Why TravelBuddy</motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-6">
                Travel smarter,<br />safer, and happier
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 mb-8">
                Solo travel doesn't have to mean lonely travel. TravelBuddy connects you with verified, compatible companions who share your passion for exploration.
              </motion.p>
              <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-4">
                {BENEFITS.map(b => (
                  <motion.div key={b.title} variants={fadeUp} className="flex gap-4 items-start p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${b.color}`}>
                      {b.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{b.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — illustration card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-500 to-indigo-600 p-8 text-white shadow-2xl shadow-primary-500/20">
                {/* Mock app UI */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">🧳</div>
                    <div>
                      <div className="font-bold">Your Perfect Match</div>
                      <div className="text-primary-200 text-sm">Compatibility Score</div>
                    </div>
                    <div className="ml-auto text-3xl font-extrabold">97%</div>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-white rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: '97%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                    />
                  </div>
                </div>

                {['Travel Style', 'Budget Range', 'Interests', 'Safety Score'].map((item, i) => (
                  <div key={item} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <span className="text-primary-100 text-sm">{item}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }, (_, j) => (
                        <div key={j} className={`w-4 h-4 rounded-sm ${j < (5 - i % 2) ? 'bg-white' : 'bg-white/20'}`} />
                      ))}
                    </div>
                  </div>
                ))}

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-white text-slate-900 rounded-2xl px-4 py-2 shadow-xl text-sm font-bold animate-float">
                  🛡️ Verified User
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white text-slate-900 rounded-2xl px-4 py-2 shadow-xl text-sm font-bold animate-float-delayed">
                  ✨ AI Matched
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Traveler Stories</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Loved by Adventurers Worldwide
            </motion.h2>
          </motion.div>

          {/* Featured testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto bg-white dark:bg-slate-800/60 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 dark:border-slate-700/50 mb-8"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }, (_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 italic leading-relaxed mb-8">
                "{TESTIMONIALS[activeTestimonial].text}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${TESTIMONIALS[activeTestimonial].color} flex items-center justify-center text-white font-bold`}>
                  {TESTIMONIALS[activeTestimonial].avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{TESTIMONIALS[activeTestimonial].name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{TESTIMONIALS[activeTestimonial].role}</div>
                </div>
                <span className="ml-auto text-xs font-medium px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
                  ✈️ {TESTIMONIALS[activeTestimonial].trip}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Selector dots / thumbnails */}
          <div className="flex justify-center gap-3">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${i === activeTestimonial ? 'bg-primary-500 w-8' : 'bg-slate-300 dark:bg-slate-600 hover:bg-primary-300'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ FAQ ═══════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Got Questions?</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
              Frequently Asked Questions
            </motion.h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl border border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/40 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-slate-900 dark:text-white"
                >
                  {faq.q}
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={18} className="text-slate-400 shrink-0" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <p className="text-slate-500 dark:text-slate-400 mb-4">Still have questions?</p>
            <Link to="/contact" className="btn-primary">Contact Our Team</Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
