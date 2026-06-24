import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronUp, ChevronDown, Menu, X } from 'lucide-react'

function UIOverlay({ currentSection, isMobile }) {
  const [menuOpen, setMenuOpen] = React.useState(false)

  const sections = [
    { name: 'INTRO', id: 0 },
    { name: 'HERITAGE', id: 1 },
    { name: 'TECH', id: 2 },
    { name: 'VIDA-TECH', id: 3 },
  ]

  const descriptions = [
    "Welcome to Ijebu-Ode 2075. Where ancient Remo heritage meets quantum innovation.",
    "The Oba's palace glows with bioluminescent algae. Historic markets now trade digital assets.",
    "Akarigbo Tech District pulses with neural networks. Vida-Tech leads the revolution.",
    "Vida-Tech has transformed Ijebu-Ode into Africa's smartest city.",
  ]

  if (isMobile) {
    return (
      <div className="fixed inset-0 pointer-events-none z-50">
        {/* Top bar - minimal */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border border-neon-cyan/40 flex items-center justify-center">
              <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse-glow" />
            </div>
            <span className="font-futuristic text-neon-cyan text-xs tracking-wider">IJEBU 2075</span>
          </div>
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="pointer-events-auto p-2 glass-panel rounded-lg"
          >
            {menuOpen ? <X className="w-4 h-4 text-neon-cyan" /> : <Menu className="w-4 h-4 text-neon-cyan" />}
          </button>
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-14 right-4 glass-panel rounded-xl p-4 pointer-events-auto"
            >
              {sections.map((section) => (
                <div key={section.id} className={`flex items-center gap-2 py-2 ${currentSection === section.id ? 'opacity-100' : 'opacity-50'}`}>
                  <div className={`w-2 h-2 rounded-full ${currentSection === section.id ? 'bg-neon-cyan' : 'bg-gray-500'}`} />
                  <span className="text-xs font-mono text-gray-300">{section.name}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom info bar - swipeable */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-panel-mobile rounded-xl p-3"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1 h-3 bg-neon-cyan rounded-full" />
                <span className="text-neon-cyan text-[10px] font-mono tracking-wider">
                  {currentSection + 1} / 4
                </span>
              </div>
              <p className="text-gray-300 text-xs leading-relaxed">{descriptions[currentSection]}</p>
            </motion.div>
          </AnimatePresence>

          {/* Swipe hint */}
          <motion.div 
            className="flex flex-col items-center gap-1 mt-2"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronUp className="w-4 h-4 text-gray-500" />
            <span className="text-gray-500 text-[10px] font-mono">SWIPE</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </motion.div>
        </div>
      </div>
    )
  }

  // Desktop version
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full neon-border flex items-center justify-center">
            <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse-glow" />
          </div>
          <span className="font-futuristic text-neon-cyan text-sm tracking-widest">IJEBU-ODE 2075</span>
        </div>
        <div className="flex gap-4">
          {sections.map((section) => (
            <div key={section.id} className={`flex items-center gap-2 transition-all duration-500 ${currentSection === section.id ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSection === section.id ? 'bg-neon-cyan shadow-[0_0_10px_#00f0ff]' : 'bg-gray-600'}`} />
              <span className="text-xs font-mono tracking-wider text-gray-300">{section.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex justify-between items-end">
          <AnimatePresence mode="wait">
            <motion.div key={currentSection} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }} className="glass-panel rounded-lg p-4 max-w-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-neon-cyan rounded-full" />
                <span className="text-neon-cyan text-xs font-mono tracking-wider">SECTION {currentSection + 1} / 4</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{descriptions[currentSection]}</p>
            </motion.div>
          </AnimatePresence>
          <motion.div className="flex flex-col items-center gap-2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <span className="text-gray-500 text-xs font-mono">SCROLL</span>
            <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-neon-cyan">
              <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="2" />
              <motion.circle cx="10" cy="8" r="3" fill="currentColor" animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }} />
            </svg>
          </motion.div>
        </div>
      </div>

      <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-neon-cyan to-transparent opacity-50" />
        <div className="text-[10px] font-mono text-neon-cyan opacity-50 rotate-90 origin-center whitespace-nowrap">SYS.ONLINE</div>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-neon-cyan to-transparent opacity-50" />
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-full h-px bg-neon-cyan animate-scan" />
      </div>
    </div>
  )
}

export default UIOverlay
