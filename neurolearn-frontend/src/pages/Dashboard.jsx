import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sidebar from '../components/Sidebar'
import CognitiveProfileDemo from '../components/CognitiveProfileDemo'
import AnalyticsWidget from '../components/AnalyticsWidget'
import FocusTimer from '../components/FocusTimer'

const QUICK_ACTIONS = [
  { icon: '🧪', label: 'Generate Lesson', path: '/dashboard/lesson-lab', color: '#8A5CFF' },
  { icon: '💬', label: 'Ask Study Buddy', path: '/dashboard/study-buddy', color: '#00D4FF' },
  { icon: '⚡', label: 'Start Focus Timer', path: '/dashboard/focus-mode', color: '#00FF88' },
  { icon: '📖', label: 'Dyslexia Tools', path: '/dashboard/dyslexia-tools', color: '#FFB547' },
]

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Neuro Dashboard</h1>
              <p className="text-xs text-[#8B9CC8]">Saturday, 14 March 2026 · Visual Learning Profile Active</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-xs font-semibold text-green-400">NVIDIA NIM Connected</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl p-6"
            style={{ background: 'linear-gradient(135deg, rgba(138,92,255,0.2) 0%, rgba(0,212,255,0.08) 100%)', border: '1px solid rgba(138,92,255,0.25)' }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-48 opacity-10">
              <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
                <circle cx="150" cy="80" r="60" stroke="#8A5CFF" strokeWidth="1"/>
                <circle cx="150" cy="80" r="40" stroke="#00D4FF" strokeWidth="1" strokeDasharray="4 3"/>
                <circle cx="150" cy="80" r="20" fill="rgba(138,92,255,0.3)"/>
              </svg>
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-white mb-1">Welcome back, Alex! 👋</h2>
              <p className="text-[#8B9CC8] text-sm mb-4">Your focus score is <strong className="text-green-400">87%</strong> today — 5% above your weekly average. Keep it up!</p>
              <div className="flex flex-wrap gap-2">
                {[{label:'7-day Streak 🔥', color:'#FFB547'},{label:'Visual Learner', color:'#00D4FF'},{label:'ADHD Optimized', color:'#8A5CFF'}].map(b => (
                  <span key={b.label} className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: `${b.color}15`, color: b.color, border: `1px solid ${b.color}30` }}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ACTIONS.map((a, i) => (
              <motion.div key={a.label}
                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link to={a.path}
                  className="card flex flex-col items-center text-center gap-2 hover:scale-105 transition-transform cursor-pointer block">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                    style={{ background: `${a.color}18`, border: `1px solid ${a.color}35` }}>
                    {a.icon}
                  </div>
                  <span className="text-sm font-semibold text-white">{a.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left: Cognitive Profile */}
            <div className="xl:col-span-2 space-y-6">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white">Cognitive Scanner</h3>
                  <span className="text-xs text-accent">Run AI Analysis →</span>
                </div>
                <CognitiveProfileDemo />
              </div>
            </div>

            {/* Right: Focus Timer + Analytics */}
            <div className="space-y-6">
              <FocusTimer />
              <AnalyticsWidget />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
