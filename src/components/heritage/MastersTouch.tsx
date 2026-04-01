import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

export default function MastersTouch() {
  return (
    <SectionWrapper>
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-32 pb-16">
        <Reveal>
          <div className="mb-20 text-center">
            <SectionHeader 
              label="Atelier Excellence"
              title="The Master's"
              gradientText="Touch"
              align="center"
            />
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
          
          {/* Narrative Content */}
          <div className="order-2 lg:order-1">
            <Reveal delay={0.2}>
              <div className="space-y-16">
                <div className="border-b border-outline-variant pb-12 group cursor-default">
                  <h3 className="font-headline text-3xl mb-6 transition-colors group-hover:text-primary leading-tight">
                    Arabwear Artistry
                  </h3>
                  <p className="text-secondary font-light leading-relaxed text-lg font-light">
                    Our roots in textile trading allowed us to master the delicate art of intricate embroidery. Each garment requires over 400 hours of hand-work, utilizing techniques passed down through six generations of master weavers.
                  </p>
                </div>
                <div className="border-b border-outline-variant pb-12 group cursor-default">
                  <h3 className="font-headline text-3xl mb-6 transition-colors group-hover:text-primary leading-tight">
                    Textile Alchemy
                  </h3>
                  <p className="text-secondary font-light leading-relaxed text-lg font-light">
                    We don't just source fabrics; we engineer them. Our proprietary amber-silk blend mimics the soft glow of the desert sun, a signature of Newbuzz Fashions that remains unmatched in the industry.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Visual Showcase */}
          <div className="order-1 lg:order-2">
            <Reveal delay={0.4}>
              <div className="relative aspect-square">
                <div className="absolute inset-4 border border-primary/20 -z-10 group-hover:inset-0 transition-all duration-700 rounded-sm"></div>
                <img 
                  className="w-full h-full object-cover rounded-sm shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" 
                  alt="Extreme macro shot of gold embroidery on fabric" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6l49BjwD-W3Bm_-5ZDlHDlIDIHYCpS-QvGEj-dPh9bXbeobLa2aVkjGXvbj0Voj3LJtet-a9p4oL-i8AK7pG6VqfcwImYkxnvkKF95LLKAGhijHw6YSsPTHQMGQZTVzS1uWFabIDvZw0cy_ygFzQUxGqSAdnompaIO8T96Q1eXuuvcGOdf4TpfkfSlQeTL_WPa731g1lyw2SlVgkgygdwkfyyHpMEfn_K6kG2jE-CQ0YuCzrLTBjZl4DwnqZLrI2MrMOtGZ_ey2vV"
                />
                <div className="absolute -top-12 -left-12 bg-primary-container p-8 text-on-primary-container hidden xl:block shadow-2xl z-20">
                  <p className="font-headline text-5xl mb-2 font-bold">400+</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-80 leading-relaxed">
                    Hours per Masterpiece
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
