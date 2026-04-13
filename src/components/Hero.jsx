import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-black">
      {/* Background Image with Cinematic Zoom */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
          src="/images/hero1.png"
          alt="Luxury Fashion Model"
          className="absolute inset-0 w-full h-full object-cover object-top transform"
        />
        {/* Gradient overlays for legibility */}
        <div className="absolute inset-0 bg-luxury-black/40 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/10 to-luxury-black/50 z-10 pointer-events-none"></div>
      </div>

      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6 font-sans text-luxury-gold text-sm tracking-[0.3em] uppercase"
        >
          Luxury Fashion &amp; Model Agency
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-luxury-white mb-6 uppercase tracking-widest leading-tight px-2"
        >
          Yashaswini <br className="hidden sm:block" /> Chandrappa
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-serif italic text-luxury-grey text-xl md:text-2xl mb-12"
        >
          Where Elegance Meets Identity
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Link
            to="/gallery"
            className="inline-block border border-luxury-white/60 px-10 py-4 font-sans text-xs tracking-[0.2em] uppercase text-luxury-white hover:bg-luxury-gold hover:text-luxury-black hover:border-luxury-gold transition-all duration-500 ease-out"
          >
            Explore Gallery
          </Link>
        </motion.div>
      </div>

      {/* Animated Chevron Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10 gap-1"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-luxury-gold/60 mt-1"
        >
          <ChevronDown size={22} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
