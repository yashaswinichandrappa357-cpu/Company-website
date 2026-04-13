import React from 'react';
import Hero from '../components/Hero';
import MarqueeStrip from '../components/MarqueeStrip';
import FeaturedWork from '../components/FeaturedWork';
import PressStrip from '../components/PressStrip';
import HowWeWork from '../components/HowWeWork';
import Testimonials from '../components/Testimonials';
import OurVision from '../components/OurVision';

const Home = () => {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturedWork />
      <PressStrip />
      <HowWeWork />
      <Testimonials />
      <OurVision />
    </>
  );
};

export default Home;
