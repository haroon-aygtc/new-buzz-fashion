import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface TierCardProps {
  id: string;
  title: string;
  desc: string;
  image: string;
}

const TierCard = ({ title, desc, image }: TierCardProps) => (
  <div className="group relative aspect-[3/4] bg-surface-container-low overflow-hidden">
    <img 
      alt={title} 
      className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
      src={image} 
    />
    <div className="absolute inset-x-12 bottom-12 p-8 bg-surface/90 backdrop-blur-xl border border-outline-variant/20 shadow-2xl">
      <h3 className="font-headline text-2xl italic mb-3">{title}</h3>
      <p className="text-secondary text-sm font-light leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default function TacticalTiers() {
  return (
    <SectionWrapper className="bg-surface-container-high/30">
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="max-w-3xl mb-24">
            <SectionHeader 
              label="Standardized Deployment"
              title="The Tactical"
              gradientText="Tiers"
            />
            <p className="font-body text-secondary text-lg font-light leading-relaxed">
              From the front line to the command center—our collections are stratified to meet specific operational requirements.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal delay={0.1}>
            <TierCard 
              id="A" 
              title="Grade A: Combat" 
              desc="High-mobility ballistic reinforcement for active theater operations." 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBwH6oY96iX6R7R8T0U1V2W3X4Y5Z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2" 
            />
          </Reveal>
          <Reveal delay={0.2}>
            <TierCard 
              id="B" 
              title="Grade B: Support" 
              desc="Flame-retardant and CBRN-neutral utility for logistics and technical units." 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBwH6oY96iX6R7R8T0U1V2W3X4Y5Z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2" 
            />
          </Reveal>
          <Reveal delay={0.3}>
            <TierCard 
              id="C" 
              title="Grade C: Command" 
              desc="Bespoke tailored duty-wear for administrative and diplomatic leadership." 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBwH6oY96iX6R7R8T0U1V2W3X4Y5Z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2" 
            />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
