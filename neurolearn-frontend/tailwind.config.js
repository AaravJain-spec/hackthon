/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B0F1A',
        surface: '#111827',
        accent: '#8A5CFF',
        neon: '#00D4FF',
        'accent-dark': '#6B3FE0',
        'surface-2': '#1a2236',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateY(0%)', opacity: '1' },
          '50%': { opacity: '0.5' },
          '100%': { transform: 'translateY(100%)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #8A5CFF, 0 0 10px #8A5CFF' },
          '100%': { boxShadow: '0 0 20px #8A5CFF, 0 0 40px #00D4FF' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #0B0F1A 0%, #1a0a2e 50%, #0a1628 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(138,92,255,0.1) 0%, rgba(0,212,255,0.05) 100%)',
      }
    },
  },
  plugins: [],
}
