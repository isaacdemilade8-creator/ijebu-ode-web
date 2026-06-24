import React from 'react'
import { motion } from 'framer-motion'

function Intro({ isMobile }) {
  return (
    <section className="scroll-section min-h-[100dvh] md:min-h-[150vh]">
      <div className="max-w-4xl mx-auto text-center px-4 md:px-6 py-8 md:py-0">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: false }} className="space-y-6 md:space-y-8">

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-neon-cyan font-mono text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em]">
            WELCOME TO THE FUTURE
          </motion.p>

          <motion.h1 initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="font-futuristic text-4xl sm:text-5xl md:text-8xl font-black text-white leading-tight">
            IJEBU-ODE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">2075</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-2">
            The ancient kingdom of Remo, reborn. Where the wisdom of the Oba meets the vision of Vida-Tech.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="grid grid-cols-3 gap-3 md:gap-6 max-w-md mx-auto mt-8 md:mt-12">
            {[
              { value: '5M+', label: 'Population' },
              { value: '100%', label: 'Smart Grid' },
              { value: 'AI', label: 'Governance' },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel rounded-lg p-3 md:p-4 touch-card">
                <div className="text-neon-cyan font-futuristic text-lg md:text-2xl font-bold">{stat.value}</div>
                <div className="text-gray-500 text-[10px] md:text-xs font-mono mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Mobile swipe indicator */}
          {isMobile && (
            <motion.div 
              className="flex flex-col items-center gap-1 mt-6"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-6 h-10 rounded-full border-2 border-neon-cyan/30 flex items-start justify-center p-1">
                <motion.div 
                  className="w-1.5 h-1.5 bg-neon-cyan rounded-full"
                  animate={{ y: [0, 16, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
              <span className="text-neon-cyan/50 text-[10px] font-mono">SWIPE UP</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default Intro
