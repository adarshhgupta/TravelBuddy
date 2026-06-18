import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, ArrowRight, ThumbsUp } from 'lucide-react'
import { INITIAL_COMMENTS } from '../utils/constants'
import { useScrollToTop } from '../hooks/useScrollAnimation'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

const STORIES = [
  {
    title: 'How I Finally Explored Japan Solo — Without Being Alone',
    author: 'Meera Joshi',
    location: 'Mumbai → Tokyo',
    tag: 'Solo Female Travel',
    tagColor: 'text-pink-600 bg-pink-50 dark:text-pink-400 dark:bg-pink-900/20',
    read: '6 min read',
    excerpt: 'I was terrified of doing Japan alone. Then I found a travel buddy with the exact same itinerary — turns out we became best friends over cherry blossoms and ramen.',
    gradient: 'from-pink-400 to-rose-500',
    emoji: '🌸',
  },
  {
    title: 'Two Backpackers, 4 Countries, $800 Budget — Here\'s How',
    author: 'Aryan Kapoor',
    location: 'Delhi → SE Asia',
    tag: 'Budget Travel',
    tagColor: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
    read: '8 min read',
    excerpt: 'Vietnam, Cambodia, Thailand, and Laos in 30 days. By splitting everything with my TravelBuddy match, I cut costs in half and had twice the fun.',
    gradient: 'from-emerald-400 to-teal-500',
    emoji: '🎒',
  },
  {
    title: 'As a Solo Woman Traveler, Safety Was My #1 Concern',
    author: 'Priya Nair',
    location: 'Chennai → Morocco',
    tag: 'Safety First',
    tagColor: 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-900/20',
    read: '5 min read',
    excerpt: 'Morocco was always a dream. But going alone felt risky. TravelBuddy\'s verification system gave me confidence — my match had Gold status and stellar reviews.',
    gradient: 'from-indigo-400 to-violet-500',
    emoji: '🕌',
  },
]

const FEED_TABS = ['Latest', 'Popular', 'Trip Reports', 'Tips & Tricks']

export default function Community() {
  useScrollToTop()
  const [activeTab, setActiveTab] = useState('Latest')
  const [comments, setComments] = useState(INITIAL_COMMENTS)
  const [newComment, setNewComment] = useState('')
  const [likedIds, setLikedIds] = useState(new Set())
  const [hearted, setHearted] = useState(new Set())

  function toggleLike(id) {
    setLikedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        setComments(c => c.map(x => x.id === id ? { ...x, likes: x.likes - 1 } : x))
      } else {
        next.add(id)
        setComments(c => c.map(x => x.id === id ? { ...x, likes: x.likes + 1 } : x))
      }
      return next
    })
  }

  function toggleHeart(id) {
    setHearted(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  function submitComment(e) {
    e.preventDefault()
    if (!newComment.trim()) return
    const newPost = {
      id: Date.now(),
      author: 'You',
      avatar: 'Y',
      gradient: 'from-coral-400 to-orange-500',
      time: 'Just now',
      text: newComment.trim(),
      likes: 0,
      hearts: 0,
    }
    setComments(prev => [newPost, ...prev])
    setNewComment('')
  }

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-slate-950 via-indigo-950 to-primary-950 text-white">
        <div className="container-xl text-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.span variants={fadeUp} className="text-primary-300 font-semibold text-sm uppercase tracking-widest">Community</motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-3 mb-6">
              Real Travelers,{' '}
              <span className="bg-gradient-to-r from-primary-400 to-coral-400 bg-clip-text text-transparent">
                Real Stories
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
              Join a vibrant community of 50,000+ solo travelers. Share experiences, discover destinations, and meet your next travel buddy.
            </motion.p>
            <motion.div variants={fadeUp} className="flex justify-center gap-8">
              {[
                { n: '50K+',  l: 'Members' },
                { n: '12K+',  l: 'Stories shared' },
                { n: '120+',  l: 'Countries covered' },
                { n: '4.9★',  l: 'Community rating' },
              ].map(s => (
                <div key={s.l} className="text-center">
                  <div className="text-2xl font-black text-white">{s.n}</div>
                  <div className="text-xs text-slate-400">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mb-12">
            <motion.span variants={fadeUp} className="text-primary-500 font-semibold text-sm uppercase tracking-widest">Traveler Stories</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
              This Week's Top Stories
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {STORIES.map((story, i) => (
              <motion.article
                key={story.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white dark:bg-slate-800/60 rounded-3xl border border-slate-100 dark:border-slate-700/50 overflow-hidden card-hover"
              >
                {/* Card header */}
                <div className={`h-40 bg-gradient-to-br ${story.gradient} flex items-center justify-center text-6xl`}>
                  {story.emoji}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${story.tagColor}`}>{story.tag}</span>
                    <span className="text-xs text-slate-400">{story.read}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4">{story.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${story.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {story.author[0]}
                    </div>
                    <div>
                      <span className="font-medium text-slate-800 dark:text-slate-200">{story.author}</span>
                      <span className="text-slate-400"> · {story.location}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Feed */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="container-xl max-w-3xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mb-8">
            <motion.h2 variants={fadeUp} className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">Community Feed</motion.h2>

            {/* Tabs */}
            <motion.div variants={fadeUp} className="flex gap-2 flex-wrap">
              {FEED_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Post input */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={submitComment}
            className="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-5 mb-6"
          >
            <div className="flex gap-3 items-start mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-coral-400 to-orange-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                Y
              </div>
              <textarea
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder="Share a travel tip, question, or story..."
                rows={3}
                className="flex-1 resize-none text-sm text-slate-700 dark:text-slate-300 bg-transparent placeholder-slate-400 outline-none leading-relaxed"
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary py-2 text-sm" disabled={!newComment.trim()}>
                Post to Community
              </button>
            </div>
          </motion.form>

          {/* Posts */}
          <AnimatePresence mode="popLayout">
            {comments.map(comment => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
                className="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/50 p-5 mb-4"
              >
                <div className="flex gap-3">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${comment.gradient} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                    {comment.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-semibold text-slate-900 dark:text-white text-sm">{comment.author}</span>
                      <span className="text-xs text-slate-400">{comment.time}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{comment.text}</p>
                    <div className="flex gap-4">
                      <button
                        onClick={() => toggleLike(comment.id)}
                        className={`flex items-center gap-1.5 text-xs transition-colors ${likedIds.has(comment.id) ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400 hover:text-primary-500'}`}
                      >
                        <ThumbsUp size={13} fill={likedIds.has(comment.id) ? 'currentColor' : 'none'} />
                        {comment.likes}
                      </button>
                      <button
                        onClick={() => toggleHeart(comment.id)}
                        className={`flex items-center gap-1.5 text-xs transition-colors ${hearted.has(comment.id) ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'}`}
                      >
                        <Heart size={13} fill={hearted.has(comment.id) ? 'currentColor' : 'none'} />
                        {comment.hearts + (hearted.has(comment.id) ? 1 : 0)}
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-primary-500 transition-colors">
                        <MessageCircle size={13} /> Reply
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white dark:bg-slate-900 text-center">
        <div className="container-xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="max-w-2xl mx-auto">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              Join the Community
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-500 dark:text-slate-400 mb-8">
              Create a profile, share your first travel story, and get matched with compatible travelers.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="btn-primary px-8 py-3.5">
                Join TravelBuddy <ArrowRight size={16} />
              </Link>
              <Link to="/how-it-works" className="btn-secondary px-8 py-3.5">
                How It Works
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
