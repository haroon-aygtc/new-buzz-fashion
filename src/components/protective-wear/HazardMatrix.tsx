import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface HazardCardProps {
  icon: string;
  title: string;
  desc: string;
}

const HazardCard = ({ icon, title, desc }: HazardCardProps) => (
  <div className="p-12 bg-surface-container-low border border-outline-variant/10 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-primary/20 group">
    <span className="material-symbols-outlined text-4xl text-primary mb-8 block font-light group-hover:scale-110 transition-transform">
      {icon}
    </span>
    <h3 className="font-headline text-3xl mb-6 italic">{title}</h3>
    <p className="text-secondary leading-relaxed font-light opacity-80">{desc}</p>
  </div>
);

export default function HazardMatrix() {
  return (
    <SectionWrapper>
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="max-w-4xl mb-24">
            <SectionHeader 
              label="Newbuzz Fashions | Strategic Resilience"
              title="Advanced Tactical"
              gradientText="Shields"
            />
            <p className="font-body text-secondary text-lg font-light leading-relaxed mt-8">
              Every specialized environment presents unique challenges. Our tactical fashion matrix is engineered by Newbuzz Fashions to neutralize risk while maintaining elite levels of breathability and movement.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal delay={0.1}>
            <HazardCard 
              icon="local_fire_department" 
              title="Thermal Barrier" 
              desc="Newbuzz-exclusive carbon-infused fibers provide extreme resistance to flash-fire while maintaining a luxury handle." 
            />
          </Reveal>
          <Reveal delay={0.2}>
            <HazardCard 
              icon="bolt" 
              title="ESD Neutral" 
              desc="Conductive grids integrated into the fashion weave prevent static buildup and spark hazards in sensitive zones." 
            />
          </Reveal>
          <Reveal delay={0.3}>
            <HazardCard 
              icon="biotech" 
              title="CBRN Shield" 
              desc="Advanced multi-layered membrane technology that blocks partisans without the typical weight of industrial gear." 
            />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
