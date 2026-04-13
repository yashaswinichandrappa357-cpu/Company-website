import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';

const images = [
  { id: 1,  src: '/images/gallery_1.png',  alt: 'The Golden Hour',     category: 'Campaign',     year: '2024' },
  { id: 2,  src: '/images/gallery_4.png',  alt: 'Noir Summer',         category: 'Campaign',     year: '2024' },
  { id: 3,  src: '/images/gallery_5.png',  alt: 'Silk & Shadow',       category: 'Editorial',    year: '2023' },
  { id: 4,  src: '/images/gallery_6.png',  alt: 'Golden Drape',        category: 'Campaign',     year: '2023' },
  { id: 5,  src: '/images/gallery_8.png',  alt: 'The Crimson Look',    category: 'Look Book',    year: '2024' },
  { id: 6,  src: '/images/gallery_10.png', alt: 'Forest Editorial',    category: 'Editorial',    year: '2023' },
  { id: 7,  src: '/images/gallery_17.jpg', alt: 'Feather & Lace',      category: 'Fashion Film', year: '2024' },
  { id: 8,  src: '/images/gallery_3.jpg',  alt: 'Lehenga Series',      category: 'Campaign',     year: '2024' },
  { id: 9,  src: '/images/hero1.png',      alt: 'Studio Portrait',     category: 'Editorial',    year: '2023' },
];

const categories = ['All', 'Campaign', 'Editorial', 'Look Book', 'Fashion Film'];

/* ── Lightbox ── */
const Lightbox = ({ img, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35 }}
    className="fixed inset-0 z-[9999] bg-luxury-black/95 flex items-center justify-center p-4 md:p-10"
    onClick={onClose}
  >
    <button
      className="absolute top-6 right-6 text-luxury-white/60 hover:text-luxury-gold transition-colors z-10"
      onClick={onClose}
    >
      <X size={28} strokeWidth={1.5} />
    </button>
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.94, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-h-[90vh] max-w-4xl w-full flex flex-col items-center"
      onClick={(e) => e.stopPropagation()}
    >
      <img src={img.src} alt={img.alt} className="max-h-[80vh] max-w-full object-contain rounded-sm shadow-2xl" />
      <div className="mt-5 text-center">
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold mb-1">
          {img.category} · {img.year}
        </p>
        <h3 className="font-serif text-xl md:text-2xl text-luxury-white">{img.alt}</h3>
      </div>
    </motion.div>
  </motion.div>
);

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeFilter === 'All'
    ? images
    : images.filter((img) => img.category === activeFilter);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-luxury-black w-full">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-14 gap-5"
        >
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-3">Portfolio</p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-luxury-white leading-tight">
              Selected Works
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-luxury-white border-b border-luxury-gold hover:text-luxury-gold transition-colors pb-1 shrink-0 self-start sm:self-end"
          >
            View All <ArrowUpRight size={13} />
          </Link>
        </motion.div>

        {/* ── Filter Pills ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8 md:mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-300 ${
                activeFilter === cat
                  ? 'border-luxury-gold text-luxury-black bg-luxury-gold'
                  : 'border-luxury-border text-luxury-grey hover:border-luxury-gold/50 hover:text-luxury-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* ── Masonry Grid (CSS columns) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-3 md:gap-4"
          >
            {filtered.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
                className="relative overflow-hidden group cursor-pointer mb-3 md:mb-4 break-inside-avoid"
                onClick={() => setLightbox(img)}
              >
                {/* Natural-size image — no fixed height, no cropping */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto block transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 border border-transparent group-hover:border-luxury-gold/30 transition-all duration-500 z-10" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-20 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-luxury-gold/80 mb-1 block">
                    {img.category} · {img.year}
                  </span>
                  <div className="flex items-end justify-between">
                    <h3 className="font-serif text-base md:text-xl text-luxury-white leading-tight">{img.alt}</h3>
                    <span className="text-luxury-gold ml-3 shrink-0">
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </span>
                  </div>
                </div>

                {/* Index number watermark */}
                <span className="absolute top-4 right-4 font-serif text-[10px] tracking-widest text-luxury-white/20 z-10 group-hover:opacity-0 transition-opacity duration-300">
                  {String(img.id).padStart(2, '0')}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24 text-luxury-grey font-sans text-sm tracking-widest uppercase">
            No works in this category yet.
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && <Lightbox img={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
