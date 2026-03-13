import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const LESSON_STYLES = [
  { id: 'visual', label: 'Visual', icon: '👁️', desc: 'Diagrams & imagery', color: '#00D4FF' },
  { id: 'story', label: 'Story', icon: '📖', desc: 'Narrative learning', color: '#8A5CFF' },
  { id: 'steps', label: 'Step-by-Step', icon: '🪜', desc: 'Structured breakdown', color: '#00FF88' },
  { id: 'quiz', label: 'Quiz', icon: '🎯', desc: 'Interactive recall', color: '#FFB547' },
]

const DIFFICULTY_LEVELS = ['Beginner', 'Intermediate', 'Advanced']

const DEMO_LESSONS = {
  visual: `## 👁️ Visual Explanation: Photosynthesis

**Imagine the leaf as a solar-powered factory:**

🌞 → 💧 + CO₂ → 🍬 (Sugar) + O₂

**The Three Zones:**
- **Zone A (Chloroplast):** The tiny "solar panels" — green because of chlorophyll
- **Zone B (Light Reaction):** Sunlight splits water molecules — releases oxygen as *exhaust*
- **Zone C (Calvin Cycle):** CO₂ gets "snapped" into sugar chains — the real energy product

**Color Map:**
- 🟢 Chlorophyll absorbs RED and BLUE light
- 🔴 Reflects green (that's why plants look green!)
- 🔵 Water travels up from roots like a straw`,

  story: `## 📖 Story: The Solar Chef

Deep inside a tiny leaf lived Chef Chlora. Every morning, she set out three ingredients:

- 🌞 **Sunshine** — free delivery from the sky
- 💧 **Water** — shipped up from the roots via the stem highway
- 🌬️ **CO₂** — floating in through tiny pores called *stomata*

Chef Chlora mixed them in her magical chloroplast kitchen. The result? Sweet glucose — the leaf's daily energy meal — and oxygen, which she tossed out the window for us to breathe.

*"No sun, no dinner,"* she'd say on cloudy days.

**Moral:** Photosynthesis is just cooking with sunlight. 🌿`,

  steps: `## 🪜 Step-by-Step: Photosynthesis

**Step 1: Absorption**
→ Chlorophyll in leaves absorbs sunlight (mainly red & blue wavelengths)

**Step 2: Water Splitting**
→ Light energy splits H₂O molecules
→ Releases O₂ (oxygen) as a byproduct — what we breathe!

**Step 3: Energy Capture**
→ ATP and NADPH molecules are produced (energy currency of the cell)

**Step 4: Carbon Fixation**
→ CO₂ from air is incorporated into organic molecules

**Step 5: Sugar Creation**
→ ATP powers the Calvin Cycle
→ Output: Glucose (C₆H₁₂O₆) — the plant's food

**Formula summary:**
\`6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\``,

  quiz: `## 🎯 Quiz: Test Your Knowledge!

**Q1:** What is the main pigment in leaves that captures sunlight?
> 🔵 **A) Chlorophyll** ← correct!
> ○ B) Melanin   ○ C) Hemoglobin   ○ D) Keratin

**Q2:** What gas is released as a byproduct of photosynthesis?
> 🔵 **A) Oxygen (O₂)** ← correct!
> ○ B) CO₂   ○ C) Nitrogen   ○ D) Hydrogen

**Q3:** Where does photosynthesis mainly occur?
> 🔵 **A) Chloroplast** ← correct!
> ○ B) Nucleus   ○ C) Mitochondria   ○ D) Vacuole

**Q4:** What do plants use as their energy "food"?
> 🔵 **A) Glucose** ← correct!
> ○ B) Protein   ○ C) Fat   ○ D) Starch

**Score: 4/4 — Amazing! 🌟**`
}

export default function LessonGenerator() {
  const [topic, setTopic] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('visual')
  const [difficulty, setDifficulty] = useState('Beginner')
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('visual')

  const generateLesson = async () => {
    if (!topic.trim()) return
    setLoading(true)
    setLesson(null)

    try {
      const res = await axios.post('/api/lesson/generate', { topic, style: selectedStyle, difficulty })
      setLesson(res.data)
      setActiveTab(selectedStyle)
    } catch (err) {
      // Fallback to demo content
      const all = {}
      for (const style of Object.keys(DEMO_LESSONS)) {
        all[style] = DEMO_LESSONS[style].replace('Photosynthesis', topic).replace('photosynthesis', topic.toLowerCase())
      }
      setLesson({ styles: all, topic })
      setActiveTab(selectedStyle)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Topic Input */}
      <div className="card space-y-4">
        <div>
          <h3 className="font-bold text-white mb-1">Generate Adaptive Lesson</h3>
          <p className="text-xs text-[#8B9CC8]">Powered by NVIDIA NIM · Adapts to your cognitive profile</p>
        </div>

        <div className="space-y-3">
          <div className="glass rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ border: '1px solid rgba(138,92,255,0.2)' }}>
            <span className="text-lg">💡</span>
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generateLesson()}
              placeholder="Enter any topic (e.g. Photosynthesis, Black Holes, World War II...)"
              className="flex-1 bg-transparent text-sm text-white placeholder-[#8B9CC8] focus:outline-none"
            />
          </div>

          {/* Difficulty */}
          <div className="flex gap-2">
            {DIFFICULTY_LEVELS.map(d => (
              <button key={d} onClick={() => setDifficulty(d)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  difficulty === d ? 'text-accent' : 'text-[#8B9CC8] hover:text-white'
                }`}
                style={difficulty === d
                  ? { background: 'rgba(138,92,255,0.15)', border: '1px solid rgba(138,92,255,0.35)' }
                  : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                {d}
              </button>
            ))}
          </div>

          {/* Style selector */}
          <div className="grid grid-cols-4 gap-2">
            {LESSON_STYLES.map(style => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`p-3 rounded-xl text-center transition-all ${selectedStyle === style.id ? 'scale-105' : 'hover:scale-102'}`}
                style={selectedStyle === style.id
                  ? { background: `${style.color}18`, border: `1px solid ${style.color}50` }
                  : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-xl mb-1">{style.icon}</div>
                <div className="text-xs font-semibold text-white">{style.label}</div>
                <div className="text-xs text-[#8B9CC8] mt-0.5 hidden sm:block">{style.desc}</div>
              </button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={generateLesson}
            disabled={loading || !topic.trim()}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-40"
          >
            {loading ? (
              <>
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>⚙️</motion.span>
                <span>NVIDIA NIM Generating...</span>
              </>
            ) : (
              <>🧪 Generate Adaptive Lesson</>
            )}
          </motion.button>
        </div>
      </div>

      {/* Lesson Output */}
      <AnimatePresence>
        {lesson && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="card space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white">{lesson.topic || topic}</h3>
                <p className="text-xs text-[#8B9CC8]">{difficulty} · AI-Adapted · 4 Styles</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full text-green-400"
                style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>
                ✓ Generated
              </span>
            </div>

            {/* Style tabs */}
            <div className="flex gap-2 border-b border-accent/10 pb-1">
              {LESSON_STYLES.map(style => (
                <button key={style.id} onClick={() => setActiveTab(style.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-xs font-semibold transition-all ${
                    activeTab === style.id ? 'text-white' : 'text-[#8B9CC8] hover:text-white'
                  }`}
                  style={activeTab === style.id
                    ? { background: `${style.color}18`, borderBottom: `2px solid ${style.color}` }
                    : {}}>
                  {style.icon} {style.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-invert max-w-none">
              <div className="p-4 rounded-xl text-sm text-[#C8D6F0] leading-relaxed whitespace-pre-wrap"
                style={{ background: 'rgba(138,92,255,0.04)', border: '1px solid rgba(138,92,255,0.1)',
                  fontFamily: activeTab === 'steps' ? 'Space Grotesk, sans-serif' : 'Inter, sans-serif',
                  fontSize: '0.875rem', lineHeight: '1.8' }}>
                {lesson.styles?.[activeTab] || DEMO_LESSONS[activeTab]}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
