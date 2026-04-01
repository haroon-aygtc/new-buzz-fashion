import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

export default function TechnicalMastery() {
  return (
    <SectionWrapper className="bg-surface-container-low">
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl mb-6 italic tracking-tighter">Technical Mastery</h2>
              <p className="text-secondary text-lg font-light leading-relaxed">
                Performance metrics validated through extreme environment testing and cinematic precision.
              </p>
            </div>
            <span className="text-primary-container font-label text-6xl opacity-20 font-bold select-none">01. Specs</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-0 overflow-hidden">
          {/* Infrared Masking */}
          <div className="bg-surface-container-low p-10 flex flex-col justify-between aspect-square group relative">
            <Reveal delay={0.1}>
              <span className="material-symbols-outlined text-primary text-5xl mb-6">shield</span>
              <h3 className="font-headline text-2xl mb-4 italic">Infrared Masking</h3>
              <p className="text-secondary text-sm leading-relaxed max-w-[280px]">
                Integrated multi-spectral dampening fibers designed to disrupt thermal signature recognition in low-light environments.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="relative z-10">
              <img 
                className="w-full h-32 object-cover mt-6 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                alt="Infrared Masking Pattern" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5C5mLj5oLx7A3fs3DHc-eLZn5V8rbXt7IKgZTMOTnYqCghlPqwFdnnqj5qzFWOANOMIDcjfSm7ZzfAr_BTnzoEvya7wAOD1ixrif3yXKqUSr9_yr43SWXysgkbrIipzHgBurS_bxASV9cEL1zeP2vjJz818ceKc-t_PIh5dA8U0R6B93zGnKlxLrlDDS156FTmqxIe-E95At9sJyR7Xth2ij7Zj3t6PpAatMBDaNXvqR6oa2PwoSfNoToiglA7xXlgEY2Tuo_Pdu0" 
              />
            </Reveal>
          </div>

          {/* Flame Resistance */}
          <div className="bg-surface-container-high p-10 flex flex-col justify-between aspect-square group relative">
            <Reveal delay={0.3}>
              <span className="material-symbols-outlined text-primary text-5xl mb-6">local_fire_department</span>
              <h3 className="font-headline text-2xl mb-4 italic">Flame Resistance</h3>
              <p className="text-secondary text-sm leading-relaxed max-w-[280px]">
                Next-generation aramid blend that withstands flash temperatures up to 800°C without compromising structural integrity or comfort.
              </p>
            </Reveal>
            <Reveal delay={0.4} className="relative z-10">
              <img 
                className="w-full h-32 object-cover mt-6 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                alt="Flame Resistance" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiWnKLIV3sIxbNPOfhaEXhdaM2IAgQBxJqMk4hD_mEyPZfLaZnp3q4cCcQZfHN-NfCpKeB2HtJ_N36Uf6fsSt2lXqAcHM5pMczSARorC7fvmT8rmu7qaaGTYqgiUqyNXuHzM-s6xKGKkXeKRzgaplbju4cChdbjAx1XHRFDc59je8fLrTdCk4MNNcHvyxNv-2HPS5orZsRyzJlMJc33Cyc0z6PtV0Ivqw4oD4bwseMP3_n01P4zMMcg7H_eBuaSvEepEkSgnMBCrWS" 
              />
            </Reveal>
          </div>

          {/* Ballistic Weave */}
          <div className="bg-surface-container-highest p-10 flex flex-col justify-between aspect-square group relative">
            <Reveal delay={0.5}>
              <span className="material-symbols-outlined text-primary text-5xl mb-6">architecture</span>
              <h3 className="font-headline text-2xl mb-4 italic">Ballistic Weave</h3>
              <p className="text-secondary text-sm leading-relaxed max-w-[280px]">
                Proprietary ultra-lightweight Kevlar-Carbon composite offering NIJ-certified protection with unparalleled fluid mobility.
              </p>
            </Reveal>
            <Reveal delay={0.6} className="relative z-10">
              <img 
                className="w-full h-32 object-cover mt-6 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                alt="Ballistic Weave" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv3BAbExaBLqrodESMUDJzmWeHjpbtHshC54vikT-VU1snlP7-d__x0CFklbDyObXh_S9Cj2fY-lI1WFlf9rDfBOSBxbmkrqEvu2B9B4anR1IzeCM6gCcVmswh3JRHE-ChZrhAMBAtyyGHknJnCT_fCLn_aD1zGN8WbrnBhlfadij5J6vdkqVEpiVTjcb9W7wU1jfx4Uerd5ldxlO2ZEaYTsjvZgyYXHdzT12GuKDh8JIYd8FX3c2g5fDJXSZKYWcJqF-F4sdOnERv" 
              />
            </Reveal>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
