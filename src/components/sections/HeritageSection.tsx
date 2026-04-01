import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function HeritageSection() {
  return (
    <section className="py-20 lg:py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-16 items-center">
          {/* Content Side */}
          <div className="md:col-span-12 lg:col-span-5 z-10 text-left">
            <Reveal>
              <div className="mb-12 max-w-2xl">
                <SectionHeader
                  label="Our Heritage & Future"
                  title={<>Merging Traditional Craft with <br/></>}
                  gradientText="Modern Logistics."
                />
                <div className="space-y-6 text-secondary leading-relaxed font-body text-lg font-light">
                  <p>
                    At Newbuzz Fashions, we believe that true luxury is found in the integrity of the material and the precision of the process. Our journey began as a boutique textile house, evolving into a global powerhouse without losing the minimal artisan touch.
                  </p>
                  <p>
                    Every thread we trade and every garment we craft is a testament to our commitment to quality, sustainability, and ethical production. We don&apos;t just supply fashion; we architect the future of textiles through digital precision and ancestral wisdom.
                  </p>
                </div>
                <div className="mt-12">
                  <button className="font-label text-[10px] uppercase tracking-[0.4em] text-primary flex items-center gap-6 hover:gap-10 transition-all duration-500 group font-bold">
                    Read the Full Story 
                    <span className="w-12 h-[1px] bg-primary group-hover:w-20 transition-all duration-500"></span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Asymmetrical Grid Image Side */}
          <div className="md:col-span-12 lg:col-span-7 relative mt-16 lg:mt-0">
            <div className="grid grid-cols-6 grid-rows-6 h-[800px] w-full gap-4">
              
              <div className="col-span-4 row-span-6 overflow-hidden rounded-sm shadow-2xl relative group">
                <Reveal delay={0.2} className="w-full h-full">
                  <img 
                    alt="High fashion editorial representing modern craft" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuApclgDWLWPCEEimvaBE4XTElLf4BPJY8jHnVxifR4AsVulhZXovHo9e_XHxTDH1N26snEH8J4JUdp_vRPEWGyBq6RI_xmcJ2CJcpydef6yJbpx2rt5zPw7DOfKU3-o-0Dj4hYPAOqdLXJtMvNTuqWO3pP0isnEhfgN2B5M8khJXQ1kE8l0ijxv9q1aouFYe3izJqFjQ5jSIXe9YQ0doHvZ9CazyAfnO-AtBLH4jcWx9AdzxOS44eSwXCF4bWGEToklAJayabk_qQg3"
                  />
                  <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
                </Reveal>
              </div>

              <div className="col-span-2 row-span-3 overflow-hidden rounded-sm shadow-xl mt-12 animate-float">
                <Reveal delay={0.3} className="w-full h-full">
                  <img 
                    alt="Abstract silk threads and digital patterns" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdVHE8NgFQzoSawyczbkfHkrz9qTAeBGJZwG8GjFIFyc0nGI3VvNanyxKoWEHNnq_dW0i4Uq6p05SYJKDwIriqX4bpkgsoNWI9kigWAhufZwmpl2rolkSiPBi5izZ_wJXRfo64exOy0GclkoGp5nUJ3B3tihZYwWRucnuj_B-Bro9jNa1KT6UQ0J9vfuFEqW0tkT8V8ssR9AhZmKZPLZO-YTEj7hrz6a7WzJwYSGfIYMnCSbiFxc-Lhu-trPd8cBNhZ-kvA5bi_8Zj"
                  />
                </Reveal>
              </div>

              <div className="col-span-2 row-span-2 bg-inverse-surface text-white p-12 flex flex-col justify-center items-center text-center shadow-2xl z-20 -translate-x-12 translate-y-12 rounded-sm">
                <Reveal delay={0.4}>
                  <span className="font-headline text-6xl text-primary mb-4 font-light italic animate-text-gradient">25+</span>
                  <span className="font-label text-[9px] uppercase tracking-[0.4em] text-secondary/70 font-bold block mt-4">Years of Mastery</span>
                  <div className="w-12 h-[1px] bg-primary mt-8"></div>
                </Reveal>
              </div>

            </div>
            
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-32 h-[1px] bg-outline-variant/50 hidden xl:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
