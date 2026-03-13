import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const QUICK_PROMPTS = [
  "Explain Newton's laws simply",
  "What is photosynthesis?",
  "How does the brain learn?",
  "Explain gravity with a story",
]

function TypingIndicator() {
  return (
    <div className="chat-ai p-3 max-w-[80px]">
      <div className="flex gap-1.5 items-center py-1">
        {[0,1,2].map(i => (
          <span key={i} className="typing-dot w-2 h-2 rounded-full bg-accent" style={{ animationDelay: `${i*0.2}s` }} />
        ))}
      </div>
    </div>
  )
}

export default function ChatWindow({ compact = false }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: "Hi! I'm your AI Study Buddy powered by **NVIDIA NIM**. I adapt my explanations to your learning style. What would you like to explore today? 🧠",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text) => {
    const msg = text || input.trim()
    if (!msg) return

    const userMsg = {
      role: 'user',
      content: msg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await axios.post('/api/chat/studybuddy', { message: msg })
      const aiMsg = {
        role: 'ai',
        content: res.data.response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      // Fallback demo response if backend not running
      const fallback = getDemoResponse(msg)
      setMessages(prev => [...prev, {
        role: 'ai',
        content: fallback,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`flex flex-col glass rounded-2xl overflow-hidden ${compact ? 'h-[480px]' : 'h-[600px]'}`}>
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-accent/10">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-neon flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white">
              <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="1.5"/>
              <path d="M4 20c0-4 3.58-7 8-7s8 3 8 7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-bg" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">NeuroAI Study Buddy</p>
          <p className="text-xs text-green-400">● Online · NVIDIA NIM Powered</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 rounded-full text-accent"
            style={{ background: 'rgba(138,92,255,0.1)', border: '1px solid rgba(138,92,255,0.2)' }}>
            Adaptive Mode
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-[85%]">
                {msg.role === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center mb-1.5">
                    <span className="text-xs">🧠</span>
                  </div>
                )}
                <div className={msg.role === 'user' ? 'chat-user px-4 py-3' : 'chat-ai px-4 py-3'}>
                  <p className="text-sm text-white leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }} />
                </div>
                <p className="text-xs text-[#8B9CC8] mt-1 px-1">{msg.time}</p>
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div className="px-5 pb-3">
          <p className="text-xs text-[#8B9CC8] mb-2">Quick start:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map(p => (
              <button key={p} onClick={() => sendMessage(p)}
                className="text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ background: 'rgba(138,92,255,0.1)', border: '1px solid rgba(138,92,255,0.2)', color: '#8A5CFF' }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-5 py-4 border-t border-accent/10">
        <div className="flex gap-3 items-end">
          <div className="flex-1 glass rounded-xl px-4 py-3 flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              placeholder="Ask me anything... I'll adapt to your style"
              className="flex-1 bg-transparent text-sm text-white placeholder-[#8B9CC8] focus:outline-none"
              disabled={loading}
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #8A5CFF, #00D4FF)', boxShadow: '0 0 20px rgba(138,92,255,0.4)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-accent">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-accent/10 text-neon px-1 rounded text-xs">$1</code>')
    .replace(/\n/g, '<br/>')
}

function getDemoResponse(msg) {
  const lower = msg.toLowerCase()
  if (lower.includes('newton') || lower.includes('law')) {
    return `**Newton's Three Laws** — Simplified for Visual Learners 🎯\n\n**Law 1 (Inertia):** Think of a hockey puck on ice — it keeps sliding forever unless something stops it.\n\n**Law 2 (F = ma):** A heavier shopping cart needs more push than an empty one.\n\n**Law 3 (Action-Reaction):** When you jump, the Earth pushes back — that's why you go up! 🚀\n\n*This explanation was adapted to your visual learning style.*`
  }
  if (lower.includes('photosynthesis')) {
    return `**Photosynthesis** — The Plant's Solar Panel ☀️\n\n\`6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\`\n\nIn simple terms:\n- Plants **eat sunlight** like we eat food\n- They **breathe in CO₂** (what we breathe out)\n- They **release oxygen** (what we breathe in)\n- A beautiful partnership! 🌿`
  }
  if (lower.includes('gravity')) {
    return `**Gravity — A Story** 🍎\n\nImagine the universe has invisible elastic bands connecting everything. The heavier something is, the more it stretches these bands.\n\nEarth is so massive it creates a giant dip in space — and everything nearby slides toward the center of that dip. That's gravity!\n\n*Fun fact: Even you pull the Earth toward you — just very, very slightly.*`
  }
  return `Great question! Based on your **Visual Learning Profile**, here's my adapted response:\n\n🧠 The concept you're asking about involves multiple interconnected ideas. Let me break it down with a step-by-step visual approach.\n\n**Step 1:** Understand the core concept\n**Step 2:** Connect it to something you already know\n**Step 3:** Apply it with an example\n\nWould you like me to go deeper on any step? Or perhaps try a **Story Mode** explanation?`
}
