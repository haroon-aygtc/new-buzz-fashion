import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function CollectionsCtaSection() {
  return (
    <section className="py-20 lg:py-32 bg-[#1a1a1a] text-[#fcf9f8] text-center px-8 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-48 -left-48 w-96 h-96 bg-primary rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-primary rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <Reveal>
          <SectionHeader
            title="Begin Your "
            gradientText="Bespoke"
            postTitle=" Journey"
            align="center"
            gradientNotItalic={true}
            lightText={true}
          />
          <p className="font-body text-[#dcd9d9] text-lg max-w-2xl mx-auto md:text-xl mb-12 font-light tracking-wide leading-relaxed">
            Connect with our consultants to discover the potential of world-class textile solutions tailored to your unique vision.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="w-full md:w-auto bg-primary text-white px-10 py-5 font-label text-xs tracking-[0.2em] uppercase hover:bg-opacity-90 transition-all duration-300 shadow-xl hover:-translate-y-1">
              Contact Concierge
            </button>
            <button className="w-full md:w-auto border border-white/20 px-10 py-5 font-label text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300">
              View Lookbook
            </button>
          </div>
        </Reveal>
      </div>
      
    </section>
  );
}
