import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  { quote: "Working with Yashaswini was an absolute revelation. Her styling brought an authentic yet incredibly modern luxury aesthetic to our label.", author: "Aditi Gowda" },
  { quote: "The level of editorial precision and creative direction she brings is unmatched. She completely elevated our brand's visual storytelling.", author: "Meera Rajput" },
  { quote: "A masterful eye for high-fashion styling. Yashaswini's curation seamlessly blends timeless Indian grace with contemporary global design.", author: "Priyanka Sen" },
  { quote: "Her design direction is detailed and visionary. Every shoot is styled to absolute perfection, capturing true high-end elegance.", author: "Devika Nair" },
  { quote: "From campaign concepts to styling execution, Yashaswini delivers pure sophistication. She is our go-to force for luxury collection launches.", author: "Sneha Gowda" }
];

const Testimonials = () => {
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 md:py-36 bg-luxury-black w-full overflow-hidden">
      <div className="flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-12 md:mb-20 text-center px-6"
        >
          Client Voices &amp; Collaborations
        </motion.p>

        <div className="relative w-full overflow-hidden group">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-luxury-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-luxury-black to-transparent z-10 pointer-events-none"></div>

          <motion.div
            className="flex gap-5 md:gap-8 whitespace-nowrap"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {duplicatedTestimonials.map((test, index) => (
              <div
                key={index}
                className="bg-luxury-charcoal border border-luxury-border hover:border-luxury-gold/40 p-7 md:p-10 w-[280px] sm:w-[350px] md:w-[420px] inline-flex flex-col justify-between transition-all duration-500 whitespace-normal shrink-0 group/card"
              >
                {/* Quote mark */}
                <span className="font-serif text-4xl text-luxury-gold/20 leading-none mb-4 block group-hover/card:text-luxury-gold/40 transition-colors duration-500">"</span>
                <p className="font-serif text-base md:text-lg text-luxury-white/80 leading-relaxed italic mb-8 flex-1">
                  {test.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-luxury-gold/50"></div>
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-luxury-gold/80">
                    {test.author}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
