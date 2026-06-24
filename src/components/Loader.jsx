import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function Loader() {
  const [progress, setProgress] = useState(0)
  const [bootText, setBootText] = useState('')
  const bootMessages = [
    'INITIALIZING NEURAL LINK...',
    'CONNECTING TO IJEBU GRID...',
    'LOADING VIDA-TECH PROTOCOLS...',
    'RENDERING HERITAGE DATA...',
    'CALIBRATING SENSORS...',
    'SYSTEM READY',
  ]

  useEffect(() => {
    let currentProgress = 0
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15
      if (currentProgress >= 100) { currentProgress = 100; clearInterval(interval) }
      setProgress(Math.min(currentProgress, 100))
    }, 200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const messageIndex = Math.min(Math.floor(progress / (100 / bootMessages.length)), bootMessages.length - 1)
    setBootText(bootMessages[messageIndex])
  }, [progress])

  return (
    <div className="fixed inset-0 bg-dark-bg z-[100] flex flex-col items-center justify-center">
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-8">
        <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
          <div className="w-24 h-24 rounded-full neon-border flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-neon-cyan/20 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-neon-cyan animate-pulse-glow" />
            </div>
          </div>
          <motion.div className="absolute inset-0 rounded-full border border-neon-cyan/30" animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} style={{ padding: '4px' }}>
            <div className="w-2 h-2 bg-neon-cyan rounded-full -mt-1 ml-1/2" />
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
          <h1 className="font-futuristic text-3xl font-bold text-white mb-2 tracking-wider">IJEBU-ODE <span className="text-neon-cyan">2075</span></h1>
          <p className="text-gray-500 text-sm font-mono tracking-widest">POWERED BY VIDA-TECH</p>
        </motion.div>
        <div className="w-64">
          <div className="flex justify-between text-xs font-mono text-neon-cyan mb-2">
            <span>{bootText}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>
        <div className="flex gap-4 text-xs font-mono text-gray-600">
          <span>v2.0.75</span><span>|</span><span>BUILD 2075</span><span>|</span><span>VIDA-TECH</span>
        </div>
      </div>
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-neon-cyan/30" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-neon-cyan/30" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-neon-cyan/30" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-neon-cyan/30" />
    </div>
  )
}

export default Loader
