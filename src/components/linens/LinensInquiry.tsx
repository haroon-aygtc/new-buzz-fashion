'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function LinensInquiry() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be a server action
    console.log('Inquiry submitted');
  };

  return (
    <SectionWrapper className="bg-surface-container-highest">
      <div className="max-w-4xl mx-auto px-8 py-12 text-center">
        <Reveal>
          <span className="text-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold">Collaborate</span>
          <h2 className="font-headline text-5xl md:text-6xl mt-4 mb-20 italic tracking-tighter">Consult an Artisan</h2>
          
          <form className="text-left space-y-16" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              <div className="relative group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold">Name</label>
                <input 
                  className="w-full bg-transparent border-0 border-line focus:ring-0 focus:border-primary px-0 py-3 transition-all duration-300 border-b outline-none font-headline italic text-xl" 
                  type="text" 
                  placeholder="Full Name"
                />
              </div>
              <div className="relative group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold">Organization</label>
                <input 
                  className="w-full bg-transparent border-0 border-line focus:ring-0 focus:border-primary px-0 py-3 transition-all duration-300 border-b outline-none font-headline italic text-xl" 
                  type="text" 
                  placeholder="Company / Residence"
                />
              </div>
              <div className="relative group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold">Area of Interest</label>
                <select className="w-full bg-transparent border-0 border-line focus:ring-0 focus:border-primary px-0 py-3 transition-all duration-300 border-b outline-none font-headline italic text-xl appearance-none">
                  <option>Residential Collections</option>
                  <option>Hospitality Solutions</option>
                  <option>Bespoke Commissions</option>
                </select>
              </div>
              <div className="relative group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold">Project Scope</label>
                <input 
                  className="w-full bg-transparent border-0 border-line focus:ring-0 focus:border-primary px-0 py-3 transition-all duration-300 border-b outline-none font-headline italic text-xl" 
                  type="text" 
                  placeholder="Approx. Number of Rooms"
                />
              </div>
            </div>
            
            <div className="flex justify-center mt-24">
              <button 
                type="submit"
                className="px-16 py-6 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.4em] font-bold shadow-2xl hover:scale-105 transition-all duration-500 animate-text-gradient bg-gradient-to-r from-primary via-primary-container to-primary"
              >
                Consult an Artisan
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
