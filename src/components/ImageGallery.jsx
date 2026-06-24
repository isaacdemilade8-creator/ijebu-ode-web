import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function ImageGallery({ images, title, isMobile }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)

  const minSwipeDistance = 50

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe) {
      setActiveIndex((prev) => (prev + 1) % images.length)
    } else if (isRightSwipe) {
      setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
    }
  }

  const goNext = () => setActiveIndex((prev) => (prev + 1) % images.length)
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)

  return (
    <div className="relative">
      <div className="flex items-center gap-3 mb-3 md:mb-4">
        <div className="w-6 md:w-8 h-px bg-neon-cyan" />
        <span className="text-neon-cyan font-mono text-[10px] md:text-xs tracking-widest">{title}</span>
      </div>

      {/* Main image display with touch support */}
      <div 
        className="relative rounded-xl overflow-hidden touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex].src}
            alt={images[activeIndex].caption}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full h-48 sm:h-56 md:h-80 object-cover"
            draggable={false}
          />
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 via-transparent to-neon-pink/10 mix-blend-overlay" />

        {/* Corner brackets */}
        <div className="absolute top-2 left-2 w-4 md:w-6 h-4 md:h-6 border-l-2 border-t-2 border-neon-cyan/50" />
        <div className="absolute top-2 right-2 w-4 md:w-6 h-4 md:h-6 border-r-2 border-t-2 border-neon-cyan/50" />
        <div className="absolute bottom-2 left-2 w-4 md:w-6 h-4 md:h-6 border-l-2 border-b-2 border-neon-cyan/50" />
        <div className="absolute bottom-2 right-2 w-4 md:w-6 h-4 md:h-6 border-r-2 border-b-2 border-neon-cyan/50" />

        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
          <motion.p key={activeIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-white text-xs md:text-sm font-mono">
            <span className="text-neon-cyan">&gt;</span> {images[activeIndex].caption}
          </motion.p>
          <p className="text-gray-500 text-[10px] md:text-xs font-mono mt-1">
            IMG_{String(activeIndex + 1).padStart(3, '0')} // IJEBU_ARCHIVE_2075
          </p>
        </div>

        {/* Navigation arrows - hidden on mobile, visible on desktop */}
        {!isMobile && (
          <>
            <button onClick={goPrev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass-panel flex items-center justify-center hover:bg-neon-cyan/20 transition-colors">
              <ChevronLeft className="w-4 h-4 text-neon-cyan" />
            </button>
            <button onClick={goNext} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass-panel flex items-center justify-center hover:bg-neon-cyan/20 transition-colors">
              <ChevronRight className="w-4 h-4 text-neon-cyan" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail dots */}
      <div className="flex gap-2 mt-3 justify-center">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
              i === activeIndex 
                ? 'bg-neon-cyan w-5 md:w-6 shadow-[0_0_10px_#00f0ff]' 
                : 'bg-gray-600 hover:bg-gray-400 w-1.5 md:w-2'
            }`}
          />
        ))}
      </div>

      {/* Swipe hint on mobile */}
      {isMobile && (
        <p className="text-center text-gray-500 text-[10px] font-mono mt-2">Swipe to browse</p>
      )}
    </div>
  )
}

export default ImageGallery
