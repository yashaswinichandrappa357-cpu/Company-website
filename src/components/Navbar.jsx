import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const MotionLink = motion(Link);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY < 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setVisible(false);
        setMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setMobileMenuOpen(false), 0);
    return () => clearTimeout(id);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: visible ? 0 : '-100%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
          scrolled ? 'glass py-3 md:py-4' : 'bg-transparent py-4 md:py-6'
        }`}
      >
        <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 flex justify-between items-center">
          {/* Logo — smaller on mobile */}
          <Link to="/" className="relative z-50 flex items-center group">
            <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-20 md:w-20 rounded-full overflow-hidden border border-luxury-gold/20 shadow-xl transition-all duration-500 group-hover:border-luxury-gold/40 flex items-center justify-center bg-luxury-black">
              <img
                src="/images/logo.png"
                alt="Yashaswini Chandrappa"
                className="h-full w-full object-cover scale-[1.2] transition-transform duration-700 group-hover:scale-125"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 lg:space-x-14">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-luxury-white/75 hover:text-luxury-gold font-sans text-xs tracking-[0.2em] uppercase relative group transition-colors duration-300"
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-[1px] bg-luxury-gold transition-all duration-500 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-luxury-white focus:outline-none z-50 relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-[1px] bg-luxury-white transition-all duration-400 ${mobileMenuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}></span>
            <span className={`block w-6 h-[1px] bg-luxury-white transition-all duration-400 ${mobileMenuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}></span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-luxury-black flex flex-col justify-center items-center"
          >
            <div className="flex flex-col space-y-6 text-center px-8">
              {navLinks.map((link, i) => (
                <MotionLink
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + (i * 0.1), duration: 0.5 }}
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-serif text-4xl sm:text-5xl tracking-wider transition-colors ${
                    location.pathname === link.path ? 'text-luxury-gold' : 'text-luxury-white hover:text-luxury-gold'
                  }`}
                >
                  {link.name}
                </MotionLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
