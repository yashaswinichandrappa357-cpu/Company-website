import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Discovery & Vision', desc: 'We align with your brand ethos, capturing your aesthetic and translating it into a refined creative direction.' },
  { num: '02', title: 'Curated Strategy', desc: 'Our team develops comprehensive moodboards, selects top-tier talent, and engineers the visual narrative.' },
  { num: '03', title: 'Flawless Execution', desc: 'From production to final delivery, we execute the vision with uncompromising attention to detail and luxury standards.' }
];

const HowWeWork = () => {
  return (
    <section className="py-24 md:py-40 bg-luxury-dark w-full border-t border-luxury-border">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-4">Our Process</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-white">
            How We Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
              className="flex flex-col border-t-2 border-luxury-gold/50 pt-8 relative group"
            >
              {/* Animated top line on hover */}
              <span className="absolute top-[-2px] left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-700 group-hover:w-full"></span>
              <span className="font-serif text-5xl md:text-6xl text-luxury-gold/25 group-hover:text-luxury-gold transition-colors duration-500 mb-6 block font-bold">
                {step.num}
              </span>
              <h3 className="font-serif text-2xl text-luxury-white mb-4">{step.title}</h3>
              <p className="font-sans text-luxury-grey text-sm tracking-wide leading-relaxed font-light">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
