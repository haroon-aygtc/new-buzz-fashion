import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function ReadymadeHero() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <img 
        alt="Luxury tailoring close-up" 
        className="w-full h-full object-cover scale-105" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmzAyh3kOqidrbpWLUZY-kR7qRKVIN3-HSTmxcFB5VILbnfeNQDJXug6Bm6anPbX_0oFbwgKeJBVKRJQocdbsb6DxNLKbu1D5qfGzCSk2L160xtVAKstQZH2UISgkfpR0SLuWm4VilvkVtQIwXATWJeE4Nx5J2q2ToVgl88ez9_EGexV_hZPjfIW1soosqR-4A_avy4_iaDujPxvdqdpFscE30BFBf-8IKlw_WVSKiyz9Puh5m2zGjMOYUDgUWhu4SfjVT-1rux4PB" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
        Explore Archive
      </button>
      <button className="text-primary border-b border-primary/30 pb-1 font-label text-xs uppercase tracking-[0.3em] hover:border-primary transition-all">
        View Process
      </button>
    </div>
  );

  return (
    <SharedHero 
      label="Newbuzz Fashions | Readymade"
      titleLine1="The Readymade"
      titleLine2="Collections"
      italicLine2
      description="Discover the intersection of artisanal mastery and global supply chain innovation. Each Newbuzz Fashions garment is a testament to our commitment to precision."
      buttons={buttons}
      bottomLabel="Artisanal • Modern • Precision"
      background={bg}
    />
  );
}
