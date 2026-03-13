import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulated login for hackathon demo
    setTimeout(() => {
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-bg grid-bg flex flex-col relative overflow-hidden">
      <Navbar />
      
      {/* Background Animated Orbs */}
      <div className="orb orb-purple w-[500px] h-[500px] -top-20 -left-20 opacity-20" />
      <div className="orb orb-blue w-[400px] h-[400px] bottom-0 right-0 opacity-15" />

      <div className="flex-1 flex items-center justify-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-strong w-full max-w-md p-10 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Scan Line Effect */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 scan-line" />

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-[#8B9CC8] text-sm">Log in to your neural learning profile</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#8B9CC8] ml-1 uppercase">Email Address</label>
              <div className="glass px-4 py-3 rounded-xl flex items-center gap-3 border border-white/5 focus-within:border-accent/40 transition-all">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-accent">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@neurolearn.ai"
                  className="bg-transparent w-full text-white text-sm outline-none placeholder-white/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-[#8B9CC8] uppercase">Password</label>
                <a href="#" className="text-[10px] text-accent hover:underline uppercase font-bold">Forgot?</a>
              </div>
              <div className="glass px-4 py-3 rounded-xl flex items-center gap-3 border border-white/5 focus-within:border-accent/40 transition-all">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-accent">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-11V7a4 4 0 00-8 0v4h8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-transparent w-full text-white text-sm outline-none placeholder-white/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 relative overflow-hidden group disabled:opacity-70"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <>
                  <span className="text-sm font-bold uppercase tracking-wider">Authorize Access</span>
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              )}
            </button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-xs uppercase font-bold text-[#8B9CC8]/50"><span className="bg-surface px-2">OR SECURE SCAN</span></div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/profile-demo')}
              className="w-full btn-ghost py-3 flex items-center justify-center gap-3 border-accent/20 hover:border-accent/50 text-accent font-bold"
            >
              <span className="text-lg">🔬</span>
              <span className="text-xs uppercase tracking-widest">Biometric AI Scan</span>
            </button>
          </form>

          <p className="text-center mt-8 text-xs text-[#8B9CC8]">
            New to NeuroLearn? <Link to="/" className="text-white hover:text-accent font-bold transition-colors">Start Assessment</Link>
          </p>
        </motion.div>
      </div>

      <footer className="py-6 text-center text-[10px] text-[#8B9CC8]/30 uppercase tracking-[0.2em]">
        Encrypted Neural Link • NVIDIA NIM Protected • 2026
      </footer>
    </div>
  )
}
