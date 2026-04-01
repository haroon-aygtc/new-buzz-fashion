import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

const features = [
  {
    title: "IR-Neutral Dyes",
    desc: "Advanced pigmentation that counters night-vision and thermal surveillance."
  },
  {
    title: "Dual-Ply Ripstop",
    desc: "Engineered weave that stops tears and prevents fiber degradation in high-stress zones."
  },
  {
    title: "Ballistic Reinforcement",
    desc: "Integrated Kevlar® and high-density PE panels for essential protection."
  },
  {
    title: "Moisture-Management",
    desc: "Capillary-action fabrics that maintain thermal homeostasis in extreme climates."
  }
];

export default function TechPerformance() {
  return (
    <SectionWrapper>
      <div className="max-w-[1920px] mx-auto px-8 md:px-12 flex flex-col lg:flex-row gap-24">
        <div className="lg:w-1/3">
          <Reveal>
            <SectionHeader 
              label="Advanced Engineering"
              title="Tactical"
              gradientText="Performance"
            />
            <p className="text-secondary text-lg leading-relaxed font-light mt-8">
              At the core of every deployment is the fabric's ability to survive. Our Proprietary Newbuzz-Core weaves are the industry gold standard for textile defense.
            </p>
          </Reveal>
        </div>
        
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 border-l border-outline-variant/10 lg:pl-24">
          {features.map((feature, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="space-y-4">
                <span className="font-label text-[10px] text-primary uppercase tracking-[0.4em] font-bold">0{i+1}</span>
                <h4 className="font-headline text-2xl italic">{feature.title}</h4>
                <p className="text-secondary text-sm leading-relaxed opacity-80">{feature.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
