import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="bg-luxury-charcoal border-t border-luxury-border w-full">
      {/* Top block */}
      <div className="container mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-12 flex flex-col items-center text-center gap-8">
        {/* Logo */}
        <div className="h-20 w-20 md:h-24 md:w-24 rounded-full overflow-hidden border border-luxury-gold/20 shadow-2xl flex items-center justify-center bg-luxury-black">
          <img
            src="/images/logo.png"
            alt="Yashaswini Chandrappa"
            className="h-full w-full object-cover scale-[1.2]"
          />
        </div>

        {/* Brand name */}
        <div>
          <h2 className="font-serif text-2xl md:text-3xl text-luxury-white mb-2">Yashaswini Chandrappa</h2>
          <p className="font-sans text-luxury-gold/70 text-[10px] tracking-[0.4em] uppercase">
            Luxury Fashion &amp; Model Agency
          </p>
        </div>

        {/* Nav links — 2×2 on mobile, 1 row on desktop */}
        <nav className="grid grid-cols-2 sm:flex sm:flex-row gap-4 sm:gap-10 mt-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="font-sans text-xs tracking-[0.2em] uppercase text-luxury-grey hover:text-luxury-gold transition-colors duration-300 text-center sm:text-left"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Divider */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-border to-transparent"></div>
      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Social Icons */}
        <div className="flex items-center gap-5">
          <a href="#!" aria-label="Instagram" className="text-luxury-grey hover:text-luxury-gold transition-all duration-300 hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <a href="#!" aria-label="Facebook" className="text-luxury-grey hover:text-luxury-gold transition-all duration-300 hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="#!" aria-label="Twitter / X" className="text-luxury-grey hover:text-luxury-gold transition-all duration-300 hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </a>
          <a href="#!" aria-label="Pinterest" className="text-luxury-grey hover:text-luxury-gold transition-all duration-300 hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.15 1.22-5.15s-.31-.62-.31-1.54c0-1.45.84-2.53 1.88-2.53.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.48-.25 1.04.52 1.88 1.54 1.88 1.84 0 3.09-2.37 3.09-5.17 0-2.14-1.45-3.64-3.52-3.64-2.4 0-3.8 1.8-3.8 3.66 0 .72.28 1.5.62 1.92.07.08.08.16.06.24-.06.27-.2.85-.23.97-.04.16-.13.2-.3.12-1.11-.52-1.81-2.14-1.81-3.44 0-2.8 2.03-5.37 5.86-5.37 3.08 0 5.46 2.19 5.46 5.12 0 3.06-1.93 5.52-4.59 5.52-.9 0-1.74-.47-2.03-1.02l-.55 2.07c-.2.77-.74 1.73-1.1 2.32.83.26 1.7.4 2.61.4 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="font-sans text-luxury-grey/40 text-[10px] tracking-wider text-center sm:text-right">
          © {new Date().getFullYear()} Yashaswini Chandrappa. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
