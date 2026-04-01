import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function MilitaryHero() {
  const bg = (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img 
        alt="Newbuzz Fashions Elite Military Display" 
        className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply transition-transform duration-[20s] animate-slow-zoom" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEorSNy29feXXfkmdVCPl1PFtAIrHDo153jZIXaOHgeoA1fopssvw03J6O5szW0-AThzWfTDyzCfKi-0IUTQ70x9_LDrfOjwWwioCtICaDl6xUAbTUfFBEBpqn8Dm8R6T6cOFBhs_dcJ8xIopK6FnGwEoNp7jb9-yKSJCv_jJfUEX-uorF9equvfBUzDxy1eriRlnpRuXFRQvkm2RhGX2sB5WCrzwoBDazd0kQiQAv-04kO9mmpSq3MZlhG2JLpLOZ85hprELtyH7N" 
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
        Inquire Now
      </button>
    </div>
  );

  return (
    <SharedHero 
      label="Division: Elite Procurement"
      titleLine1="Precision"
      titleLine2="Engineered"
      italicLine2
      description="Where avant-garde tailoring meets tactical resilience. The Newbuzz Fashions Military Collection represents the pinnacle of human protection and professional authority."
      buttons={buttons}
      bottomLabel="Tactical • Ballistic • Precision Engineering"
      background={bg}
    />
  );
}
