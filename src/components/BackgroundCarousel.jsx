import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function BackgroundCarousel() {
  const images = [
    '/src/assets/2_File_Oba_palace_Ijebu_ode6_jpg_Wikimedia.png',
    '/src/assets/6_Ijebu_Ode_in_Ogun_State_Nigeria_Ask.png',
    '/src/assets/5_File_Wall_of_Oba_Palace_ijebu_ode.png',
    '/src/assets/1_Farmers_market_Ijebu_Ode_a_follow.png',
    '/src/assets/7_File_Obas_gate_palace_Ijebu_ode_jpg.png',
    '/src/assets/9_Farmers_market_Ijebu_Ode_a_follow.png',
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="fixed inset-0 z-0">
      {/* Image carousel */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt="Ijebu-Ode heritage"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Dark overlay layers */}
      <div className="absolute inset-0 bg-dark-bg/80 md:bg-dark-bg/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/95 via-transparent to-dark-bg/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/70 via-transparent to-dark-bg/70" />

      {/* Vignette */}
      <div 
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(10,10,15,0.85) 100%)' }}
      />

      {/* Noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <motion.div
          className="w-full h-[2px] bg-neon-cyan/30"
          animate={{ top: ['-2%', '102%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute' }}
        />
      </div>

      {/* Corner brackets - smaller on mobile */}
      <div className="absolute top-4 md:top-8 left-4 md:left-8 w-10 md:w-16 h-10 md:h-16 border-l-2 border-t-2 border-neon-cyan/20" />
      <div className="absolute top-4 md:top-8 right-4 md:right-8 w-10 md:w-16 h-10 md:h-16 border-r-2 border-t-2 border-neon-cyan/20" />
      <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 w-10 md:w-16 h-10 md:h-16 border-l-2 border-b-2 border-neon-cyan/20" />
      <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 w-10 md:w-16 h-10 md:h-16 border-r-2 border-b-2 border-neon-cyan/20" />

      {/* Progress dots - smaller on mobile */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === currentIndex 
                ? 'bg-neon-cyan w-4 md:w-8 shadow-[0_0_10px_#00f0ff]' 
                : 'w-1 md:w-2 bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Archive label */}
      <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 text-right">
        <p className="text-gray-500 text-[10px] md:text-xs font-mono tracking-wider">
          HERITAGE_{String(currentIndex + 1).padStart(2, '0')}
        </p>
      </div>
    </div>
  )
}

export default BackgroundCarousel
