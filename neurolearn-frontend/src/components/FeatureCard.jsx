import React from 'react'
import { motion } from 'framer-motion'

export default function FeatureCard({ icon, title, description, tag, delay = 0, gradient }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="card group cursor-pointer relative overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: gradient || 'linear-gradient(135deg, rgba(138,92,255,0.1) 0%, rgba(0,212,255,0.05) 100%)' }}
      />

      {/* Glowing border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(138,92,255,0.4)' }} />

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
          style={{ background: gradient || 'linear-gradient(135deg, rgba(138,92,255,0.2) 0%, rgba(0,212,255,0.1) 100%)' }}>
          <span className="text-2xl">{icon}</span>
        </div>

        {/* Tag */}
        {tag && (
          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3"
            style={{ background: 'rgba(138,92,255,0.15)', color: '#8A5CFF', border: '1px solid rgba(138,92,255,0.3)' }}>
            {tag}
          </span>
        )}

        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-glow transition-all">{title}</h3>
        <p className="text-sm text-[#8B9CC8] leading-relaxed">{description}</p>

        {/* Arrow */}
        <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
          Learn more
          <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </motion.div>
  )
}
