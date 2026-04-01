import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionWrapper from '@/components/ui/SectionWrapper';

export default function ArchiveCta() {
  return (
    <SectionWrapper>
      <div className="max-w-4xl mx-auto px-8 text-center py-40">
        <Reveal>
          <div className="mb-14 h-px w-24 bg-primary mx-auto opacity-50 group-hover:w-40 transition-all duration-700"></div>
          <h2 className="font-headline text-5xl md:text-7xl mb-12 text-on-surface leading-tight tracking-tighter">
            Become Part of the <span className="italic font-light text-primary">Archive</span>
          </h2>
          <p className="text-secondary text-lg mb-16 max-w-xl mx-auto font-light leading-relaxed">
            The story of Newbuzz is still being written. Join our circle to receive exclusive invitations to heritage exhibitions and atelier previews.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <button className="w-full sm:w-auto bg-primary text-on-primary px-12 py-5 text-[11px] tracking-[0.3rem] uppercase font-bold hover:bg-on-background transition-all duration-700 rounded-sm">
              Explore the Archive
            </button>
            <button className="w-full sm:w-auto border border-outline-variant px-12 py-5 text-[11px] tracking-[0.3rem] uppercase font-bold hover:bg-surface-container-low transition-all duration-700 rounded-sm">
              Join the Legacy
            </button>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
