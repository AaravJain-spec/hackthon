import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SCAN_STEPS = [
  { label: 'Initializing neural scanner...', duration: 800 },
  { label: 'Analyzing attention patterns...', duration: 1200 },
  { label: 'Mapping reading style...', duration: 1000 },
  { label: 'Detecting learning mode...', duration: 1100 },
  { label: 'Processing memory retention...', duration: 900 },
  { label: 'Calibrating adaptive model...', duration: 1000 },
  { label: 'Generating cognitive profile...', duration: 800 },
]

const PROFILE_RESULT = {
  focus: { label: 'Focus Pattern', value: 'ADHD — Attention drops after ~10 min', icon: '⚡', color: '#FFB547', score: 62 },
  reading: { label: 'Reading Style', value: 'Dyslexia-optimized formatting preferred', icon: '📖', color: '#8A5CFF', score: 75 },
  learning: { label: 'Learning Mode', value: 'Visual explanations — 3.2× more effective', icon: '👁️', color: '#00D4FF', score: 91 },
  memory: { label: 'Memory Retention', value: 'Spaced repetition yields best recall', icon: '🧠', color: '#00FF88', score: 84 },
  processing: { label: 'Processing Speed', value: 'Slightly below average — allow extra time', icon: '⏱️', color: '#FF6B9D', score: 55 },
}

const RECOMMENDATIONS = [
  { icon: '🎯', text: 'Break lessons into 10-minute focused chunks' },
  { icon: '🎨', text: 'Use visual diagrams & color-coded notes' },
  { icon: '📝', text: 'Enable dyslexia-friendly font (OpenDyslexic)' },
  { icon: '🔁', text: 'Schedule spaced repetition every 2 days' },
]

export default function CognitiveProfileDemo({ standalone = false }) {
  const [phase, setPhase] = useState('idle') // idle | scanning | result
  const [stepIndex, setStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [visibleResults, setVisibleResults] = useState([])

  const startScan = () => {
    setPhase('scanning')
    setStepIndex(0)
    setProgress(0)
    setVisibleResults([])
  }

  useEffect(() => {
    if (phase !== 'scanning') return

    let elapsed = 0
    const total = SCAN_STEPS.reduce((acc, s) => acc + s.duration, 0)
    let currentStep = 0
    let stepElapsed = 0

    const interval = setInterval(() => {
      elapsed += 50
      stepElapsed += 50

      setProgress(Math.min((elapsed / total) * 100, 100))

      if (currentStep < SCAN_STEPS.length && stepElapsed >= SCAN_STEPS[currentStep].duration) {
        stepElapsed = 0
        currentStep++
        setStepIndex(currentStep)
      }

      if (elapsed >= total) {
        clearInterval(interval)
        setProgress(100)
        setTimeout(() => {
          setPhase('result')
          // Reveal results one by one
          const keys = Object.keys(PROFILE_RESULT)
          keys.forEach((key, i) => {
            setTimeout(() => setVisibleResults(prev => [...prev, key]), i * 250)
          })
        }, 400)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [phase])

  const reset = () => {
    setPhase('idle')
    setProgress(0)
    setStepIndex(0)
    setVisibleResults([])
  }

  return (
    <div className={`${standalone ? 'min-h-screen flex items-center justify-center p-8' : ''}`}>
      <div className="w-full max-w-2xl mx-auto">

        {/* Idle State */}
        {phase === 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="card text-center space-y-6"
          >
            <div className="relative w-32 h-32 mx-auto">
              {/* Pulse rings */}
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-accent/30"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 3, delay: i * 0.8, repeat: Infinity }}
                />
              ))}
              <div className="w-32 h-32 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(138,92,255,0.2), rgba(0,212,255,0.1))', border: '2px solid rgba(138,92,255,0.3)' }}>
                <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
                  <circle cx="32" cy="32" r="24" stroke="#8A5CFF" strokeWidth="1.5" strokeDasharray="4 3"/>
                  <circle cx="32" cy="32" r="14" stroke="#00D4FF" strokeWidth="1.5"/>
                  <circle cx="32" cy="32" r="5" fill="#8A5CFF"/>
                  <path d="M32 8V14M32 50V56M8 32H14M50 32H56" stroke="#8A5CFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
                  <path d="M18 18L22 22M42 42L46 46M46 18L42 22M22 42L18 46" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                </svg>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Cognitive Profile Scanner</h2>
              <p className="text-[#8B9CC8] text-sm leading-relaxed max-w-md mx-auto">
                Our AI analyzes your learning patterns in seconds. Powered by <span className="text-accent font-semibold">NVIDIA NIM</span> neural models to detect ADHD, dyslexia patterns, and visual learning preferences.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {['ADHD Detection', 'Dyslexia Analysis', 'Visual Mapping', 'Memory Profiling'].map(tag => (
                <span key={tag} className="text-xs px-3 py-1 rounded-full text-[#8B9CC8]"
                  style={{ background: 'rgba(138,92,255,0.08)', border: '1px solid rgba(138,92,255,0.15)' }}>
                  {tag}
                </span>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={startScan}
              className="btn-primary mx-auto inline-flex items-center gap-2 text-base px-8 py-3"
            >
              <span>🔬</span> Start AI Scan
            </motion.button>
          </motion.div>
        )}

        {/* Scanning State */}
        {phase === 'scanning' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="card space-y-6"
          >
            <div className="text-center">
              <h2 className="text-xl font-bold text-white mb-1">AI Scanning in Progress</h2>
              <p className="text-xs text-[#8B9CC8]">NVIDIA NIM Neural Analysis · Do not close</p>
            </div>

            {/* Brain scan visualization */}
            <div className="relative h-48 rounded-xl overflow-hidden flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(138,92,255,0.05), rgba(0,212,255,0.03))', border: '1px solid rgba(138,92,255,0.15)' }}>
              {/* Grid */}
              <div className="absolute inset-0"
                style={{ backgroundImage: 'linear-gradient(rgba(138,92,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(138,92,255,0.06) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              {/* Scan line */}
              <div className="scan-line" />
              {/* Brain outline */}
              <svg viewBox="0 0 200 160" className="w-40 h-32 relative z-10" fill="none">
                <path d="M100 20C70 20 45 40 45 70C45 85 52 98 62 106C55 115 55 130 65 135C75 140 85 132 100 132C115 132 125 140 135 135C145 130 145 115 138 106C148 98 155 85 155 70C155 40 130 20 100 20Z"
                  stroke="#8A5CFF" strokeWidth="1.5" strokeDasharray="5 3" fill="rgba(138,92,255,0.05)" />
                <path d="M100 20V132M70 50C80 55 90 60 100 65M130 50C120 55 110 60 100 65"
                  stroke="#00D4FF" strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
                {/* Nodes */}
                {[[100,65],[75,80],[125,80],[85,105],[115,105],[100,95]].map(([x,y],i) => (
                  <motion.circle key={i} cx={x} cy={y} r="3" fill="#8A5CFF"
                    animate={{ opacity: [0.3,1,0.3], r: [2,4,2] }}
                    transition={{ duration: 1.5, delay: i*0.25, repeat: Infinity }} />
                ))}
                {/* Connections */}
                {[[100,65,75,80],[100,65,125,80],[75,80,85,105],[125,80,115,105],[85,105,100,95],[115,105,100,95]].map(([x1,y1,x2,y2],i) => (
                  <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke="#00D4FF" strokeWidth="0.5"
                    animate={{ opacity: [0,0.7,0] }}
                    transition={{ duration: 1.2, delay: i*0.2, repeat: Infinity }} />
                ))}
              </svg>
            </div>

            {/* Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#8B9CC8]">
                  {stepIndex < SCAN_STEPS.length ? SCAN_STEPS[stepIndex].label : 'Analysis complete!'}
                </span>
                <span className="font-mono font-bold text-accent">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full progress-bar"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              {/* Step dots */}
              <div className="flex gap-1.5">
                {SCAN_STEPS.map((_, i) => (
                  <motion.div key={i}
                    className="flex-1 h-1 rounded-full"
                    animate={{ background: i < stepIndex ? '#8A5CFF' : i === stepIndex ? '#00D4FF' : 'rgba(255,255,255,0.07)' }}
                  />
                ))}
              </div>
            </div>

            {/* Live stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'EEG Signals', value: `${Math.floor(Math.random() * 100 + 200)}Hz` },
                { label: 'Data Points', value: `${Math.floor(progress * 847)}` },
                { label: 'Accuracy', value: `${Math.min(Math.floor(progress * 0.97 + 3), 99)}%` },
              ].map(stat => (
                <div key={stat.label} className="text-center p-3 rounded-xl"
                  style={{ background: 'rgba(138,92,255,0.05)', border: '1px solid rgba(138,92,255,0.1)' }}>
                  <p className="text-sm font-mono font-bold text-accent">{stat.value}</p>
                  <p className="text-xs text-[#8B9CC8] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Result State */}
        {phase === 'result' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="card text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">✅</span>
                <h2 className="text-xl font-bold text-white">Cognitive Profile Generated</h2>
              </div>
              <p className="text-xs text-[#8B9CC8]">AI Analysis Complete · 97.3% Confidence · Powered by NVIDIA NIM z-ai/glm5</p>
            </motion.div>

            {/* Profile Results */}
            <div className="space-y-3">
              {Object.entries(PROFILE_RESULT).map(([key, item], i) => (
                <AnimatePresence key={key}>
                  {visibleResults.includes(key) && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="card flex items-center gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#8B9CC8] font-medium">{item.label}</p>
                        <p className="text-sm font-semibold text-white truncate">{item.value}</p>
                        <div className="mt-1.5 h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}88)` }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-bold flex-shrink-0" style={{ color: item.color }}>
                        {item.score}%
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>

            {/* Recommendations */}
            {visibleResults.length === Object.keys(PROFILE_RESULT).length && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="card"
              >
                <h3 className="font-bold text-white mb-3">🎯 AI Recommendations</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {RECOMMENDATIONS.map((r, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-2 p-2.5 rounded-lg"
                      style={{ background: 'rgba(138,92,255,0.06)', border: '1px solid rgba(138,92,255,0.1)' }}>
                      <span>{r.icon}</span>
                      <p className="text-xs text-[#8B9CC8]">{r.text}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="btn-primary flex-1 text-sm py-2.5"
                    onClick={() => window.location.href = '/dashboard/lesson-lab'}>
                    Apply to Lessons →
                  </motion.button>
                  <button onClick={reset}
                    className="btn-ghost flex-1 text-sm py-2.5">
                    Rescan
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
