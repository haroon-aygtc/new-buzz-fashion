import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function DeploymentStats() {
  return (
    <SectionWrapper className="bg-on-surface py-48 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="max-w-[1920px] mx-auto px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 text-center">
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.4em] font-bold">Ministries Served</span>
              <p className="font-headline text-7xl md:text-8xl text-surface italic tracking-tighter">30+</p>
              <p className="text-surface-variant font-light opacity-60">Global Strategic Partners</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="space-y-6">
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.4em] font-bold">Total Units</span>
              <p className="font-headline text-7xl md:text-8xl text-surface italic tracking-tighter">250k+</p>
              <p className="text-surface-variant font-light opacity-60">Operational Duty-Wear</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.3}>
            <div className="space-y-6">
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.4em] font-bold">Quality Standard</span>
              <p className="font-headline text-7xl md:text-8xl text-surface italic tracking-tighter">Zero</p>
              <p className="text-surface-variant font-light opacity-60">Field-Failure Tolerance</p>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
