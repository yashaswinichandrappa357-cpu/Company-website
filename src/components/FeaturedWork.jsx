import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const campaigns = [
  {
    id: '001',
    image: '/images/gallery_1.png',
    category: 'Editorial Campaign',
    title: 'The Golden Hour',
  },
  {
    id: '002',
    image: '/images/gallery_4.png',
    category: 'Brand Identity',
    title: 'Noir Summer',
  },
  {
    id: '003',
    image: '/images/gallery_5.png',
    category: 'Fashion Film',
    title: 'Silk & Shadow',
  },
];

const CampaignCard = ({ campaign, index, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
    className={`relative overflow-hidden group cursor-pointer ${className}`}
  >
    <img
      src={campaign.image}
      alt={campaign.title}
      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
    />
    {/* Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/85 via-luxury-black/10 to-transparent" />
    {/* Hover border */}
    <div className="absolute inset-0 border border-transparent group-hover:border-luxury-gold/30 transition-all duration-500 z-10" />
    {/* Content */}
    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 z-20">
      <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold/70 block mb-1.5">
        {campaign.id}
      </span>
      <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-luxury-gold mb-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        {campaign.category}
      </p>
      <div className="flex items-end justify-between">
        <h3 className="font-serif text-xl md:text-2xl lg:text-3xl text-luxury-white leading-tight">
          {campaign.title}
        </h3>
        <span className="w-8 h-8 rounded-full flex items-center justify-center bg-luxury-gold/0 group-hover:bg-luxury-gold transition-all duration-500 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ml-3 shrink-0">
          <ArrowUpRight size={16} className="text-luxury-white" />
        </span>
      </div>
    </div>
  </motion.div>
);

const FeaturedWork = () => {
  return (
    <section className="py-20 md:py-32 bg-luxury-black w-full">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-12"
        >
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-luxury-gold mb-3">Selected Campaigns</p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-luxury-white leading-none">
              Featured <span className="italic text-luxury-gold">Work</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-luxury-white border-b border-luxury-gold pb-1 hover:text-luxury-gold transition-colors duration-300 shrink-0 self-start sm:self-end"
          >
            View All <ArrowUpRight size={13} />
          </Link>
        </motion.div>

        {/* ——— BENTO GRID ——— */}

        {/* Mobile: 1 portrait card, then 2 side-by-side */}
        <div className="flex flex-col gap-3 sm:hidden">
          <CampaignCard campaign={campaigns[0]} index={0} className="aspect-[4/5]" />
          <div className="grid grid-cols-2 gap-3">
            <CampaignCard campaign={campaigns[1]} index={1} className="aspect-[4/5]" />
            <CampaignCard campaign={campaigns[2]} index={2} className="aspect-[4/5]" />
          </div>
        </div>

        {/* Tablet: 3 equal columns side by side */}
        <div className="hidden sm:grid lg:hidden grid-cols-3 gap-4 h-[420px]">
          <CampaignCard campaign={campaigns[0]} index={0} className="col-span-1 h-full" />
          <CampaignCard campaign={campaigns[1]} index={1} className="col-span-1 h-full" />
          <CampaignCard campaign={campaigns[2]} index={2} className="col-span-1 h-full" />
        </div>

        {/* Desktop: classic bento — large left + 2 stacked right */}
        <div className="hidden lg:grid grid-cols-[1.6fr_1fr] gap-4 h-[680px]">
          {/* Large left card — full height */}
          <CampaignCard campaign={campaigns[0]} index={0} className="h-full" />

          {/* Right column — 2 stacked cards each taking 50% */}
          <div className="grid grid-rows-2 gap-4 h-full">
            <CampaignCard campaign={campaigns[1]} index={1} className="h-full" />
            <CampaignCard campaign={campaigns[2]} index={2} className="h-full" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;
