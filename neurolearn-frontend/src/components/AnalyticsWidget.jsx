import React from 'react'
import { motion } from 'framer-motion'

const METRICS = [
  { label: 'Focus Score', value: 87, max: 100, color: '#8A5CFF', icon: '⚡', trend: '+5%', unit: '%' },
  { label: 'Lessons Done', value: 24, max: 30, color: '#00D4FF', icon: '📚', trend: '+3', unit: '' },
  { label: 'Study Streak', value: 7, max: 14, color: '#00FF88', icon: '🔥', trend: '+1 day', unit: ' days' },
  { label: 'Quiz Score', value: 92, max: 100, color: '#FFB547', icon: '🎯', trend: '+8%', unit: '%' },
]

const WEEK_DATA = [65, 72, 58, 85, 78, 91, 87]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function AnalyticsWidget() {
  const maxVal = Math.max(...WEEK_DATA)

  return (
    <div className="space-y-4">
      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-3">
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="card"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xl">{m.icon}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ background: `${m.color}18`, color: m.color }}>
                {m.trend}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">
              {m.value}{m.unit}
            </div>
            <div className="text-xs text-[#8B9CC8] mb-2">{m.label}</div>
            <div className="h-1.5 rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(m.value / m.max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 + 0.3 }}
                style={{ background: `linear-gradient(90deg, ${m.color}, ${m.color}66)` }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Focus Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-white text-sm">Weekly Focus Trend</h4>
          <span className="text-xs text-[#8B9CC8]">This week</span>
        </div>
        <div className="flex items-end gap-2 h-28">
          {WEEK_DATA.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                className="w-full rounded-t-md relative overflow-hidden"
                initial={{ height: 0 }}
                animate={{ height: `${(val / maxVal) * 100}%` }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                style={{
                  minHeight: 8,
                  background: i === 6
                    ? 'linear-gradient(180deg, #8A5CFF, #6B3FE0)'
                    : 'rgba(138,92,255,0.25)',
                  boxShadow: i === 6 ? '0 0 12px rgba(138,92,255,0.4)' : 'none'
                }}
              >
                {i === 6 && (
                  <div className="absolute inset-0 opacity-30"
                    style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.2), transparent)' }} />
                )}
              </motion.div>
              <span className="text-xs text-[#8B9CC8]">{DAYS[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Style Breakdown */}
      <div className="card">
        <h4 className="font-semibold text-white text-sm mb-4">Learning Mode Effectiveness</h4>
        {[
          { label: 'Visual', pct: 91, color: '#00D4FF' },
          { label: 'Story Mode', pct: 76, color: '#8A5CFF' },
          { label: 'Step-by-Step', pct: 68, color: '#00FF88' },
          { label: 'Quiz Mode', pct: 83, color: '#FFB547' },
        ].map((item, i) => (
          <div key={item.label} className="mb-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#8B9CC8]">{item.label}</span>
              <span className="font-semibold" style={{ color: item.color }}>{item.pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
                style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}77)` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
