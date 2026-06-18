import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Twitter, Instagram, Linkedin, Github, Mail, MapPin, Heart } from 'lucide-react'
import { NAV_LINKS } from '../../utils/constants'

const SOCIAL_LINKS = [
  { icon: Twitter,   href: '#', label: 'Twitter'   },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin,  href: '#', label: 'LinkedIn'  },
  { icon: Github,    href: '#', label: 'GitHub'    },
]

const FOOTER_COLS = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', path: '/how-it-works' },
      { label: 'Features',     path: '/features' },
      { label: 'Pricing',      path: '#' },
      { label: 'Roadmap',      path: '/about#roadmap' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',  path: '/about' },
      { label: 'Blog',      path: '#' },
      { label: 'Careers',   path: '#' },
      { label: 'Press Kit', path: '#' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Traveler Stories', path: '/community' },
      { label: 'Submit Feedback',  path: '/community' },
      { label: 'Ambassador',       path: '#' },
      { label: 'Events',           path: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center',   path: '/contact' },
      { label: 'Contact Us',   path: '/contact' },
      { label: 'Safety Guide', path: '#' },
      { label: 'Privacy',      path: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 dark:bg-black text-slate-400">
      {/* CTA Band */}
      <div className="animated-gradient py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Ready to find your perfect travel buddy?
          </motion.h2>
          <p className="text-white/80 mb-8 text-lg">Join 50,000+ travelers already on the waitlist.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-600 font-bold text-lg shadow-2xl hover:-translate-y-1 transition-all duration-200"
          >
            ✈️ Join the Waitlist — It's Free
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                TB
              </div>
              <span className="text-xl font-bold text-white">TravelBuddy</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              The smart matchmaking platform for travelers. Find compatible companions based on destination, interests, budget, and travel style.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-200"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap gap-6 py-8 border-t border-slate-800 mb-8 text-sm">
          <a href="mailto:adarshkumar1101@gmail.com" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
            <Mail size={15} /> adarshkumar1101@gmail.com
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={15} /> Bengaluru, India
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm border-t border-slate-800 pt-8">
          <p>© {new Date().getFullYear()} TravelBuddy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Cookie Policy</a>
          </div>
          <p className="flex items-center gap-1">
            Made with <Heart size={13} className="text-rose-500 fill-rose-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  )
}
