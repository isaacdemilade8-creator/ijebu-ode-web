import React, { useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import Scene from './components/Scene'
import UIOverlay from './components/UIOverlay'
import Loader from './components/Loader'
import BackgroundCarousel from './components/BackgroundCarousel'
import Intro from './sections/Intro'
import Heritage from './sections/Heritage'
import TechVision from './sections/TechVision'
import VidaTech from './sections/VidaTech'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [showUI, setShowUI] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
      setTimeout(() => setShowUI(true), 1000)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    const sections = document.querySelectorAll('.scroll-section')
    const triggers = []
    sections.forEach((section, index) => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCurrentSection(index),
        onEnterBack: () => setCurrentSection(index),
      })
      triggers.push(trigger)
    })
    return () => { triggers.forEach(t => t.kill()) }
  }, [isLoaded])

  return (
    <div className="relative w-full">
      {!isLoaded && <Loader />}

      {/* Background carousel - always behind */}
      <BackgroundCarousel />

      {/* 3D Canvas - full height on desktop, 50vh on mobile */}
      <div className={`fixed inset-0 z-[1] ${isMobile ? 'h-[50vh]' : 'h-screen'}`}>
        <Canvas
          camera={{ position: [0, 8, 20], fov: isMobile ? 75 : 60, near: 0.1, far: 1000 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false, depth: true }}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          onCreated={({ gl }) => { gl.setClearColor('#000000', 0) }}
        >
          <Suspense fallback={null}>
            <ScrollControls pages={isMobile ? 6 : 4} damping={0.15} distance={1}>
              <Scene currentSection={currentSection} isMobile={isMobile} />
            </ScrollControls>
          </Suspense>
        </Canvas>
      </div>

      {/* Spacer for mobile to push content below canvas */}
      {isMobile && <div className="h-[50vh]" />}

      {/* HTML Overlay Content */}
      {isLoaded && (
        <main className="relative z-10">
          <Intro isMobile={isMobile} />
          <Heritage isMobile={isMobile} />
          <TechVision isMobile={isMobile} />
          <VidaTech isMobile={isMobile} />
        </main>
      )}

      {showUI && <UIOverlay currentSection={currentSection} isMobile={isMobile} />}
    </div>
  )
}

export default App
