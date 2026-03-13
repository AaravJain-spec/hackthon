import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Demo', href: '#demo' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3 shadow-lg shadow-accent/5' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-lg bg-accent/20 group-hover:bg-accent/30 transition-colors" />
            <div className="absolute inset-0 rounded-lg border border-accent/40 group-hover:border-accent/70 transition-colors" />
            <svg viewBox="0 0 36 36" className="w-9 h-9 p-1.5" fill="none">
              <path d="M18 4C10.268 4 4 10.268 4 18s6.268 14 14 14 14-6.268 14-14S25.732 4 18 4z" stroke="#8A5CFF" strokeWidth="1.5" />
              <path d="M12 18c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="18" cy="18" r="2.5" fill="#8A5CFF" />
              <path d="M18 12V8M18 24v4M8 18H4M32 18h-4" stroke="#8A5CFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="gradient-text">Neuro</span>
            <span className="text-white">Learn</span>
          </span>
        </Link>

        {/* Nav Links (landing only) */}
        {isLanding && (
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#8B9CC8] hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-semibold text-[#8B9CC8] hover:text-white transition-colors mr-2">
            Sign In
          </Link>
          <Link to="/dashboard" className="btn-ghost hidden md:block text-sm px-4 py-2">
            Dashboard
          </Link>
          <Link to="/dashboard" className="btn-primary text-sm px-4 py-2">
            Get Started Free
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
