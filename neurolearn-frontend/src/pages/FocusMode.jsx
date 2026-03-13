import React from 'react'
import Sidebar from '../components/Sidebar'
import FocusTimer from '../components/FocusTimer'
import { motion } from 'framer-motion'

const FOCUS_TIPS = [
  { icon: '🎯', title: 'Remove Distractions', desc: 'Put phone face-down, close unused browser tabs.' },
  { icon: '💧', title: 'Stay Hydrated', desc: 'Drink water every 25 min — brain needs it to focus.' },
  { icon: '🌬️', title: 'Box Breathing', desc: '4s in → 4s hold → 4s out. Repeat 4×.' },
  { icon: '🎵', title: 'Focus Music', desc: 'Lo-fi or binaural beats boost concentration by 18%.' },
]

export default function FocusMode() {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <h1 className="text-xl font-bold text-white">⚡ Focus Mode</h1>
          <p className="text-xs text-[#8B9CC8]">AI-monitored Pomodoro · ADHD optimized · Real-time attention tracking</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-5xl">
            {/* Timer */}
            <div className="xl:col-span-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <FocusTimer />
              </motion.div>
            </div>

            {/* Right Panel */}
            <div className="xl:col-span-2 space-y-6">
              {/* AI Attention Monitor */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="card">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <span>🤖</span> AI Attention Monitor
                  <span className="ml-auto text-xs text-green-400">● Live</span>
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Current Focus', value: '87%', color: '#00FF88', icon: '⚡' },
                    { label: 'Session High', value: '94%', color: '#8A5CFF', icon: '🏆' },
                    { label: 'Avg Today', value: '79%', color: '#00D4FF', icon: '📊' },
                  ].map(m => (
                    <div key={m.label} className="text-center p-4 rounded-xl"
                      style={{ background: `${m.color}0D`, border: `1px solid ${m.color}22` }}>
                      <div className="text-2xl mb-1">{m.icon}</div>
                      <div className="text-xl font-bold" style={{ color: m.color }}>{m.value}</div>
                      <div className="text-xs text-[#8B9CC8] mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* AI Interventions */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="card">
                <h3 className="font-bold text-white mb-4">🚨 AI Interventions Today</h3>
                <div className="space-y-3">
                  {[
                    { time: '09:15', msg: 'Focus drop detected — 2 min break suggested', type: 'warning', taken: true },
                    { time: '10:42', msg: 'Great focus session! 94% sustained for 18 min', type: 'success', taken: false },
                    { time: '11:28', msg: 'ADHD attention pattern — switched to quiz mode', type: 'info', taken: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <span className={`text-xs font-mono px-2 py-0.5 rounded flex-shrink-0 mt-0.5 ${
                        item.type === 'warning' ? 'bg-yellow-500/15 text-yellow-400' :
                        item.type === 'success' ? 'bg-green-500/15 text-green-400' :
                        'bg-blue-500/15 text-blue-400'
                      }`}>{item.time}</span>
                      <p className="text-sm text-[#8B9CC8] flex-1">{item.msg}</p>
                      {item.taken && <span className="text-xs text-green-400 flex-shrink-0">✓ Applied</span>}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tips */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="grid grid-cols-2 gap-3">
                {FOCUS_TIPS.map(tip => (
                  <div key={tip.title} className="card">
                    <div className="text-xl mb-2">{tip.icon}</div>
                    <h4 className="font-semibold text-white text-sm mb-1">{tip.title}</h4>
                    <p className="text-xs text-[#8B9CC8]">{tip.desc}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
