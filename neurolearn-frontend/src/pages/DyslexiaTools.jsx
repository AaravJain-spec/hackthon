import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { motion } from 'framer-motion'

const FONT_OPTIONS = [
  { id: 'inter', label: 'Inter (Default)', font: 'Inter, sans-serif' },
  { id: 'opendys', label: 'OpenDyslexic', font: '"OpenDyslexic", Comic Sans MS, cursive' },
  { id: 'atkinson', label: 'Atkinson Hyperlegible', font: 'Georgia, serif' },
  { id: 'lexie', label: 'Lexie Readable', font: 'Verdana, sans-serif' },
]

const DEMO_TEXT = `The mitochondria is the powerhouse of the cell. It produces energy in the form of ATP through a process called cellular respiration. This process involves breaking down glucose molecules and combining them with oxygen to release energy.`

export default function DyslexiaTools() {
  const [font, setFont] = useState('inter')
  const [letterSpacing, setLetterSpacing] = useState(0)
  const [wordSpacing, setWordSpacing] = useState(0)
  const [lineHeight, setLineHeight] = useState(1.6)
  const [fontSize, setFontSize] = useState(16)
  const [bionic, setBionic] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [ruler, setRuler] = useState(false)

  const selectedFont = FONT_OPTIONS.find(f => f.id === font)

  const bionicText = (text) => {
    if (!bionic) return text
    return text.split(' ').map((word, i) => {
      const half = Math.ceil(word.length / 2)
      return `<strong>${word.slice(0, half)}</strong>${word.slice(half)}`
    }).join(' ')
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-30 glass border-b border-accent/10 px-8 py-4">
          <h1 className="text-xl font-bold text-white">📖 Dyslexia Tools</h1>
          <p className="text-xs text-[#8B9CC8]">Accessibility-first reading tools · OpenDyslexic · Bionic Reading</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-6xl">
            {/* Controls */}
            <div className="space-y-5">
              {/* Font */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card">
                <h3 className="font-bold text-white mb-3 text-sm">Font Family</h3>
                <div className="space-y-2">
                  {FONT_OPTIONS.map(f => (
                    <button key={f.id} onClick={() => setFont(f.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all text-left ${
                        font === f.id ? 'text-accent' : 'text-[#8B9CC8] hover:text-white'
                      }`}
                      style={font === f.id
                        ? { background: 'rgba(138,92,255,0.12)', border: '1px solid rgba(138,92,255,0.3)' }
                        : { background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${font === f.id ? 'bg-accent' : 'bg-white/20'}`} />
                      {f.label}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Sliders */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                className="card space-y-4">
                <h3 className="font-bold text-white text-sm">Typography</h3>
                {[
                  { label: 'Font Size', value: fontSize, min: 12, max: 28, step: 1, setValue: setFontSize, unit: 'px' },
                  { label: 'Letter Spacing', value: letterSpacing, min: 0, max: 8, step: 0.5, setValue: setLetterSpacing, unit: 'px' },
                  { label: 'Word Spacing', value: wordSpacing, min: 0, max: 20, step: 1, setValue: setWordSpacing, unit: 'px' },
                  { label: 'Line Height', value: lineHeight, min: 1.2, max: 3, step: 0.1, setValue: setLineHeight, unit: '×' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#8B9CC8]">{s.label}</span>
                      <span className="text-accent font-semibold">{s.value}{s.unit}</span>
                    </div>
                    <input type="range" min={s.min} max={s.max} step={s.step}
                      value={s.value} onChange={e => s.setValue(parseFloat(e.target.value))}
                      className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                      style={{ background: `linear-gradient(90deg, #8A5CFF ${((s.value - s.min)/(s.max - s.min))*100}%, rgba(255,255,255,0.1) 0%)` }} />
                  </div>
                ))}
              </motion.div>

              {/* Toggles */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                className="card space-y-3">
                <h3 className="font-bold text-white text-sm">Modes</h3>
                {[
                  { label: 'Bionic Reading', desc: 'Bold first half of each word', state: bionic, set: setBionic },
                  { label: 'High Contrast', desc: 'Maximum text/background contrast', state: highContrast, set: setHighContrast },
                  { label: 'Reading Ruler', desc: 'Highlight current line only', state: ruler, set: setRuler },
                ].map(toggle => (
                  <div key={toggle.label} className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div>
                      <p className="text-sm font-medium text-white">{toggle.label}</p>
                      <p className="text-xs text-[#8B9CC8]">{toggle.desc}</p>
                    </div>
                    <button onClick={() => toggle.set(!toggle.state)}
                      className="relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0"
                      style={{ background: toggle.state ? '#8A5CFF' : 'rgba(255,255,255,0.1)' }}>
                      <motion.div animate={{ x: toggle.state ? 20 : 2 }}
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white" />
                    </button>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Preview */}
            <div className="xl:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="card h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white text-sm">Reading Preview</h3>
                  <span className="text-xs text-accent">{selectedFont?.label}</span>
                </div>
                <div className="relative rounded-xl p-6 leading-relaxed overflow-auto"
                  style={{
                    background: highContrast ? '#000' : 'rgba(138,92,255,0.04)',
                    border: '1px solid rgba(138,92,255,0.12)',
                    fontFamily: selectedFont?.font,
                    fontSize: `${fontSize}px`,
                    letterSpacing: `${letterSpacing}px`,
                    wordSpacing: `${wordSpacing}px`,
                    lineHeight,
                    color: highContrast ? '#FFFFFF' : '#C8D6F0',
                  }}>
                  {/* Reading ruler overlay */}
                  {ruler && (
                    <div className="absolute left-0 right-0 h-8 pointer-events-none"
                      style={{ background: 'rgba(138,92,255,0.1)', top: '50%', transform: 'translateY(-50%)' }} />
                  )}
                  <h4 className="text-xl font-bold mb-4" style={{ color: highContrast ? '#FFFF00' : '#FFFFFF' }}>
                    Cellular Respiration
                  </h4>
                  {[DEMO_TEXT, 
                    'Scientists have discovered that regular exercise increases mitochondrial density in muscle cells, leading to improved energy production and athletic performance over time.',
                    'The human brain contains approximately 86 billion neurons, each connected to thousands of other neurons through synaptic connections that form the basis of all thought and memory.'
                  ].map((para, i) => (
                    <p key={i} className="mb-4"
                      dangerouslySetInnerHTML={{ __html: bionic ? bionicText(para) : para }} />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
