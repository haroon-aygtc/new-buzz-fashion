import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function CollectionsHeroSection() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <img 
        alt="Luxurious flowing silk fabrics" 
        className="w-full h-full object-cover scale-105 opacity-30" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF3MYGGA7eKMVoB1o13_K9B5-u1RCNRSe3kt1dmiEDjAPE1L-_UX7eThdEPjHr7NC_Ogm5_mKcDnu_CF6wpC3Ln0JCxgKMczIf6l1pGQjWTZJyZ1czX_ebaNfRO9IzYNME72t4xG71vUwlVpsbNP4u1fzPPFnoK-vnqXYnuwIMjv3KhREOldxHhMWvDyEEcaEetbfta5uR5yI2rLITEtL4GlunFErTnb59OiPx8U28tG_aniJtIhBqhJJ6jWBmJbjJK6lIc-2mPWV1"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
    </div>
  );

  const buttons = (
    <button className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold rounded-sm hover:-translate-y-1 hover:shadow-2xl transition-all duration-500">
      Explore The Archive
    </button>
  );

  return (
    <SharedHero 
      label="Curated Excellence"
      titleLine1="The"
      titleLine2="Collections"
      description="Discover a gallery of masterpieces representing the pinnacle of fashion engineering and textile sourcing."
      buttons={buttons}
      bottomLabel="The Archive"
      background={bg}
    />
  );
}
