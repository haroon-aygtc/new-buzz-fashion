import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function StrategicProcurement() {
  return (
    <SectionWrapper className="bg-surface text-center overflow-hidden">
      <div className="max-w-4xl mx-auto px-8">
        <Reveal>
          <span className="text-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold mb-10 block italic">Classified Access</span>
          <h2 className="font-headline text-5xl md:text-7xl mb-10 italic tracking-tighter">The Future of <span className="text-secondary">Defense</span>.</h2>
          <p className="font-body text-secondary text-lg font-light leading-relaxed mb-16 max-w-2xl mx-auto opacity-70">
            Private procurement and individual officer commissions are currently available. Connect with our senior consultants for a classified viewing.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-24">
            <button className="w-full md:w-auto px-12 py-6 bg-on-surface text-surface font-label text-xs uppercase tracking-[0.3em] hover:bg-primary transition-all duration-500 shadow-2xl hover:-translate-y-1">
              Request Formal Consultation
            </button>
            <button className="w-full md:w-auto px-12 py-6 border border-outline text-on-surface font-label text-xs uppercase tracking-[0.3em] hover:bg-surface-container-low transition-all duration-500 shadow-xl hover:-translate-y-1">
              Procurement Catalog
            </button>
          </div>

          <div className="pt-20 border-t border-outline-variant/30 flex justify-center gap-16 md:gap-32">
            {[
              { val: "12", label: "Global Hubs" },
              { val: "24/7", label: "Priority Support" },
              { val: "8k+", label: "Bespoke Units" }
            ].map((stat, i) => (
              <Reveal key={i} delay={0.2 * i}>
                <div className="flex flex-col items-center">
                  <span className="font-headline text-4xl md:text-5xl text-on-surface mb-2 italic tracking-tighter">{stat.val}</span>
                  <span className="font-label text-[9px] uppercase tracking-[0.4em] text-secondary opacity-60 font-bold">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
