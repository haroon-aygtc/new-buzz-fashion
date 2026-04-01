'use client';

import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function InquirySection() {
  return (
    <section className="py-20 lg:py-24 bg-surface-container-highest">
      <div className="max-w-screen-2xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <div className="z-10 text-left">
            <Reveal>
              <div className="mb-12 max-w-xl">
                <SectionHeader
                  label="Direct Commission"
                  title={<>Bespoke Fabric <br/></>}
                  gradientText="Inquiry"
                />
                <p className="space-y-6 text-secondary leading-relaxed font-body text-lg font-light mb-12">
                  For luxury houses and independent couturiers, we provide a direct channel to the world’s most exclusive mills. Share your vision, and our atelier will source the impossible.
                </p>
                
                <div className="space-y-8 text-on-surface">
                  <div className="flex items-start gap-6 group">
                    <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">verified_user</span>
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-[0.2em] mb-2 font-label">Guaranteed Authenticity</h5>
                      <p className="text-secondary text-sm font-body">Full provenance documentation for every textile production batch.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group">
                    <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">eco</span>
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-[0.2em] mb-2 font-label">Sustainable Sourcing</h5>
                      <p className="text-secondary text-sm font-body">Low-impact logistics and carbon-neutral mill partnerships across our network.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          
          <div className="relative z-10 w-full">
            <Reveal delay={0.2}>
              <div className="bg-surface p-10 md:p-12 shadow-2xl rounded-sm">
                <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="relative group">
                    <input 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/60 py-4 px-0 focus:outline-none focus:ring-0 focus:border-primary transition-all peer placeholder-transparent font-body text-base" 
                      id="brand" 
                      placeholder="Brand Name" 
                      type="text"
                    />
                    <label 
                      className="absolute left-0 top-0 text-[10px] uppercase tracking-widest text-primary font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold" 
                      htmlFor="brand"
                    >
                      Brand Name
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="relative group">
                      <select 
                        className="w-full bg-transparent border-0 border-b border-outline-variant/60 py-4 px-0 focus:outline-none focus:ring-0 focus:border-primary transition-all font-body text-base text-on-surface appearance-none" 
                        id="material"
                      >
                        <option>Silk Types</option>
                        <option>Egyptian Cotton</option>
                        <option>Merino Wool</option>
                        <option>Cashmere Blend</option>
                        <option>Technical Linen</option>
                      </select>
                      <label className="absolute left-0 -top-2 text-[10px] uppercase tracking-widest text-primary font-bold">Material Type</label>
                      <span className="material-symbols-outlined absolute right-0 top-4 text-secondary/60 pointer-events-none">expand_more</span>
                    </div>
                    
                    <div className="relative group">
                      <input 
                        className="w-full bg-transparent border-0 border-b border-outline-variant/60 py-4 px-0 focus:outline-none focus:ring-0 focus:border-primary transition-all peer placeholder-transparent font-body text-base" 
                        id="quantity" 
                        placeholder="Quantity" 
                        type="text"
                      />
                      <label 
                        className="absolute left-0 top-0 text-[10px] uppercase tracking-widest text-primary font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold" 
                        htmlFor="quantity"
                      >
                        Quantity (Metres)
                      </label>
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <input 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/60 py-4 px-0 focus:outline-none focus:ring-0 focus:border-primary transition-all peer placeholder-transparent font-body text-base" 
                      id="market" 
                      placeholder="Target Market" 
                      type="text"
                    />
                    <label 
                      className="absolute left-0 top-0 text-[10px] uppercase tracking-widest text-primary font-bold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold" 
                      htmlFor="market"
                    >
                      Target Market (e.g. EU, APAC, NA)
                    </label>
                  </div>
                  
                  <div className="relative group">
                    <textarea 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/60 py-4 px-0 focus:outline-none focus:ring-0 focus:border-primary transition-all peer placeholder-transparent font-body text-base resize-none" 
                      id="vision" 
                      placeholder="Describe Your Vision" 
                      rows={4}
                    ></textarea>
                    <label 
                      className="absolute left-0 top-0 text-[10px] uppercase tracking-widest text-primary font-bold transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold" 
                      htmlFor="vision"
                    >
                      Describe Your Architectural Vision
                    </label>
                  </div>
                  
                  <button 
                    className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-6 text-[10px] uppercase font-bold tracking-[0.4em] hover:-translate-y-1 hover:shadow-xl transition-all duration-500 rounded-sm" 
                    type="submit"
                  >
                    Submit Formal Inquiry
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
          
        </div>
      </div>
    </section>
  );
}
