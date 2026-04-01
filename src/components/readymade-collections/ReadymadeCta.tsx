import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function ReadymadeCta() {
  return (
    <SectionWrapper className="bg-surface flex flex-col items-center">
      <div className="max-w-4xl w-full px-8 md:px-12">
        <Reveal>
          <div className="text-center p-12 md:p-20 bg-surface-container shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-outline-variant/10 rounded-sm">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-8 italic">Personalize Your Silhouette</h2>
            <p className="text-secondary mb-12 text-lg font-light leading-relaxed max-w-2xl mx-auto">
              While our Readymade collections offer immediate gratification, our artisans are available for bespoke adjustments and private curation.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-10 py-5 bg-primary text-on-primary font-label text-[11px] tracking-widest uppercase rounded-sm shadow-xl hover:scale-[1.02] transition-transform animate-text-gradient bg-gradient-to-r from-primary via-primary-container to-primary">
                Book a Private Appointment
              </button>
              <button className="bg-surface text-on-surface border border-outline-variant px-10 py-5 font-label text-[11px] tracking-widest uppercase rounded-sm hover:bg-surface-container-low transition-colors">
                Inquire for Customization
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
