import React from 'react'
import Sidebar from '../components/Sidebar'
import LessonGenerator from '../components/LessonGenerator'
import { motion } from 'framer-motion'

export default function LessonLab() {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">🧪 Lesson Lab</h1>
              <p className="text-xs text-[#8B9CC8]">Generate adaptive lessons powered by NVIDIA NIM · z-ai/glm5</p>
            </div>
            <span className="text-xs px-3 py-1.5 rounded-lg text-accent"
              style={{ background: 'rgba(138,92,255,0.1)', border: '1px solid rgba(138,92,255,0.2)' }}>
              Visual Mode Active
            </span>
          </div>
        </div>

        <div className="p-8 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { icon: '📚', label: 'Lessons Generated', value: '24' },
                { icon: '🎯', label: 'Comprehension Rate', value: '91%' },
                { icon: '⚡', label: 'Avg Gen Time', value: '1.8s' },
              ].map(s => (
                <div key={s.label} className="card text-center">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-[#8B9CC8]">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <LessonGenerator />
        </div>
      </main>
    </div>
  )
}
