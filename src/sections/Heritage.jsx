import React from 'react'
import { motion } from 'framer-motion'
import ImageGallery from '../components/ImageGallery'

function Heritage({ isMobile }) {
  const heritageImages = [
    { src: '/src/assets/2_File_Oba_palace_Ijebu_ode6_jpg_Wikimedia.png', caption: 'The Oba Palace gates — where tradition meets tomorrow' },
    { src: '/src/assets/6_Ijebu_Ode_in_Ogun_State_Nigeria_Ask.png', caption: 'Ijebu-Ode Central Mosque — a symbol of unity and faith' },
    { src: '/src/assets/5_File_Wall_of_Oba_Palace_ijebu_ode.png', caption: 'Palace walls adorned with golden history and heritage' },
    { src: '/src/assets/7_File_Obas_gate_palace_Ijebu_ode_jpg.png', caption: 'Aafin Akarigbo — the royal gateway to Remoland' },
  ]

  return (
    <section className="scroll-section min-h-[100dvh] md:min-h-[150vh]">
      <div className="max-w-6xl mx-auto px-4 md:px-6 w-full py-8 md:py-0">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Text content - always first on mobile */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: false }} className="space-y-4 md:space-y-6 order-1">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 md:w-20 bg-gradient-to-r from-neon-cyan to-transparent" />
              <span className="text-neon-cyan font-mono text-xs tracking-widest">THE HERITAGE</span>
            </div>

            <h2 className="font-futuristic text-3xl md:text-5xl font-bold text-white">
              Roots of <span className="text-neon-pink">Remoland</span>
            </h2>

            <p className="text-gray-400 leading-relaxed text-sm md:text-lg">
              For centuries, Ijebu-Ode has been the heartbeat of the Remo people. The Oba palace, the bustling markets, and the ancient streets have witnessed the rise of a kingdom. In 2075, these sacred grounds are preserved through Vida-Tech holographic archives and AI-guided cultural tours.
            </p>

            <div className="space-y-3 md:space-y-4 mt-4 md:mt-8">
              {[
                'Smart preservation of the Oba Palace with AR overlays',
                'Digital marketplace tracing lineage back 500 years',
                'Bioluminescent streets honoring traditional patterns',
                'Vida-Tech cultural AI teaching Remo language to youth',
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-neon-cyan rounded-full flex-shrink-0" />
                  <span className="text-gray-300 text-xs md:text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Gallery - second on mobile */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="order-2">
            <ImageGallery images={heritageImages} title="ARCHIVE: IJEBU HERITAGE" isMobile={isMobile} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Heritage
