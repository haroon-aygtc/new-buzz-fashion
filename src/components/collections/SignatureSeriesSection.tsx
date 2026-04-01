import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function SignatureSeriesSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="md:col-span-7 relative group order-2 md:order-1">
            <Reveal>
              {/* Blur Aura */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-surface-container-low rounded-full -z-10 blur-3xl opacity-50"></div>
              
              {/* Image Frame */}
              <div className="relative overflow-hidden rounded-sm shadow-xl transition-transform duration-700 hover:scale-[1.02]">
                <img 
                  alt="Signature Avant-Garde Piece" 
                  className="w-full aspect-[4/5] object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-7rLBVVi41sfqMh20Y5zgBzMMH0jJYqLwvYs4C4sldIIAGxqS0Eb2psSEze3tihwJ3NEeU8R70qWhO5QEOMhGrHw9XYn6LVV2c8XvIuylSOghIVoowD5t736QDIL9JU_hLZbeATSFCeB1HLrsIXswK7KLrMF22C9x8Hf7NSo9qSdrTDGVsDbHjgzaOL0STblU-8alzZVDTNzTc0l8Z66tfLn47cpxRmup5uvK5XTbiFaRQkaf0Oo6zwg76yIuWhjHHtDli2Gnrfwv"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay hover:bg-transparent transition-colors duration-700"></div>
              </div>

              {/* 3D Overlap Element */}
              <div className="absolute -bottom-8 -right-8 md:right-[-5%] bg-surface-container-lowest p-6 md:p-8 shadow-2xl max-w-xs hidden md:block border-l-2 border-primary">
                <h3 className="font-headline text-xl md:text-2xl mb-3 flex items-center">
                  <span className="animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-container to-primary italic pr-2">
                    Series 01:
                  </span> 
                  The Gilded Loom
                </h3>
                <p className="font-body text-xs md:text-sm text-secondary leading-relaxed">
                  A testament to the intricate balance between traditional weaving and modern architectural silhouettes.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:pl-12 order-1 md:order-2">
            <Reveal delay={0.2}>
              <SectionHeader
                title={<>Mastery in <br/></>}
                gradientText="Every Thread"
                gradientNotItalic={true}
              />
              <p className="font-body text-secondary text-lg mb-10 leading-relaxed font-light max-w-xl">
                Newbuzz Fashions transcends the ordinary, offering a collection that is as much about the physical touch of premium textiles as it is about the visual statement of luxury.
              </p>
              
              <button className="group flex items-center space-x-4 text-primary font-label text-[10px] md:text-xs tracking-[0.2em] uppercase border-b border-primary/20 pb-2 hover:border-primary transition-all">
                <span>Explore The Archive</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </button>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
