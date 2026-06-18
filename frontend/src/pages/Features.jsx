import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FEATURES } from '../utils/constants'
import { useScrollToTop } from '../hooks/useScrollAnimation'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

const COMPARISONS = [
  { feature: 'AI Compatibility Matching',    tb: true,  fb: false, reddit: false },
  { feature: 'Identity Verification',        tb: true,  fb: false, reddit: false },
  { feature: 'In-App Secure Messaging',      tb: true,  fb: true,  reddit: false },
  { feature: 'Trip Itinerary Builder',       tb: true,  fb: false, reddit: false },
  { feature: 'Emergency SOS Feature',        tb: true,  fb: false, reddit: false },
  { feature: 'Cost Split Calculator',        tb: true,  fb: false, reddit: false },
  { feature: 'Trust Score System',           tb: true,  fb: false, reddit: false },
  { feature: 'Dedicated Travel Focus',       tb: true,  fb: false, reddit: true  },
]

export default function Features() {
  useScrollToTop()

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-950 text-white">
        <div className="container-xl text-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.span variants={fadeUp} className="text-primary-300 font-semibold text-sm uppercase tracking-widest">Platform Features</motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-3 mb-6">
              Everything You Need for{' '}
              <span className="bg-gradient-to-r from-primary-400 to-coral-400 bg-clip-text text-transparent">
                Safe Travel
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-300 max-w-2xl mx-auto">
              A complete platform designed to make every aspect of finding and traveling with a companion safe, simple, and enjoyable.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              Core Features
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Built for solo travelers who want connection without compromising on safety or compatibility.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group bg-white dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/50 card-hover"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                {feature.badge && (
                  <span className="inline-block px-2 py-0.5 text-xs font-bold rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 mb-2">
                    {feature.badge}
                  </span>
                )}
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Spotlight — AI Matching */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Spotlight</motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
                AI Matching That Actually Works
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                Unlike generic social platforms, our matching engine was purpose-built for travel compatibility. It analyzes 40+ dimensions to ensure the person you meet actually wants to travel the same way you do.
              </motion.p>
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                {[
                  { stat: '40+',   label: 'Compatibility factors' },
                  { stat: '98%',   label: 'Match satisfaction rate' },
                  { stat: '<48h',  label: 'Average time to first match' },
                  { stat: '0',     label: 'Catfishing incidents' },
                ].map(item => (
                  <div key={item.label} className="bg-white dark:bg-slate-800/60 rounded-xl p-4 border border-slate-100 dark:border-slate-700/50">
                    <div className="text-2xl font-black text-primary-600 dark:text-primary-400">{item.stat}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Mock matching UI */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {[
                { name: 'Priya S.',    dest: 'Bali → Lombok',     match: 97, tags: ['Budget traveler', 'Early riser', 'Vegetarian'] },
                { name: 'Raj M.',      dest: 'Vietnam → Cambodia', match: 91, tags: ['Backpacker', 'Photography', 'Street food'] },
                { name: 'Sarah K.',   dest: 'Morocco → Spain',    match: 88, tags: ['Culture lover', 'Budget flex', 'Yoga'] },
              ].map((person, i) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {person.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900 dark:text-white">{person.name}</span>
                      <span className="text-sm font-black text-primary-600 dark:text-primary-400">{person.match}%</span>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">✈️ {person.dest}</div>
                    <div className="flex flex-wrap gap-1">
                      {person.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl max-w-4xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              TravelBuddy vs The Alternatives
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400">
              See why generic social platforms fall short for travel matchmaking.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60">
                  <th className="text-left px-6 py-4 font-bold text-slate-900 dark:text-white">Feature</th>
                  <th className="px-6 py-4 font-bold text-primary-600 dark:text-primary-400 text-center">TravelBuddy</th>
                  <th className="px-6 py-4 font-semibold text-slate-500 dark:text-slate-400 text-center">Facebook Groups</th>
                  <th className="px-6 py-4 font-semibold text-slate-500 dark:text-slate-400 text-center">Reddit / Forums</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISONS.map((row, i) => (
                  <tr key={row.feature} className={`border-t border-slate-100 dark:border-slate-700/30 ${i % 2 === 0 ? '' : 'bg-slate-50/50 dark:bg-slate-800/20'}`}>
                    <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-xl">{row.tb ? '✅' : '❌'}</td>
                    <td className="px-6 py-4 text-center text-xl">{row.fb ? '✅' : '❌'}</td>
                    <td className="px-6 py-4 text-center text-xl">{row.reddit ? '✅' : '❌'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl max-w-4xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Pricing</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Simple, Honest Pricing
            </motion.h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                name: 'Free',
                price: '₹0',
                period: 'forever',
                desc: 'Get started with the basics.',
                features: ['3 matches per month', 'Basic profile + ID verify', 'In-app messaging', 'Community forums'],
                cta: 'Join Waitlist',
                highlight: false,
              },
              {
                name: 'Explorer',
                price: '₹299',
                period: '/month',
                desc: 'For frequent travelers.',
                features: ['Unlimited matches', 'Priority matching', 'Trip planner', 'SOS & safety features', 'Gold verification'],
                cta: 'Join Waitlist',
                highlight: true,
              },
              {
                name: 'Nomad',
                price: '₹799',
                period: '/month',
                desc: 'For hardcore solo travelers.',
                features: ['All Explorer features', 'Group trip formation', 'Vendor discounts', 'AI itinerary builder', 'Platinum verification'],
                cta: 'Join Waitlist',
                highlight: false,
              },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-3xl p-7 border-2 relative ${
                  plan.highlight
                    ? 'border-primary-500 bg-primary-600 text-white shadow-2xl shadow-primary-500/20 scale-105'
                    : 'border-slate-100 dark:border-slate-700/50 bg-white dark:bg-slate-800/60'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-coral-500 text-white text-xs font-bold rounded-full">
                    Most Popular
                  </div>
                )}
                <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${plan.highlight ? 'text-primary-200' : 'text-slate-400'}`}>{plan.name}</div>
                <div className="mb-1">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.highlight ? 'text-primary-200' : 'text-slate-400'}`}>{plan.period}</span>
                </div>
                <p className={`text-sm mb-6 ${plan.highlight ? 'text-primary-100' : 'text-slate-500 dark:text-slate-400'}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className={`flex items-center gap-2.5 text-sm ${plan.highlight ? 'text-primary-100' : 'text-slate-600 dark:text-slate-400'}`}>
                      <span className={plan.highlight ? 'text-white' : 'text-primary-500'}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                    plan.highlight
                      ? 'bg-white text-primary-600 hover:bg-primary-50'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-slate-400 dark:text-slate-500 mt-8">
            All plans include a 14-day free trial. No credit card required to join the waitlist.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white dark:bg-slate-900 text-center">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="max-w-2xl mx-auto">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              Be the First to Experience TravelBuddy
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 mb-8">
              Early access members get 3 months of Explorer free. Join the waitlist today.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link to="/contact" className="btn-primary px-10 py-4 text-base">
                Claim Early Access <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
