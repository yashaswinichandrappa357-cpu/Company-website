import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const SplashScreen = ({ finishLoading }) => {
  useEffect(() => {
    // Show splash screen for 3 seconds total
    const timer = setTimeout(() => {
      finishLoading();
    }, 3000);
    return () => clearTimeout(timer);
  }, [finishLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-luxury-black flex justify-center items-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <motion.img
        src="/images/animation.png"
        alt="Introduction"
        className="w-full h-full object-cover"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ 
          opacity: { duration: 1.2, ease: "easeInOut" },
          scale: { duration: 3, ease: "linear" } 
        }}
      />
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
    </motion.div>
  );
};

export default SplashScreen;
