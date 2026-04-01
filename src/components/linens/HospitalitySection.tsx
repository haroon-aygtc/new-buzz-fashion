import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function HospitalitySection() {
  return (
    <SectionWrapper className="bg-surface overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-8 md:px-12 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        <div className="w-full md:w-1/2">
          <Reveal>
            <div className="aspect-[4/5] md:aspect-square overflow-hidden bg-surface-container-high rounded-sm shadow-2xl">
              <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxjai4nnrn1imFtE6qcHQ3pWZUTL6r4l9_Iy0THMKFwjgzQ1dbsIcOBaQGMc_thg3iXJ78G6IKb3ZZc5IkWiPSf0mQLtnPELG4-L-lTwzNffVtDgaBBjygO-3ojQJ2We-9rs0l5x036uZCeEcaE0UdPqUmitz4qeoEtAIVc9NlCZVGl-vR6wNs6NFgbf97sfxmo0X6Rk4spnCM3ThWWQeKSkpeUCBKELToI319WKrcKcCA5b9XwZWLCaPOyxffV9ztZ7eI0dgujnq2" 
                alt="Luxury Hotel Lobby"
              />
            </div>
          </Reveal>
        </div>
        
        <div className="w-full md:w-1/2">
          <Reveal delay={0.2}>
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold">Contract & Commercial</span>
            <h2 className="font-headline text-5xl md:text-6xl mt-4 mb-10 leading-tight italic tracking-tighter">Hospitality & Beyond</h2>
            <p className="font-body text-secondary text-lg leading-relaxed mb-12 font-light opacity-90">
              We partner with the world's most prestigious hotels to curate unparalleled guest experiences. From bespoke embroidery to custom yarn-dye programs, we translate brand identity into physical comfort.
            </p>
            
            <div className="grid grid-cols-2 gap-12 mb-12 border-t border-outline-variant/20 pt-12">
              <div>
                <p className="font-headline text-5xl text-primary mb-3 italic">500+</p>
                <p className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">Global Partners</p>
              </div>
              <div>
                <p className="font-headline text-5xl text-primary mb-3 italic">120</p>
                <p className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">Unique Blends</p>
              </div>
            </div>
            
            <button className="text-primary border-b border-primary/30 pb-2 font-label text-[11px] tracking-[0.4em] uppercase hover:border-primary transition-all font-bold">
              Download Program Guide
            </button>
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
