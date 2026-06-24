import React from 'react'
import { motion } from 'framer-motion'
import ImageGallery from '../components/ImageGallery'

function TechVision({ isMobile }) {
  const techImages = [
    { src: '/src/assets/1_Farmers_market_Ijebu_Ode_a_follow.png', caption: 'Farmers Market today — soon to become a smart trade hub' },
    { src: '/src/assets/3_Farmers_market_Ijebu_Ode_a_follow.png', caption: 'Sadedet Farmers Market — preserved in Vida-Tech digital archives' },
    { src: '/src/assets/9_Farmers_market_Ijebu_Ode_a_follow.png', caption: 'Bustling streets of Ijebu — the foundation of smart infrastructure' },
  ]

  const techCards = [
    { icon: '🧠', title: 'AI Governance', desc: 'Smart city management powered by Vida-Tech neural networks', color: 'text-neon-cyan', borderColor: 'from-neon-cyan' },
    { icon: '💰', title: 'Fintech Revolution', desc: 'Vida-Tech digital banking for all Remoland citizens', color: 'text-neon-pink', borderColor: 'from-neon-pink' },
    { icon: '🏥', title: 'HealthTech', desc: 'AI-driven telemedicine reaching every village in Ijebu', color: 'text-neon-purple', borderColor: 'from-neon-purple' },
    { icon: '🌱', title: 'AgriTech', desc: 'Smart farming preserving Ijebu agricultural heritage', color: 'text-neon-green', borderColor: 'from-neon-green' },
  ]

  return (
    <section className="scroll-section min-h-[100dvh] md:min-h-[150vh]">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-0">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="space-y-8 md:space-y-12">

          <div className="text-center space-y-3 md:space-y-4">
            <span className="text-neon-pink font-mono text-xs tracking-widest">AKARIGBO TECH DISTRICT</span>
            <h2 className="font-futuristic text-3xl md:text-5xl font-bold text-white">
              The <span className="text-neon-cyan">Ijebu</span> Revolution
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-2">
              What began as a traditional trading post has become a smart city — a 30-square-kilometer innovation ecosystem powered by Vida-Tech.
            </p>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-3xl mx-auto">
            <ImageGallery images={techImages} title="ARCHIVE: MARKET ORIGINS" isMobile={isMobile} />
          </motion.div>

          {/* Cards - horizontal scroll on mobile, grid on desktop */}
          <div className={`flex ${isMobile ? 'overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}`}>
            {techCards.map((card, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.15 }} 
                whileHover={!isMobile ? { scale: 1.02 } : {}}
                className={`glass-panel rounded-xl p-5 md:p-6 touch-card flex-shrink-0 ${isMobile ? 'w-[85vw] snap-center' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl md:text-3xl">{card.icon}</div>
                  <div>
                    <h3 className={`font-futuristic text-base md:text-lg font-bold ${card.color} mb-1 md:mb-2`}>{card.title}</h3>
                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
                <div className={`mt-3 md:mt-4 h-px w-full bg-gradient-to-r ${card.borderColor} to-transparent opacity-30`} />
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-panel rounded-xl p-4 md:p-6 flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-16">
            {[
              { value: '200+', label: 'Startups' },
              { value: '$10B', label: 'Vida-Tech Investment' },
              { value: '500K+', label: 'Tech Jobs' },
              { value: '#1', label: 'Smart City in Ogun' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-neon-cyan font-futuristic text-xl md:text-2xl font-bold">{stat.value}</div>
                <div className="text-gray-500 text-[10px] md:text-xs font-mono mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechVision
