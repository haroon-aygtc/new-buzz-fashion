import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function ProtectiveHero() {
  const bg = (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img 
        alt="Newbuzz Fashions Advanced protective wear" 
        className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply transition-transform duration-[20s] animate-slow-zoom" 
        src="/images/protective-hero.png" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
        Consult an Atelier
      </button>
    </div>
  );

  return (
    <SharedHero 
      label="Newbuzz Fashions | Specialized Engineering"
      titleLine1="The Architecture"
      titleLine2="of Resilience"
      italicLine2
      description="Beyond mere protection—we engineer resilience. Our specialized protective wear defines the intersection of high-risk functionality and elite apparel tailoring."
      buttons={buttons}
      bottomLabel="Flame Retardant • ESD Neutral • Certified"
      background={bg}
    />
  );
}
