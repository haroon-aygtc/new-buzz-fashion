import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function HeritageHero() {
  const bg = (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img 
        alt="Bespoke Cinematic close-up of an antique 1924 Newbuzz heritage loom with gold and silk threads" 
        className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply transition-transform duration-[20s] animate-slow-zoom" 
        src="/heritage_bespoke_hero.png" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-700 shadow-2xl rounded-sm">
        Explore the Archive
      </button>
    </div>
  );

  return (
    <SharedHero 
      label="Established 1924"
      titleLine1="Our"
      titleLine2="Heritage"
      italicLine2
      description="A Century of Artisanal Excellence and Unwavering Commitment to the Craft. Every stitch since 1924 has been a testament to that original oath: to never sacrifice the soul of the craft for the speed of the machine."
      buttons={buttons}
      bottomLabel="Artisanal • Heritage • Excellence"
      background={bg}
    />
  );
}
