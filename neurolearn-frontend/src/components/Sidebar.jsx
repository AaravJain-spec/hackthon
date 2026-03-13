import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const MENU_ITEMS = [
  {
    id: 'home', label: 'Home', path: '/dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'lesson-lab', label: 'Lesson Lab', path: '/dashboard/lesson-lab',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'focus-mode', label: 'Focus Mode', path: '/dashboard/focus-mode',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 2V4M12 20V22M2 12H4M20 12H22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    id: 'dyslexia-tools', label: 'Dyslexia Tools', path: '/dashboard/dyslexia-tools',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M4 6h16M4 12h10M4 18h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="19" cy="18" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    id: 'study-buddy', label: 'Study Buddy', path: '/dashboard/study-buddy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'analytics', label: 'Analytics', path: '/dashboard/analytics',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M3 3V21H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 16L11 11L15 14L19 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 min-h-screen flex flex-col glass-strong border-r border-accent/10">
      {/* Logo */}
      <div className="p-6 border-b border-accent/10">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <circle cx="12" cy="12" r="9" stroke="#8A5CFF" strokeWidth="1.5"/>
              <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="12" cy="12" r="1.5" fill="#8A5CFF"/>
            </svg>
          </div>
          <span className="font-bold text-base">
            <span className="gradient-text">Neuro</span>
            <span className="text-white">Learn</span>
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-xs font-semibold text-[#8B9CC8] uppercase tracking-wider px-4 py-2">Main Menu</p>
        {MENU_ITEMS.map(item => {
          const isActive = location.pathname === item.path
          return (
            <motion.div key={item.id} whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
              >
                <span className={isActive ? 'text-accent' : ''}>{item.icon}</span>
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-accent/10">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-accent/5 cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-neon flex items-center justify-center text-white text-sm font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-white">Alex Morgan</p>
            <p className="text-xs text-[#8B9CC8]">Visual Learner</p>
          </div>
          <div className="ml-auto w-2 h-2 rounded-full bg-green-400" />
        </div>
      </div>
    </aside>
  )
}
