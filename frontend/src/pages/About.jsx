import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, Heart, Lightbulb } from 'lucide-react'
import { useScrollToTop } from '../hooks/useScrollAnimation'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

const PROBLEMS = [
  { icon: '😟', title: 'Safety Concerns',        desc: 'Solo travelers, especially women, face genuine safety risks traveling alone in unfamiliar countries.' },
  { icon: '💸', title: 'High Solo Travel Costs', desc: 'Solo travelers pay up to 2x more for accommodation, tours, and transport designed for pairs or groups.' },
  { icon: '🧩', title: 'Loneliness on the Road', desc: 'Experiencing beautiful places alone can feel isolating. Great moments are better when shared with someone.' },
  { icon: '🔀', title: 'Incompatible Companions', desc: 'Traveling with wrong people — different budgets, pace, or interests — can ruin the entire experience.' },
]

const SOLUTIONS = [
  { icon: '🛡️', title: 'Verified Safety',         desc: 'Multi-layer ID verification, trust scores, and SOS features ensure your companion is genuine and trustworthy.' },
  { icon: '💰', title: 'Cost Sharing',             desc: 'Find companions to share accommodation, tours, cabs, and experiences — cut costs without cutting quality.' },
  { icon: '🤗', title: 'Meaningful Connections',   desc: 'Meet like-minded adventurers who become lifelong friends. We\'ve seen countless TravelBuddies become best friends.' },
  { icon: '🎯', title: 'Perfect Compatibility',    desc: 'Our AI matches you on 40+ factors — travel style, budget, interests, pace — ensuring genuine compatibility.' },
]

const ROADMAP = [
  { q: 'Q2 2025', label: 'Beta Launch',       done: true,  items: ['Smart AI matching engine', 'Verification system', 'In-app messaging'] },
  { q: 'Q3 2025', label: 'Public Launch',     done: false, items: ['Group travel formation', 'Mobile apps (iOS & Android)', 'Community features'] },
  { q: 'Q4 2025', label: 'Growth Phase',      done: false, items: ['Vendor partnerships', 'Split payment integration', 'AI itinerary builder'] },
  { q: 'Q1 2026', label: 'Global Expansion',  done: false, items: ['20+ language support', 'Regional safety guides', 'Enterprise travel plans'] },
]

export default function About() {
  useScrollToTop()

  return (
    <main className="pt-16">
      {/* ── Hero ── */}
      <section className="section-padding bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-950 text-white">
        <div className="container-xl">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-4xl mx-auto text-center">
            <motion.span variants={fadeUp} className="text-primary-300 font-semibold text-sm uppercase tracking-widest">Our Story</motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-3 mb-6 leading-tight">
              We Believe No One Should{' '}
              <span className="bg-gradient-to-r from-primary-400 to-coral-400 bg-clip-text text-transparent">
                Travel Alone
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              TravelBuddy was born from a simple frustration: finding a trustworthy, compatible travel companion is too hard. We're changing that.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {[
              {
                Icon: Target,
                color: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400',
                label: 'Our Mission',
                text: 'To make safe, affordable, and fulfilling travel accessible to every solo traveler by connecting them with perfectly compatible companions through smart technology and a trusted community.',
              },
              {
                Icon: Eye,
                color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
                label: 'Our Vision',
                text: 'A world where everyone can experience the transformative power of travel without barriers of loneliness, safety concerns, or high costs — because the right companion changes everything.',
              },
            ].map(({ Icon, color, label, text }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-8 border border-slate-100 dark:border-slate-700/50"
              >
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{label}</h3>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>

          {/* Story section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">How It Started</motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-6">
                A Backpack, a Bus, and a Brilliant Idea
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  Our founder, Adarsh Gupta, was sitting alone at a mountain viewpoint in Himachal Pradesh, staring at one of the most breathtaking sunsets he'd ever seen. And he felt inexplicably lonely.
                </p>
                <p>
                  He tried finding a travel companion online — Reddit, Facebook groups, travel forums. The process was chaotic, unsafe, and exhausting. He matched with someone who had a completely different travel pace and budget. It was a disaster.
                </p>
                <p>
                  <span className="text-slate-900 dark:text-white font-semibold">"What if there was a Tinder for travel?"</span> he thought. But not one based on looks — one based on what truly matters when you're sharing a journey: values, pace, budget, interests, and safety.
                </p>
                <p>
                  TravelBuddy was born. And every feature we build comes from that same frustration millions of solo travelers face every day.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { emoji: '🌄', label: 'Where it started', sub: 'Himachal Pradesh, India', color: 'from-amber-400 to-orange-500' },
                { emoji: '👨‍💻', label: 'Built by travelers', sub: 'For travelers, by travelers', color: 'from-primary-400 to-indigo-500' },
                { emoji: '🌍', label: '2 Years in the making', sub: 'Crafted with love & code', color: 'from-teal-400 to-emerald-500' },
                { emoji: '💡', label: 'AI-powered future', sub: 'Tech for human connection', color: 'from-violet-400 to-purple-500' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50 card-hover"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-xl mb-3`}>
                    {item.emoji}
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-white text-sm">{item.label}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.sub}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Problems & Solutions ── */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
              The Problems We're Solving
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="text-2xl">😔</span> Solo Traveler Pain Points
              </h3>
              <div className="space-y-4">
                {PROBLEMS.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 bg-rose-50 dark:bg-rose-900/10 rounded-2xl border border-rose-100 dark:border-rose-900/30"
                  >
                    <div className="text-2xl shrink-0">{p.icon}</div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{p.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{p.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="text-2xl">✅</span> How TravelBuddy Solves Them
              </h3>
              <div className="space-y-4">
                {SOLUTIONS.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/30"
                  >
                    <div className="text-2xl shrink-0">{s.icon}</div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{s.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{s.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Roadmap ── */}
      <section id="roadmap" className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">What's Next</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
              Our Product Roadmap
            </motion.h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />

            <div className="space-y-10">
              {ROADMAP.map((item, i) => (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className={`relative flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 mt-1.5 border-2 border-white dark:border-slate-900 z-10"
                    style={{ background: item.done ? '#0ea5e9' : '#94a3b8' }}
                  />

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 border ${item.done ? 'border-primary-200 dark:border-primary-700/50' : 'border-slate-100 dark:border-slate-700/50'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold text-primary-500 uppercase tracking-widest">{item.q}</span>
                      {item.done && <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-medium">✓ Completed</span>}
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-3">{item.label}</h4>
                    <ul className="space-y-1.5">
                      {item.items.map(it => (
                        <li key={it} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="text-primary-500">→</span> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Link to="/contact" className="btn-primary">
              Join the Waitlist <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
