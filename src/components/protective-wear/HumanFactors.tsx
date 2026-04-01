import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function HumanFactors() {
  return (
    <SectionWrapper className="bg-surface-container-low overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-8 md:px-12 flex flex-col md:flex-row items-center gap-24">
        <div className="w-full md:w-1/2">
          <Reveal>
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold">The Human Interface</span>
            <h2 className="font-headline text-5xl md:text-6xl mt-4 mb-10 leading-tight italic tracking-tighter">Ergonomic Mobility</h2>
            <p className="font-body text-secondary text-lg leading-relaxed mb-12 font-light opacity-90">
              Protection is worthless if it hinders professional duty. Our "Dynamic Shield" patterns ensure a complete range of motion for technicians and operators in confined spaces.
            </p>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-label group-hover:bg-primary group-hover:text-on-primary transition-all">01</div>
                <div>
                  <h4 className="font-headline text-2xl italic mb-2">Zero-Weight Weave</h4>
                  <p className="text-secondary opacity-70">Highly breathable structures that prevent heat-stress in high-Gsm duty wear.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-label group-hover:bg-primary group-hover:text-on-primary transition-all">02</div>
                <div>
                  <h4 className="font-headline text-2xl italic mb-2">Articulated Joining</h4>
                  <p className="text-secondary opacity-70">Stretch-neutral reinforcements at elbows and knees for maximum flexibility.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        
        <div className="w-full md:w-1/2 relative">
          <Reveal delay={0.4}>
            <div className="aspect-[3/4] bg-surface-container-high overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-primary/5 z-10 pointer-events-none"></div>
              <img 
                alt="Technical mobility weave" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwH6oY96iX6R7R8T0U1V2W3X4Y5Z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2" 
              />
            </div>
          </Reveal>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/10 -z-10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </SectionWrapper>
  );
}
