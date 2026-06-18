import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home        from './pages/Home'
import About       from './pages/About'
import HowItWorks  from './pages/HowItWorks'
import Features    from './pages/Features'
import Community   from './pages/Community'
import Contact     from './pages/Contact'

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"            element={<Home />} />
          <Route path="/about"       element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/features"    element={<Features />} />
          <Route path="/community"   element={<Community />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="*"            element={<Home />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
