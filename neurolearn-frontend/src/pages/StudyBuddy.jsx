import React from 'react'
import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/ChatWindow'
import { motion } from 'framer-motion'

export default function StudyBuddy() {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-bold text-white">💬 Study Buddy AI</h1>
              <p className="text-xs text-[#8B9CC8]">Ask anything · Adapts to your learning style · NVIDIA NIM Powered</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 max-w-6xl">
            {/* Chat - takes 3 cols */}
            <div className="xl:col-span-3">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <ChatWindow />
              </motion.div>
            </div>

            {/* Sidebar info */}
            <div className="space-y-4">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                className="card">
                <h4 className="font-bold text-white text-sm mb-3">🎭 Active Style</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Visual Mode', active: true },
                    { label: 'Story Mode', active: false },
                    { label: 'Simplified', active: false },
                    { label: 'Advanced', active: false },
                  ].map(s => (
                    <div key={s.label} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${s.active ? 'bg-accent' : 'bg-white/10'}`} />
                      <span className={`text-xs ${s.active ? 'text-accent font-semibold' : 'text-[#8B9CC8]'}`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                className="card">
                <h4 className="font-bold text-white text-sm mb-3">💡 Hot Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {['Photosynthesis', 'Newton\'s Laws', 'Cell Division', 'French Revolution', 'Algebra', 'DNA'].map(t => (
                    <span key={t} className="text-xs px-2 py-1 rounded-lg cursor-pointer hover:text-accent transition-colors"
                      style={{ background: 'rgba(138,92,255,0.08)', border: '1px solid rgba(138,92,255,0.15)', color: '#8B9CC8' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
                className="card">
                <h4 className="font-bold text-white text-sm mb-2">📊 Session Stats</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-[#8B9CC8]">Questions asked</span><span className="text-white font-semibold">12</span></div>
                  <div className="flex justify-between"><span className="text-[#8B9CC8]">Topics covered</span><span className="text-white font-semibold">4</span></div>
                  <div className="flex justify-between"><span className="text-[#8B9CC8]">Comprehension</span><span className="text-green-400 font-semibold">94%</span></div>
                  <div className="flex justify-between"><span className="text-[#8B9CC8]">Model</span><span className="text-accent font-semibold">z-ai/glm5</span></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
