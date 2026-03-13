import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FocusTimer() {
  const [mode, setMode] = useState('focus') // focus | break
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [focusScore, setFocusScore] = useState(87)
  const [alert, setAlert] = useState(null)
  const intervalRef = useRef(null)

  const MODES = {
    focus: { duration: 25 * 60, label: 'Focus Session', color: '#8A5CFF' },
    break: { duration: 5 * 60, label: 'Short Break', color: '#00D4FF' },
    long: { duration: 15 * 60, label: 'Long Break', color: '#00FF88' },
  }

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setRunning(false)
            clearInterval(intervalRef.current)
            setAlert('Session complete! 🎉 Great work!')
            return 0
          }
          // Simulate focus drop
          if (prev === MODES[mode].duration - 10 * 60) {
            setAlert('⚠️ Focus drop detected — try a quick quiz?')
          }
          return prev - 1
        })
        // Slowly decrease focus score while running
        setFocusScore(prev => Math.max(40, prev - 0.05))
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  const handleMode = (m) => {
    setMode(m)
    setTimeLeft(MODES[m].duration)
    setRunning(false)
  }

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  const progress = 1 - timeLeft / MODES[mode].duration
  const circumference = 2 * Math.PI * 80

  const scoreColor = focusScore > 70 ? '#00FF88' : focusScore > 50 ? '#FFD700' : '#FF6B6B'

  return (
    <div className="card space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-white text-lg">Focus Timer</h3>
        <span className="text-xs px-2 py-1 rounded-full"
          style={{ background: 'rgba(0,255,136,0.1)', color: '#00FF88', border: '1px solid rgba(0,255,136,0.2)' }}>
          AI Monitored
        </span>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-2">
        {Object.entries(MODES).map(([key, m]) => (
          <button key={key} onClick={() => handleMode(key)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === key ? 'text-white' : 'text-[#8B9CC8] hover:text-white'
            }`}
            style={mode === key
              ? { background: m.color + '25', border: `1px solid ${m.color}60`, color: m.color }
              : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {key === 'focus' ? 'Focus' : key === 'break' ? 'Break' : 'Long'}
          </button>
        ))}
      </div>

      {/* Circular Timer */}
      <div className="flex justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-48 h-48 -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="80" fill="none"
              stroke="rgba(138,92,255,0.1)" strokeWidth="8" />
            <motion.circle
              cx="100" cy="100" r="80" fill="none"
              stroke={MODES[mode].color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              style={{ filter: `drop-shadow(0 0 8px ${MODES[mode].color})` }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-white font-mono">{formatTime(timeLeft)}</span>
            <span className="text-xs text-[#8B9CC8] mt-1">{MODES[mode].label}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 justify-center">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setRunning(!running)}
          className="px-8 py-2.5 rounded-xl font-semibold text-sm text-white transition-all"
          style={{ background: `linear-gradient(135deg, ${MODES[mode].color}, #6B3FE0)`,
            boxShadow: `0 0 20px ${MODES[mode].color}40` }}>
          {running ? 'Pause' : 'Start'}
        </motion.button>
        <button onClick={() => { setTimeLeft(MODES[mode].duration); setRunning(false) }}
          className="px-4 py-2.5 rounded-xl text-sm text-[#8B9CC8] hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          Reset
        </button>
      </div>

      {/* Focus Score */}
      <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#8B9CC8]">🧠 AI Focus Score</span>
          <span className="text-sm font-bold" style={{ color: scoreColor }}>{Math.round(focusScore)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${focusScore}%` }}
            style={{ background: `linear-gradient(90deg, ${scoreColor}, ${scoreColor}88)` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-[#8B9CC8] mt-2">
          {focusScore > 70
            ? '✅ Excellent focus — keep going!'
            : focusScore > 50
            ? '⚡ Focus declining — consider a 2-min break'
            : '🚨 Low focus detected — take a break now'}
        </p>
      </div>

      {/* Alert */}
      <AnimatePresence>
        {alert && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="p-3 rounded-xl text-sm text-white flex items-center justify-between"
            style={{ background: 'rgba(138,92,255,0.15)', border: '1px solid rgba(138,92,255,0.3)' }}>
            <span>{alert}</span>
            <button onClick={() => setAlert(null)} className="text-[#8B9CC8] hover:text-white text-lg leading-none ml-3">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
