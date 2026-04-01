import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

const fabrics = [
  {
    name: "Egyptian Giza Cotton",
    ref: "E-01",
    weight: "120 GSM",
    weave: "Fine Percale",
    origin: "Nile Delta, Egypt",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAuLBiYl-8SbT6LshyKh_Tg6PWekP29uEqWzqi-jwjpXuO1BeFOwARm4J83rsGil2Lb4W7Bw0Oj-HlLMm_HmEmTym17j9Ep8eIJTgLgNJf_2dHidOwbsWGDefzgJmk1WqqOCfmXfs0HrxEj8AmxI56rvaieiQb4rLdwnQt8TkpeU1sR-rjAltq37F7ZcmrYVdZSJmEnl5YrGucHF_oA2boTLFm5xH2yihjqmLLxUW_zvShnbcEte1a3iTkrGFHwLD7lZ5KrZKnwcuW"
  },
  {
    name: "Italian Merino Wool",
    ref: "W-04",
    weight: "240 GSM",
    weave: "Twill Super 120s",
    origin: "Biella, Italy",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCx5z5Fc_OdDFG9uQAYbLByd11bN1KnOD-hJpSHDDi-O7pQB6BlP9yFbrXIvpS4aVMPArWp9O_ADmOQd1usSHI4kFJUX1E-GKVL9wkA8EDUaijyTh5ivE-byBnjtUXrhCq6sIo2LX-rshBRzgX0-0AexPmO6WWTeM1D4SWhnMJYjQwP5HOoRJebBKatJtPTDfBT1araY_ZcC0MWCoORk8l21I10kYIeWPNT1HJKlMkBsEM9cLp4-cx_gn14RTkydsNLLrPCrVZG9Hwf"
  },
  {
    name: "Aurelian Silk",
    ref: "S-09",
    weight: "19 Momme",
    weave: "Charmeuse Luxe",
    origin: "Varanasi, Heritage India",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgAKZEIOK6iDILeM9AZ_84GLIIPSJcak1xMeZPhQvMvZuRFxsMtlLq7lVbvmI9lbLi68QhA7H4Ym43jX9Isab9pNaQDRM7yUHAEQk43iCPzU5UdIWbZGwdfU66cIm9h4K2o1fRNFP5grKKMAJliKqfAbIytKu5I1iTYYU6zAPY6u5jNFUSarTy91sutk-JFogcKt6Aqg-nzFh5N6N3tBjNHOshwAh-P_3oCfTur7LXLKxCMUqdkXzD4OxGTalywllTaCfcRUKqal4X"
  }
];

export default function FabricAtelierSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface-container-low">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal>
          <div className="mb-16 max-w-4xl text-left border-b border-outline-variant/20 pb-8 flex flex-col md:flex-row justify-between items-baseline gap-6">
            <div>
              <SectionHeader
                label="Curated Collection"
                title="Fabric "
                gradientText="Atelier."
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {fabrics.map((fabric, index) => (
            <Reveal key={index} delay={index * 0.15}>
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden bg-surface mb-8 rounded-sm">
                  <img 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    alt={`Texture of ${fabric.name}`} 
                    src={fabric.img}
                  />
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-headline text-2xl text-on-surface group-hover:text-primary transition-colors duration-500">{fabric.name}</h3>
                    <span className="text-secondary/60 text-[9px] uppercase font-bold tracking-[0.3em]">{fabric.ref}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/30 text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">
                    <div>
                      <p className="mb-2 text-on-surface/40 tracking-[0.4em]">Weight</p>
                      <p className="text-on-surface">{fabric.weight}</p>
                    </div>
                    <div>
                      <p className="mb-2 text-on-surface/40 tracking-[0.4em]">Weave</p>
                      <p className="text-on-surface">{fabric.weave}</p>
                    </div>
                    <div className="col-span-2 mt-2 border-t border-outline-variant/10 pt-4">
                      <p className="mb-2 text-on-surface/40 tracking-[0.4em]">Origin</p>
                      <p className="text-on-surface">{fabric.origin}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
