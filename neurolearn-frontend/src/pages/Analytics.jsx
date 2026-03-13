import React from 'react'
import Sidebar from '../components/Sidebar'
import AnalyticsWidget from '../components/AnalyticsWidget'
import { motion } from 'framer-motion'

const SUBJECT_PROGRESS = [
  { subject: 'Biology', progress: 78, color: '#00FF88', lessons: 12, time: '4.2h' },
  { subject: 'Physics', progress: 61, color: '#8A5CFF', lessons: 8, time: '3.1h' },
  { subject: 'History', progress: 44, color: '#FFB547', lessons: 6, time: '2.0h' },
  { subject: 'Math', progress: 89, color: '#00D4FF', lessons: 15, time: '5.8h' },
]

const RECENT_ACTIVITY = [
  { action: 'Completed Lesson', detail: 'Photosynthesis — Visual Mode', time: '2h ago', icon: '✅' },
  { action: 'Focus Session', detail: '25 min · Score 91%', time: '4h ago', icon: '⚡' },
  { action: 'AI Scan', detail: 'Profile updated · Confidence 97%', time: 'Yesterday', icon: '🔬' },
  { action: 'Quiz Passed', detail: "Newton's Laws · 4/5 correct", time: 'Yesterday', icon: '🎯' },
  { action: 'Study Buddy', detail: '12 questions · 94% comprehension', time: '2 days ago', icon: '💬' },
]

export default function Analytics() {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <h1 className="text-xl font-bold text-white">📊 Analytics</h1>
          <p className="text-xs text-[#8B9CC8]">Your learning intelligence dashboard · Real-time insights</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-6xl">
            {/* Main Analytics */}
            <div className="xl:col-span-2 space-y-6">
              {/* Subject Progress */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
                <h3 className="font-bold text-white mb-5">Subject Progress</h3>
                <div className="space-y-4">
                  {SUBJECT_PROGRESS.map((s, i) => (
                    <motion.div key={s.subject}
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white text-sm">{s.subject}</span>
                          <span className="text-xs text-[#8B9CC8]">{s.lessons} lessons · {s.time}</span>
                        </div>
                        <span className="text-sm font-bold" style={{ color: s.color }}>{s.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          initial={{ width: 0 }} animate={{ width: `${s.progress}%` }}
                          transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                          style={{ background: `linear-gradient(90deg, ${s.color}, ${s.color}66)` }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="card">
                <h3 className="font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {RECENT_ACTIVITY.map((a, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/2 transition-colors"
                      style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                        style={{ background: 'rgba(138,92,255,0.1)', border: '1px solid rgba(138,92,255,0.15)' }}>
                        {a.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{a.action}</p>
                        <p className="text-xs text-[#8B9CC8] truncate">{a.detail}</p>
                      </div>
                      <span className="text-xs text-[#8B9CC8] flex-shrink-0">{a.time}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Analytics Widgets */}
            <div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                <AnalyticsWidget />
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
