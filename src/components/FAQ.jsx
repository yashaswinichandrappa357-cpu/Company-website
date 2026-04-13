import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { q: "Do you accept international clients?", a: "Yes, our agency operates globally, curating campaigns in Paris, Milan, New York, and beyond. We maintain a worldly presence for our talent and brands." },
  { q: "How can I book a consultation?", a: "Please submit an inquiry through our contact form. Our management team selectively reviews potential collaborations to ensure alignment with our luxury ethos." },
  { q: "What services do you provide?", a: "We offer comprehensive creative direction, editorial styling, talent management, set design, and luxury brand strategy." }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 md:py-32 bg-luxury-black w-full border-t border-luxury-gold/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-white mb-4">Common Inquiries</h2>
            <p className="font-sans text-luxury-gold text-xs tracking-widest uppercase">Everything you need to know</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-luxury-gold/10"
                >
                  <button 
                    onClick={() => setActiveIndex(isActive ? null : index)}
                    className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="font-sans text-sm md:text-base text-luxury-white group-hover:text-luxury-gold transition-colors">
                      {faq.q}
                    </span>
                    <span className="text-luxury-gold text-2xl font-light ml-4 transition-transform duration-300 transform">
                      {isActive ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 font-sans text-sm text-luxury-white/70 leading-relaxed font-light">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
