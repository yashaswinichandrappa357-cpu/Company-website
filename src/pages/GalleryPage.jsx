import React from 'react';
import { motion } from 'framer-motion';
import Gallery from '../components/Gallery';

const GalleryPage = () => {
  return (
    <div>
      {/* Page Hero Header */}
      <section className="h-[40vh] bg-luxury-black flex items-end justify-center pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/gallery_1.png')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-luxury-black/50"></div>
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl text-luxury-white tracking-widest uppercase"
          >
            Gallery
          </motion.h1>
        </div>
      </section>

      <Gallery />
    </div>
  );
};

export default GalleryPage;
