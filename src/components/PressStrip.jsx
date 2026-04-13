import React from 'react';
import { motion } from 'framer-motion';

const publications = [
  'Vogue', "Harper's Bazaar", 'Elle', 'Marie Claire', 'GQ', 'Cosmopolitan', 'Vogue India', 'Femina', 'Grazia', 'L\'Officiel'
];

const PressStrip = () => {
  const doubled = [...publications, ...publications];
  return (
    <section className="py-16 md:py-24 bg-luxury-black border-t border-luxury-border overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-10 md:mb-14">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold/60 text-center"
        >
          As Seen In
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-luxury-black to-transparent z-10 pointer-events-none"></div>
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-luxury-black to-transparent z-10 pointer-events-none"></div>

        <motion.div
          className="flex items-center gap-12 md:gap-20 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((pub, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-12 md:gap-20 font-serif text-2xl sm:text-3xl md:text-4xl text-luxury-white/15 hover:text-luxury-white/60 transition-colors duration-500 cursor-default tracking-widest shrink-0 py-2"
            >
              {pub}
              <span className="text-luxury-gold/20 font-sans text-base">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PressStrip;
