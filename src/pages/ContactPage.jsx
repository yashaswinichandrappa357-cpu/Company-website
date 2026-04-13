import React from 'react';
import { motion } from 'framer-motion';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';

const ContactPage = () => {
  return (
    <div>
      {/* Page Hero Header */}
      <section className="h-[40vh] bg-luxury-black flex items-end justify-center pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-charcoal to-luxury-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08),transparent_70%)]"></div>
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl text-luxury-white tracking-widest uppercase"
          >
            Contact
          </motion.h1>
        </div>
      </section>

      <Contact />
      <FAQ />
    </div>
  );
};

export default ContactPage;
