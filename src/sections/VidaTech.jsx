import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

function VidaTech({ isMobile }) {
  const contributions = [
    { area: 'Smart Governance', impact: 'AI-powered city management reducing bureaucracy by 80%', icon: '🏛️' },
    { area: 'Digital Health', impact: 'Telemedicine reaching 100% of Remoland citizens', icon: '🏥' },
    { area: 'Fintech Inclusion', impact: 'Digital banking for every market trader and farmer', icon: '💳' },
    { area: 'Education AI', impact: 'Personalized learning for 200,000 Ijebu students', icon: '🎓' },
    { area: 'Green Energy', impact: 'Solar smart grid powering the entire city', icon: '☀️' },
    { area: 'AgriTech', impact: 'Smart farming boosting crop yields by 300%', icon: '🌾' },
  ]

  return (
    <section className="scroll-section min-h-[100dvh] md:min-h-[150vh]">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-0">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="space-y-8 md:space-y-12">

          <div className="text-center space-y-3 md:space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-vida-blue/20 border border-vida-blue/50">
              <span className="w-2 h-2 bg-vida-glow rounded-full animate-pulse-glow" />
              <span className="text-vida-glow font-mono text-[10px] md:text-xs tracking-widest">POWERED BY VIDA-TECH</span>
            </div>
            <h2 className="font-futuristic text-3xl md:text-5xl font-bold text-white">
              Building the <span className="text-vida-blue">Future</span> Together
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-2">
              Vida-Tech is not just a company — it is the architect of Ijebu-Ode's transformation. From the Oba's palace to the farmers market, Vida-Tech's innovations touch every life.
            </p>
          </div>

          {/* Contribution cards - 2 columns on mobile, 2 on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {contributions.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1 }} 
                className="glass-panel rounded-xl p-4 md:p-5 hover:border-vida-blue/50 transition-colors touch-card"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="text-xl md:text-2xl">{item.icon}</div>
                  <div>
                    <h3 className="font-futuristic text-vida-glow font-bold text-sm md:text-base mb-1">{item.area}</h3>
                    <p className="text-gray-400 text-xs md:text-sm">{item.impact}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-center glass-panel rounded-xl p-6 md:p-8 border-vida-blue/30">
            <h3 className="font-futuristic text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">Visit Vida-Tech</h3>
            <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">
              Discover how Vida-Tech is transforming not just Ijebu-Ode, but all of Africa.
            </p>
            <a 
              href="https://vida-tech.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-vida-blue/20 border border-vida-blue rounded-xl text-vida-glow font-mono text-xs md:text-sm hover:bg-vida-blue/30 transition-all group touch-card"
            >
              <span>EXPLORE VIDA-TECH</span>
              <ExternalLink className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <div className="text-center pb-4">
            <p className="text-gray-600 text-[10px] md:text-xs font-mono">
              Ijebu-Ode 2075 — A Vida-Tech Vision • <a href="https://vida-tech.vercel.app/" className="text-vida-glow hover:underline">vida-tech.vercel.app</a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default VidaTech
