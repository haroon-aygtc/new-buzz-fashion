import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function LinensGallery() {
  return (
    <SectionWrapper className="bg-surface-container-low overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
            <div className="max-w-2xl">
              <span className="text-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold">The Gallery</span>
              <h2 className="font-headline text-5xl md:text-6xl mt-4 leading-tight text-on-surface italic tracking-tighter">Curated Collections</h2>
            </div>
            <p className="font-headline italic text-secondary text-lg max-w-xs opacity-70">
              "Luxury is not a presence, it's an absence of noise."
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-12 gap-8 md:gap-24">
          {/* The Signature Suite */}
          <div className="col-span-12 md:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden group">
                <div className="aspect-video overflow-hidden bg-surface-container-high">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBtzQpolDYvTj9toCkDY_dP4P_Y2AmuWveW_1evJaY_iRgNtTfOZbENDWavB4cywc9hCV-oHVMMNEywbCBFuatY5RxrihpZObdzVcSunGA7UEFyorJZ5DqrpSxeGv6kgCQXxTiT0npB8dly1chIbyya3V51x7jTkk_X3-k0mzviIEbs4hapjK_YfDqAuFeR1yL3kkx8yvIYgOmmV-cSFK3-JxUmyp6MOuyOqmtN029_ZVaGWRuRtylEpvk-atbkLLWVQNaMXgyF7hV" 
                    alt="Signature Suite Linens"
                  />
                </div>
                <div className="mt-8">
                  <h3 className="font-headline text-3xl mb-2 italic">The Signature Suite</h3>
                  <p className="text-outline font-label text-[10px] uppercase tracking-[0.3em] mb-4">Bedding Architecture</p>
                  <button className="border-b border-primary text-primary font-label text-[10px] uppercase tracking-[0.3em] pb-1 hover:text-on-surface transition-colors">View Details</button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* The Artisan Throw */}
          <div className="col-span-12 md:col-span-5 md:mt-48">
            <Reveal delay={0.3}>
              <div className="relative overflow-hidden group">
                <div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKn7mmNLs3EBEi0nY_bgjb7xB61LfySIwPeFtrdCCETFbdswQ9LHiCfCPGhkJuauk_iZadBC9_RDwAn1ZD9u-c9Jc_4mFays4FTxWSqKXS5q5bFVESAgrZwukdgHnGK1FGQNiW-Sr29yEzKQICgByffEg3lR8OxddYlHfZELxDypDkZmLRZqjEFQi9pnjSuYKdEfgQm1ywzP9bHfgBMiLJRJfW2g6ro7Czi6bpQbbigAMWmNc58WDxs1ViXfvdgB_WaRxmKLxkfKOH" 
                    alt="Artisan Throw"
                  />
                </div>
                <div className="mt-8">
                  <h3 className="font-headline text-3xl mb-2 italic">The Artisan Throw</h3>
                  <p className="text-outline font-label text-[10px] uppercase tracking-[0.3em] mb-4">Loom-Woven Heritage</p>
                  <button className="border-b border-primary text-primary font-label text-[10px] uppercase tracking-[0.3em] pb-1 hover:text-on-surface transition-colors">View Details</button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* The Spa Collection */}
          <div className="col-span-12 md:col-span-9 md:ml-auto md:-mt-24">
            <Reveal delay={0.5}>
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16">
                <div className="order-2 md:order-1">
                  <h3 className="font-headline text-4xl mb-4 italic">The Spa Collection</h3>
                  <p className="text-outline font-label text-[10px] uppercase tracking-[0.3em] mb-8">High-Gsm Mastery</p>
                  <p className="font-body text-secondary text-lg leading-relaxed mb-10 font-light opacity-90">
                    Thick, absorbent, and enduringly soft. Our towels are engineered with zero-twist technology for a spa-like weightlessness that defies its density.
                  </p>
                  <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
                    Shop the Ritual
                  </button>
                </div>
                <div className="order-1 md:order-2 overflow-hidden group aspect-[4/5]">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 shadow-2xl" 
                    src="/images/spa-towels.png" 
                    alt="Spa Collection"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
