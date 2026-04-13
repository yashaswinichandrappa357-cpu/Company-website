import React from 'react';
import { motion } from 'framer-motion';

const OurVision = () => {
  return (
    <section className="py-24 md:py-40 bg-luxury-black w-full relative overflow-hidden">
      {/* Ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[40vw] rounded-full bg-luxury-gold/4 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-sans text-xs tracking-[0.4em] uppercase text-luxury-gold mb-10 md:mb-16 block text-center"
          >
            Our Vision
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-luxury-white leading-[1.15] text-center text-balance"
          >
            "To transcend conventional aesthetics — transforming raw ideas into{' '}
            <span className="italic text-luxury-gold">timeless editorial narratives</span>{' '}
            that echo across the global luxury landscape."
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 md:mt-20 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/40 to-transparent origin-center"
          />
        </div>
      </div>
    </section>
  );
};

export default OurVision;
