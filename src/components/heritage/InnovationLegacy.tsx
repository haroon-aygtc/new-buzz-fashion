import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function InnovationLegacy() {
  return (
    <section className="relative py-32 bg-stone-900 text-surface overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-20 filter grayscale">
        <img 
          className="w-full h-full object-cover" 
          alt="Modern minimalist warehouse with architectural concrete" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa-FVMODr4Ft3JAJai9_JqAxeif_qI00UznXfDzJkC5CSfnO6c-yZOgeRQW0HTdF_6MbOxbMRuHQWhx_K0VUvOoJwWaIw193upm5xTLTalzv7uFuRI6jWfFCca_TG2Bkd6e0tuhuK-DLaXz0pO-9bZGI5c2_QMj_t4UWG1mBeuGNRFengbnzC7yzC_XUK_M_7PLbvw4xtQIpCwwL-zaPQpQyjxTD2IGMHTBWvlIW2KLMm5FbYekj8xednHdSZbH1Anrq-w_CNIIPbU"
        />
      </div>

      <div className="max-w-5xl mx-auto px-8 relative z-10 text-center">
        <Reveal>
          <div className="mb-16">
            <SectionHeader 
              label="Strategic Resilience"
              title="Bridging"
              gradientText="Eras"
              align="center"
              lightText
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
          <Reveal delay={0.2}>
            <div className="space-y-6 group">
              <div className="flex items-center space-x-6">
                <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform duration-500">
                  eco
                </span>
                <h4 className="font-headline text-2xl italic">Sustaining the Source</h4>
              </div>
              <p className="text-surface/60 font-light leading-relaxed text-base font-light">
                Our innovation lies in our return to nature. By funding organic silk farms and implementing circular logistics, we ensure the heritage we cherish today thrives for the century ahead.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="space-y-6 group">
              <div className="flex items-center space-x-6">
                <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform duration-500">
                  precision_manufacturing
                </span>
                <h4 className="font-headline text-2xl italic">Mechanical Precision</h4>
              </div>
              <p className="text-surface/60 font-light leading-relaxed text-base font-light">
                Modernity is the servant of craftsmanship. We use advanced climate-controlled shipping to preserve the integrity of our most delicate fibers from the loom to your wardrobe.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
