import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function GlobalReachSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal>
          <SectionHeader
            label="Newbuzz Fashions | Sourcing Architecture"
            title={<>A Seamless </>}
            gradientText="Global Presence."
          />
        </Reveal>
        
        <Reveal delay={0.2} className="relative h-[600px] md:h-[800px] w-full bg-surface-container-low rounded-sm overflow-hidden shadow-inner flex items-center justify-center">
          <div className="absolute inset-0 max-w-[100vw] overflow-hidden pointer-events-auto">
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://maps.google.com/maps?q=Europe&t=&z=3&ie=UTF8&iwloc=&output=embed"
              style={{ filter: "grayscale(100%) contrast(1.2) opacity(0.6)", pointerEvents: "auto" }}
              title="Global Sourcing Map"
            ></iframe>
          </div>
          
          <div className="absolute top-1/4 left-1/3 group pointer-events-none">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-4 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary">Sourcing Hub</p>
              <p className="font-headline text-lg text-on-surface">Milan, Italy</p>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 group">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-4 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary">Logistics Center</p>
              <p className="font-headline text-lg text-on-surface">Dubai, UAE</p>
            </div>
          </div>
          
          <div className="absolute bottom-1/3 right-1/4 group">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-4 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
              <p className="font-label text-[10px] uppercase tracking-widest text-primary">Manufacturing Atelier</p>
              <p className="font-headline text-lg text-on-surface">Shanghai, China</p>
            </div>
          </div>
        </Reveal>
        
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-16">
          <Reveal delay={0.3} className="text-center">
            <h4 className="font-headline text-5xl lg:text-6xl text-primary mb-4 animate-text-gradient">120+</h4>
            <p className="font-label text-[9px] uppercase tracking-[0.4em] font-bold text-secondary">Global Suppliers</p>
          </Reveal>
          <Reveal delay={0.4} className="text-center">
            <h4 className="font-headline text-5xl lg:text-6xl text-primary mb-4 animate-text-gradient">45</h4>
            <p className="font-label text-[9px] uppercase tracking-[0.4em] font-bold text-secondary">Export Markets</p>
          </Reveal>
          <Reveal delay={0.5} className="text-center">
            <h4 className="font-headline text-5xl lg:text-6xl text-primary mb-4 animate-text-gradient">3</h4>
            <p className="font-label text-[9px] uppercase tracking-[0.4em] font-bold text-secondary">Innovation Labs</p>
          </Reveal>
          <Reveal delay={0.6} className="text-center">
            <h4 className="font-headline text-5xl lg:text-6xl text-primary mb-4 animate-text-gradient">10k+</h4>
            <p className="font-label text-[9px] uppercase tracking-[0.4em] font-bold text-secondary">Products Managed</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
