import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const stats = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '200+', label: 'Campaigns Directed' },
  { value: '50+', label: 'Luxury Brands' },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-40 bg-luxury-charcoal w-full relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-1/2"
          >
            <div className="relative overflow-hidden w-full aspect-[3/4] shadow-2xl">
              <img
                src="/images/yc_about_us.png"
                alt="Behind the scenes fashion"
                className="w-full h-full object-cover transition-all duration-1000"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="w-full md:w-1/2 flex flex-col justify-center"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-6">
              The Founders
            </p>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-white mb-10 leading-tight">
              Visionaries of <br className="hidden md:block" />
              <span className="italic text-luxury-gold">Modern Elegance</span>
            </h2>

            <div className="font-sans space-y-6 text-luxury-grey text-sm md:text-base leading-relaxed tracking-wide font-light max-w-lg">
              <p>
                Founded by industry veterans with an uncompromising eye for aesthetics, Yashaswini Chandrappa represents the pinnacle of luxury fashion direction. Our founders bring decades of combined experience from Paris, Milan, and New York.
              </p>
              <p>
                They have curated distinctive identities for avant-garde brands and established fashion houses worldwide, bridging the gap between raw editorial vision and high-end commercial elegance.
              </p>
            </div>

            {/* Stats Row */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-luxury-border pt-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col"
                >
                  <span className="font-serif text-3xl md:text-4xl text-luxury-gold mb-1">{stat.value}</span>
                  <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-luxury-grey">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <Link to="/contact" className="inline-flex items-center gap-4 relative group text-luxury-white hover:text-luxury-gold font-sans text-xs tracking-widest uppercase pb-2 transition-colors duration-300">
                Get in Touch
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-border"></span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-500 group-hover:w-full"></span>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
