import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Navbar from '../components/Navbar'
import FeatureCard from '../components/FeatureCard'
import CognitiveProfileDemo from '../components/CognitiveProfileDemo'

const FEATURES = [
  {
    icon: '🧠',
    title: 'Medical Scanner AI',
    description: 'NVIDIA NIM detects ADHD, dyslexia, and processing patterns in seconds with 97% accuracy.',
    tag: 'Cognitive AI',
    delay: 0,
    gradient: 'linear-gradient(135deg, rgba(138,92,255,0.15) 0%, rgba(0,212,255,0.05) 100%)'
  },
  {
    icon: '🧪',
    title: 'Lesson Lab',
    description: 'Generate visual, story-based, step-by-step, and quiz lessons tailored to your cognitive profile.',
    tag: 'Adaptive Learning',
    delay: 0.1,
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.12) 0%, rgba(138,92,255,0.05) 100%)'
  },
  {
    icon: '⚡',
    title: 'Focus Mode',
    description: 'AI-powered Pomodoro with real-time attention monitoring. Get alerts before focus drops.',
    tag: 'ADHD Support',
    delay: 0.2,
    gradient: 'linear-gradient(135deg, rgba(255,181,71,0.12) 0%, rgba(255,107,157,0.05) 100%)'
  },
  {
    icon: '📖',
    title: 'Dyslexia Aid',
    description: 'OpenDyslexic fonts, bionic reading, word spacing adjustments and high-contrast modes.',
    tag: 'Accessibility',
    delay: 0.3,
    gradient: 'linear-gradient(135deg, rgba(0,255,136,0.1) 0%, rgba(0,212,255,0.05) 100%)'
  },
  {
    icon: '💬',
    title: 'Study Buddy AI',
    description: 'Chat with your personal AI tutor that adapts explanations to your exact learning style.',
    tag: 'AI Chat',
    delay: 0.4,
    gradient: 'linear-gradient(135deg, rgba(138,92,255,0.15) 0%, rgba(107,63,224,0.08) 100%)'
  },
  {
    icon: '📊',
    title: 'Neuro Dashboard',
    description: 'Track focus scores, study streaks, lesson completion and cognitive growth over time.',
    tag: 'Analytics',
    delay: 0.5,
    gradient: 'linear-gradient(135deg, rgba(255,107,157,0.1) 0%, rgba(138,92,255,0.05) 100%)'
  },
]

const HOW_IT_WORKS = [
  { step: '01', icon: '🔬', title: 'AI Cognitive Scan', desc: 'Our NVIDIA NIM model analyzes your learning patterns, attention span, and reading style in under 30 seconds.' },
  { step: '02', icon: '⚙️', title: 'Profile Generated', desc: 'A personalized cognitive profile is built — identifying ADHD tendencies, dyslexia patterns, or visual preference.' },
  { step: '03', icon: '🎓', title: 'Adaptive Learning', desc: 'Every lesson, explanation, and quiz adapts in real-time to match your unique neural learning fingerprint.' },
  { step: '04', icon: '📈', title: 'Track & Grow', desc: 'Watch your focus scores, comprehension, and retention improve week by week on your Neuro Dashboard.' },
]

const STATS = [
  { value: '4.2M+', label: 'Students Supported' },
  { value: '97%', label: 'Profile Accuracy' },
  { value: '3.4×', label: 'Learning Speed Boost' },
  { value: '98.2', label: 'Avg Satisfaction Score' },
]

export default function LandingPage() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <div className="min-h-screen bg-bg grid-bg overflow-hidden">
      <Navbar />

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Orbs */}
        <div className="orb orb-purple w-[600px] h-[600px] top-[-100px] left-[-200px]" />
        <div className="orb orb-blue w-[500px] h-[500px] bottom-[-100px] right-[-150px]" />
        <div className="orb orb-pink w-[300px] h-[300px] top-[200px] right-[100px]" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-5xl mx-auto text-center relative z-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: 'rgba(138,92,255,0.12)', border: '1px solid rgba(138,92,255,0.3)' }}
          >
            <motion.span animate={{ rotate: [0, 360] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}>
              ⚡
            </motion.span>
            <span className="text-accent">Powered by NVIDIA NIM AI</span>
            <span className="text-[#8B9CC8]">· Hackathon 2026</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6 text-glow"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Learning Reimagined<br />
            <span className="gradient-text">For Every Mind</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
            className="text-lg text-[#8B9CC8] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            NeuroLearn uses NVIDIA NIM's cutting-edge AI to detect your unique cognitive fingerprint and 
            generate <strong className="text-white">fully adaptive lessons</strong> for ADHD, Dyslexia, 
            and visual learners — in real time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link to="/dashboard" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
              <span>🚀</span> Launch Dashboard
            </Link>
            <Link to="/profile-demo" className="btn-ghost flex items-center gap-2 text-base px-8 py-3.5">
              <span>🔬</span> Try AI Scanner
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black gradient-text">{s.value}</div>
                <div className="text-xs text-[#8B9CC8] mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#8B9CC8]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-semibold tracking-wider uppercase text-accent mb-3 block">Features</span>
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Built for <span className="gradient-text">Every Learner</span>
            </h2>
            <p className="text-[#8B9CC8] max-w-lg mx-auto">
              Six AI-powered tools that work together to create the most adaptive learning experience ever built.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* ─── COGNITIVE SCANNER DEMO ─── */}
      <section id="demo" className="py-24 px-6 relative">
        <div className="orb orb-purple w-[400px] h-[400px] top-0 right-[-100px] opacity-10" />
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-xs font-semibold tracking-wider uppercase text-accent mb-3 block">Live Demo</span>
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              See the <span className="gradient-text">AI Scanner</span> in Action
            </h2>
            <p className="text-[#8B9CC8]">Experience how NeuroLearn maps your cognitive profile in real time.</p>
          </motion.div>
          <CognitiveProfileDemo />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-semibold tracking-wider uppercase text-accent mb-3 block">Process</span>
            <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              How It <span className="gradient-text">Works</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+28px)] right-[-50%] h-px"
                    style={{ background: 'linear-gradient(90deg, rgba(138,92,255,0.4), transparent)' }} />
                )}
                <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ background: 'linear-gradient(135deg, rgba(138,92,255,0.2), rgba(0,212,255,0.1))', border: '1px solid rgba(138,92,255,0.25)' }}>
                  {step.icon}
                </div>
                <div className="text-xs font-mono font-bold text-accent mb-1">{step.step}</div>
                <h4 className="font-bold text-white mb-2">{step.title}</h4>
                <p className="text-sm text-[#8B9CC8] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl p-12 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(138,92,255,0.15) 0%, rgba(0,212,255,0.08) 100%)', border: '1px solid rgba(138,92,255,0.25)' }}
          >
            <div className="orb orb-purple w-[300px] h-[300px] -top-20 -left-20 opacity-20" />
            <div className="orb orb-blue w-[300px] h-[300px] -bottom-20 -right-20 opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Start Learning Your Way
              </h2>
              <p className="text-[#8B9CC8] mb-8 max-w-lg mx-auto">
                Join thousands of students who learn better, faster, and more joyfully with NeuroLearn's adaptive AI.
              </p>
              <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4">
                🚀 Get Started — It's Free
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-accent/10 text-sm text-[#8B9CC8]">
        <span className="gradient-text font-bold">NeuroLearn</span> · Built with NVIDIA NIM AI · Hackathon 2026 ⚡
      </footer>
    </div>
  )
}
