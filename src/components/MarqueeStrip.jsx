import React from 'react';
import { motion } from 'framer-motion';

const text1 = ['Creative Direction', 'Editorial Styling', 'Talent Management', 'Luxury Branding', 'Campaign Strategy', 'Visual Storytelling'];
const text2 = ['Fashion Photography', 'Set Design', 'Brand Identity', 'Model Curation', 'Art Direction', 'Global Campaigns'];

const MarqueeTrack = ({ items, direction = 1, speed = 35 }) => {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden w-full">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-4">
            <span className={`font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight ${
              i % 3 === 0 ? 'text-luxury-white' : 'text-luxury-white/20'
            }`}>
              {item}
            </span>
            <span className="text-luxury-gold text-2xl md:text-4xl font-light">×</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const MarqueeStrip = () => {
  return (
    <section className="py-16 md:py-20 bg-luxury-charcoal overflow-hidden border-t border-b border-luxury-border">
      <div className="flex flex-col gap-5">
        <MarqueeTrack items={text1} direction={1} speed={40} />
        <MarqueeTrack items={text2} direction={-1} speed={35} />
      </div>
    </section>
  );
};

export default MarqueeStrip;
