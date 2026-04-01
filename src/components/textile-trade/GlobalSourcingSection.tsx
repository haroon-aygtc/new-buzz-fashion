import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function GlobalSourcingSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 mb-12 lg:mb-0 z-10 text-left">
             <Reveal>
               <div className="mb-12 max-w-2xl">
                 <SectionHeader
                   label="Our Footprint"
                   title={<>Global Sourcing <br/></>}
                   gradientText="Network"
                 />
                 <p className="font-body text-secondary text-lg leading-relaxed font-light max-w-2xl mb-12">
                   Our architectural footprint spans the historic textile hubs of the world. Each node represents a commitment to provenance, quality, and ethical craftsmanship. We curate the best natural fibres directly at their source.
                 </p>
                 
                 <div className="space-y-6">
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <span className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                      <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold group-hover:text-primary transition-colors">Milan, Italy</span>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <span className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                      <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold group-hover:text-primary transition-colors">Cairo, Egypt</span>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <span className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                      <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold group-hover:text-primary transition-colors">Tokyo, Japan</span>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <span className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                      <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary font-bold group-hover:text-primary transition-colors">Delhi, India</span>
                    </div>
                 </div>
               </div>
             </Reveal>
          </div>
          
          <div className="lg:col-span-7 relative z-0">
             <Reveal delay={0.2}>
               <div className="aspect-[4/3] lg:aspect-[16/9] bg-surface-container-low rounded-sm overflow-hidden flex items-center justify-center p-0 lg:p-8 grayscale opacity-80 mix-blend-multiply">
                 <img 
                   className="w-full h-full object-contain hover:grayscale-0 hover:opacity-100 transition-all duration-1000" 
                   alt="Minimalist architectural world map showing global locations with clean lines" 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5IVdbbALqtnsXQ1sQcrymonabS8AHb7-V2v2e7cmEh4rlvzInAI14kf5153kIYTIwlOzaZzWzrFba5Ya28x8L2ZGeYAQjXj9Zq_bUsenKOJTCGvo2euTvnVbzSCz82fRDiTXVqigaAx7e8wjCdpSWtT9QZH6-2EGNLxxqzKEeG8npVDAV2jD0kncBlVglLkCoE9JC-_gzW5rP6jGbCrRqH1XdgKol-pPWU12ONmvHHbP1hAZ00BcCi4GujvPELDn88lMICo54HTF2"
                 />
                 
                 {/* Interaction Nodes */}
                 <div className="absolute top-[35%] left-[48%] animate-pulse hidden md:block">
                   <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_15px_rgba(197,160,89,0.6)]"></div>
                 </div>
                 <div className="absolute top-[45%] left-[55%] animate-pulse hidden md:block" style={{animationDelay: '1s'}}>
                   <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_15px_rgba(197,160,89,0.6)]"></div>
                 </div>
                 <div className="absolute top-[30%] left-[65%] animate-pulse hidden md:block" style={{animationDelay: '0.5s'}}>
                   <div className="w-4 h-4 rounded-full bg-primary/50 shadow-[0_0_15px_rgba(197,160,89,0.6)]"></div>
                 </div>
               </div>
             </Reveal>
          </div>
          
        </div>
      </div>
    </section>
  );
}
