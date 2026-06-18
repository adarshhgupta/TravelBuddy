import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../utils/constants'
import { useScrollToTop } from '../hooks/useScrollAnimation'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

const TRUST_LAYERS = [
  { icon: '🪪', title: 'Government ID',     desc: 'Upload & verify official photo ID for a Basic badge.' },
  { icon: '🤳', title: 'Selfie Liveness',   desc: 'Real-time video check to confirm you\'re a real person.' },
  { icon: '🎓', title: 'College / Work ID', desc: 'Optional verification to display your institution badge.' },
  { icon: '⭐', title: 'Trust Score',        desc: 'Community-powered ratings after each trip you complete.' },
]

const MATCH_FACTORS = [
  'Destination & dates', 'Budget range', 'Travel pace', 'Accommodation style',
  'Interests & hobbies', 'Language preferences', 'Age preference', 'Safety requirements',
  'Group size preference', 'Dietary needs', 'Transport preference', 'Activity level',
]

export default function HowItWorks() {
  useScrollToTop()

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-950 text-white">
        <div className="container-xl text-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.span variants={fadeUp} className="text-primary-300 font-semibold text-sm uppercase tracking-widest">Simple Process</motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-3 mb-6">
              From Stranger to{' '}
              <span className="bg-gradient-to-r from-primary-400 to-coral-400 bg-clip-text text-transparent">
                Travel Buddy
              </span>{' '}
              in 4 Steps
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-300 max-w-2xl mx-auto">
              Our streamlined process makes finding a compatible travel companion as easy as planning your trip.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <div className="space-y-24">
            {HOW_IT_WORKS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                {/* Text side */}
                <div>
                  <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${step.color} text-white text-sm font-bold mb-6`}>
                    <span className="text-lg">{step.icon}</span> Step {step.step}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">{step.title}</h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{step.description}</p>
                  <ul className="space-y-2">
                    {step.tips.map(tip => (
                      <li key={tip} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                        <Check size={16} className="text-primary-500 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual side */}
                <div className="relative">
                  <div className={`relative rounded-3xl p-8 bg-gradient-to-br ${step.color} text-white shadow-2xl overflow-hidden min-h-[280px] flex items-center justify-center`}>
                    {/* Background orb */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full" />

                    <div className="relative text-center">
                      <div className="text-8xl mb-4 animate-float">{step.icon}</div>
                      <div className="text-6xl font-black text-white/20 absolute -top-4 -left-4">{step.step}</div>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                    </div>

                    {/* Mock UI elements by step */}
                    {i === 0 && (
                      <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur rounded-xl p-3 text-xs">
                        <div className="font-bold mb-1">🛡️ Badge Earned</div>
                        <div className="text-white/80">✓ Profile 80% complete</div>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="absolute top-4 left-4 bg-white/20 backdrop-blur rounded-xl p-3 text-xs space-y-1">
                        <div>✈️ Destination: Bali</div>
                        <div>📅 Mar 15 – Mar 28</div>
                        <div>💰 Budget: ₹50K</div>
                      </div>
                    )}
                    {i === 2 && (
                      <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur rounded-xl p-3 text-xs">
                        <div className="flex justify-between mb-1">
                          <span className="font-bold">AI Match Score</span>
                          <span className="font-black text-lg">97%</span>
                        </div>
                        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-white rounded-full w-[97%]" />
                        </div>
                      </div>
                    )}
                    {i === 3 && (
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur rounded-xl p-3 text-xs space-y-1">
                        <div>💬 Trip Chat Active</div>
                        <div>📍 Itinerary Shared</div>
                        <div>✅ Ready to Go!</div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Verification */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Trust System</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
              Built on Verified Trust
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Our multi-layer verification system ensures every traveler you meet is who they say they are.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {TRUST_LAYERS.map((layer, i) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-100 dark:border-slate-700/50 text-center card-hover"
              >
                <div className="text-4xl mb-4">{layer.icon}</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{layer.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{layer.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Badge tiers */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { tier: 'Basic',    icon: '🥉', color: 'border-amber-700 bg-amber-50 dark:bg-amber-900/10',   reqs: ['Email verified', 'Profile complete', '1 ID verified'] },
              { tier: 'Gold',     icon: '🥇', color: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10', reqs: ['Basic badge', '2 IDs verified', 'Liveness check'] },
              { tier: 'Platinum', icon: '💎', color: 'border-primary-500 bg-primary-50 dark:bg-primary-900/10', reqs: ['Gold badge', '3+ verifications', 'High trust score'] },
            ].map((badge, i) => (
              <motion.div
                key={badge.tier}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className={`rounded-2xl p-6 border-2 ${badge.color} text-center`}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className="font-extrabold text-slate-900 dark:text-white mb-4">{badge.tier} Badge</div>
                <ul className="space-y-2">
                  {badge.reqs.map(r => (
                    <li key={r} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <Check size={14} className="text-primary-500 shrink-0" /> {r}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Match Factors */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">AI Matching</motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">
                40+ Compatibility Factors
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Our algorithm goes far beyond destination and dates. We analyze the factors that truly determine travel compatibility.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {MATCH_FACTORS.map(f => (
                  <span key={f} className="px-3 py-1.5 text-sm rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800/50">
                    {f}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary-500 to-indigo-600 rounded-3xl p-8 text-white"
            >
              <h3 className="text-xl font-bold mb-6">Sample Match Results</h3>
              {[
                { label: 'Travel Style',   score: 96 },
                { label: 'Budget Range',   score: 89 },
                { label: 'Interests',      score: 94 },
                { label: 'Travel Pace',    score: 91 },
                { label: 'Safety Needs',   score: 100 },
              ].map(item => (
                <div key={item.label} className="mb-4">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-primary-100">{item.label}</span>
                    <span className="font-bold">{item.score}%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-white rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
              <div className="mt-6 pt-6 border-t border-white/20 flex justify-between items-center">
                <span className="font-bold text-lg">Overall Match</span>
                <span className="text-4xl font-extrabold">94%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950 text-center">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="max-w-2xl mx-auto">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              Ready to Find Your Travel Buddy?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 mb-8">
              Join 50,000+ travelers on the waitlist and be among the first to experience TravelBuddy.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn-primary px-8 py-3.5">
                Join Free Waitlist <ArrowRight size={16} />
              </Link>
              <Link to="/features" className="btn-secondary px-8 py-3.5">
                Explore Features
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
